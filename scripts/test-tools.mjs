// 경계값 테스트 — node scripts/test-tools.mjs (Node 22+ 타입 스트리핑 사용)
import {
  calcParentalLeave,
  calcReducedHours,
  calcJeonseDeduction,
  calcCatastrophic,
  catastrophicDeadline,
  marginalRate,
} from "../src/lib/tools-calc.ts";

let pass = 0, fail = 0;
const eq = (name, got, want) => {
  const ok = Math.abs(got - want) < 0.01;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}: got=${got} want=${want}`);
  ok ? pass++ : fail++;
};
const is = (name, got, want) => {
  const ok = got === want;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}: got=${got} want=${want}`);
  ok ? pass++ : fail++;
};

// 육아휴직 일반: 통상임금 300만, 12개월 → 250*3 + 200*3 + 160*6 = 2,310만
eq("육아휴직 일반 300만×12개월 총액", calcParentalLeave(3_000_000, 12, "general").total, 23_100_000);
// 하한: 통상임금 50만 → 전 구간 70만
eq("육아휴직 하한 50만×7개월", calcParentalLeave(500_000, 7, "general").total, 700_000 * 7);
// 상한 경계: 통상임금 250만 → 1~3개월 250만, 4~6개월 200만, 7개월 160만(80%=200만→상한)
eq("육아휴직 250만 7개월째", calcParentalLeave(2_500_000, 7, "general").rows[6].amount, 1_600_000);
// 80% 구간 하한 경계: 통상임금 87.5만 ×80% = 70만 정확히
eq("육아휴직 87.5만 7개월째", calcParentalLeave(875_000, 7, "general").rows[6].amount, 700_000);
// 6+6 특례: 통상임금 500만, 6개월 → 250+250+300+350+400+450 = 2,000만
eq("6+6 특례 500만×6개월", calcParentalLeave(5_000_000, 6, "together").total, 20_000_000);
// 6+6 7개월째는 일반과 동일 80% 상한 160만
eq("6+6 7개월째", calcParentalLeave(5_000_000, 7, "together").rows[6].amount, 1_600_000);
// 한부모: 통상임금 350만 1~3개월 상한 300만
eq("한부모 350만 1개월째", calcParentalLeave(3_500_000, 1, "single").rows[0].amount, 3_000_000);
// 개월 수 0 / 상한 18 클램프
eq("육아휴직 0개월", calcParentalLeave(3_000_000, 0, "general").total, 0);
is("육아휴직 24개월→18행", calcParentalLeave(3_000_000, 24, "general").rows.length, 18);

// 단축급여: 통상임금 300만, 40→30시간 (10시간 단축) → 250만×10/40 = 62.5만
eq("단축 300만 40→30", calcReducedHours(3_000_000, 40, 30).total, 625_000);
// 40→20 (20시간): 62.5만 + 160만×10/40=40만 → 102.5만
eq("단축 300만 40→20", calcReducedHours(3_000_000, 40, 20).total, 1_025_000);
// 단축 후 15시간 미만은 제도 범위 밖 표시
is("단축 40→14 valid=false", calcReducedHours(3_000_000, 40, 14).valid, false);
is("단축 40→35 valid=true", calcReducedHours(3_000_000, 40, 35).valid, true);
// 하한 기준금액: 통상임금 40만, 40→30 → 기준 50만×10/40 = 12.5만
eq("단축 하한 40만 40→30", calcReducedHours(400_000, 40, 30).total, 125_000);
// 단축 없음
eq("단축 없음", calcReducedHours(3_000_000, 40, 40).total, 0);

// 전세 공제: 상환 1,000만 + 청약 300만, 총급여 6,000만 → 400만+120만=520만→한도 400만
const j1 = calcJeonseDeduction(10_000_000, 3_000_000, 60_000_000);
eq("전세 한도 적용 공제액", j1.deduction, 4_000_000);
is("전세 capped", j1.capped, true);
// 총급여 7,000만 경계: 청약 자격 있음 / 7,000만+1원 없음
is("청약 자격 7,000만", calcJeonseDeduction(0, 3_000_000, 70_000_000).savingsEligible, true);
is("청약 자격 7,000만+1", calcJeonseDeduction(0, 3_000_000, 70_000_001).savingsEligible, false);
// 청약 납입 400만 → 300만 한도 ×40% = 120만
eq("청약 공제 상한", calcJeonseDeduction(0, 4_000_000, 50_000_000).savingsDeduction, 1_200_000);
// 상환 500만 단독 → 200만, 총급여 4,000만 가정세율 15% → 절세 상한 200만×15%×1.1=33만
const j2 = calcJeonseDeduction(5_000_000, 0, 40_000_000);
eq("전세 단독 공제액", j2.deduction, 2_000_000);
eq("전세 절세 상한", j2.savingHigh, 330_000);
eq("전세 절세 하한(6%)", j2.savingLow, 132_000);
// 세율 구간 경계
eq("세율 과세표준 1,400만", marginalRate(14_000_000), 0.06);
eq("세율 과세표준 1,400만+1", marginalRate(14_000_001), 0.15);
eq("세율 과세표준 5,000만", marginalRate(50_000_000), 0.15);
eq("세율 과세표준 5,000만+1", marginalRate(50_000_001), 0.24);

// 재난적 의료비: 기초·차상위 본인부담 1,000만 → 80% = 800만, 기준 80만 초과 충족
const c1 = calcCatastrophic("basic", 2, 10_000_000);
eq("재난적 기초 1,000만", c1.estimate, 8_000_000);
is("재난적 기초 기준 충족", c1.meetsThreshold, true);
// 기준 경계: 정확히 80만은 '초과'가 아니므로 미충족
is("재난적 기초 80만 정확히", calcCatastrophic("basic", 2, 800_000).meetsThreshold, false);
// 중위 50% 이하 1인 120만 / 2인 160만 기준
eq("재난적 50% 1인 기준", calcCatastrophic("under50", 1, 2_000_000).threshold, 1_200_000);
eq("재난적 50% 2인 기준", calcCatastrophic("under50", 2, 2_000_000).threshold, 1_600_000);
eq("재난적 50% 200만×70%", calcCatastrophic("under50", 2, 2_000_000).estimate, 1_400_000);
// 연간 한도: 중위 100% 이하 본인부담 1억 ×60% = 6,000만 → 5,000만 한도
const c2 = calcCatastrophic("under100", 4, 100_000_000);
eq("재난적 연 한도", c2.estimate, 50_000_000);
is("재난적 capped", c2.capped, true);
is("재난적 100% 구간 기준 null(연소득 확인)", c2.meetsThreshold, null);
// 개별심사 50%
eq("재난적 개별심사 1,000만×50%", calcCatastrophic("under200", 3, 10_000_000).estimate, 5_000_000);
// 신청기한: 퇴원 2026-12-22 → 다음 날부터 180일째 = 2027-06-20
is("신청기한 2026-12-22 퇴원", catastrophicDeadline("2026-12-22").toISOString().slice(0, 10), "2027-06-20");
is("신청기한 빈 입력", catastrophicDeadline(""), null);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
