/**
 * 데일리살림 생활 계산 도구 — 순수 계산 함수 모음
 * 기준일: 2026-12-22 확인. 모든 수치는 공식 출처(법령·기관 안내) 기준.
 * 경계값 테스트: scripts/test-tools.mjs
 */

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);

/* ------------------------------------------------------------------ */
/* 1. 육아휴직 급여                                                    */
/* 고용보험법 시행령 제95조(일반)·제95조의3(6+6 부모 특례, 한부모 특례) */
/* ------------------------------------------------------------------ */

export type ParentalLeaveKind = "general" | "together" | "single";

export interface ParentalLeaveMonth {
  month: number; // 1부터
  rate: number; // 지급률 1 또는 0.8
  cap: number; // 그 달 상한액
  amount: number; // 월 지급액 (하한 70만원 적용)
}

/** 개월 차별 (지급률, 상한액). 하한은 전 구간 월 70만원. */
export function parentalLeaveSchedule(
  kind: ParentalLeaveKind,
  months: number,
): { rate: number; cap: number }[] {
  const togetherCaps = [2_500_000, 2_500_000, 3_000_000, 3_500_000, 4_000_000, 4_500_000];
  return Array.from({ length: months }, (_, i) => {
    const m = i + 1;
    if (m <= 6) {
      if (kind === "together") return { rate: 1, cap: togetherCaps[m - 1] };
      if (kind === "single") return { rate: 1, cap: m <= 3 ? 3_000_000 : 2_000_000 };
      return { rate: 1, cap: m <= 3 ? 2_500_000 : 2_000_000 };
    }
    return { rate: 0.8, cap: 1_600_000 };
  });
}

export function calcParentalLeave(
  monthlyWage: number,
  months: number,
  kind: ParentalLeaveKind,
): { rows: ParentalLeaveMonth[]; total: number } {
  const wage = Math.max(monthlyWage || 0, 0);
  const n = clamp(Math.round(months || 0), 0, 18);
  const rows = parentalLeaveSchedule(kind, n).map((s, i) => ({
    month: i + 1,
    rate: s.rate,
    cap: s.cap,
    amount: clamp(wage * s.rate, 700_000, s.cap),
  }));
  return { rows, total: rows.reduce((a, r) => a + r.amount, 0) };
}

/* ------------------------------------------------------------------ */
/* 2. 육아기 근로시간 단축 급여                                        */
/* 고용보험법 시행령 제104조의2 (2026-01-01 시행 상한액)               */
/* - 매주 최초 10시간 단축분: 기준금액 = 통상임금 100% (상한 250만, 하한 50만) */
/* - 나머지 단축분: 기준금액 = 통상임금 80% (상한 160만, 하한 50만)   */
/* - 각 기준금액 × (해당 단축시간 ÷ 단축 전 소정근로시간)             */
/* ------------------------------------------------------------------ */

export interface ReducedHoursResult {
  reducedHours: number;
  firstPart: number; // 최초 10시간분 월 급여
  restPart: number; // 나머지 단축분 월 급여
  total: number;
  valid: boolean; // 단축 후 주 15~35시간, 단축 발생 여부
}

export function calcReducedHours(
  monthlyWage: number,
  beforeHours: number,
  afterHours: number,
): ReducedHoursResult {
  const wage = Math.max(monthlyWage || 0, 0);
  const before = Math.max(beforeHours || 0, 0);
  const after = Math.max(afterHours || 0, 0);
  const reduced = Math.max(before - after, 0);
  const valid = before > 0 && reduced > 0 && after >= 15 && after <= 35;
  if (before <= 0 || reduced <= 0) {
    return { reducedHours: reduced, firstPart: 0, restPart: 0, total: 0, valid: false };
  }
  const firstHours = Math.min(reduced, 10);
  const restHours = Math.max(reduced - 10, 0);
  const baseFirst = clamp(wage, 500_000, 2_500_000);
  const baseRest = clamp(wage * 0.8, 500_000, 1_600_000);
  const firstPart = (baseFirst * firstHours) / before;
  const restPart = restHours > 0 ? (baseRest * restHours) / before : 0;
  return { reducedHours: reduced, firstPart, restPart, total: firstPart + restPart, valid };
}

/* ------------------------------------------------------------------ */
/* 3. 전세자금대출(주택임차차입금) 원리금상환액 소득공제              */
/* 소득세법 제52조 제4항·국세청 연말정산 안내                          */
/* - 원리금 상환액 40%, 주택청약종합저축 공제(납입액 40%, 연 납입      */
/*   300만원 한도, 총급여 7,000만원 이하)와 합산 연 400만원 한도       */
/* ------------------------------------------------------------------ */

/** 소득세법 제55조 기본세율 구간 (과세표준 상한, 세율) */
export const INCOME_TAX_BRACKETS: { upTo: number; rate: number }[] = [
  { upTo: 14_000_000, rate: 0.06 },
  { upTo: 50_000_000, rate: 0.15 },
  { upTo: 88_000_000, rate: 0.24 },
  { upTo: 150_000_000, rate: 0.35 },
  { upTo: 300_000_000, rate: 0.38 },
  { upTo: 500_000_000, rate: 0.4 },
  { upTo: 1_000_000_000, rate: 0.42 },
  { upTo: Infinity, rate: 0.45 },
];

export function marginalRate(taxableBase: number): number {
  const b = INCOME_TAX_BRACKETS.find((x) => taxableBase <= x.upTo);
  return b ? b.rate : 0.45;
}

export interface JeonseDeductionResult {
  loanDeduction: number; // 한도 적용 전 전세대출 공제액
  savingsDeduction: number; // 한도 적용 전 청약 공제액 (자격 없으면 0)
  savingsEligible: boolean; // 총급여 7,000만원 이하
  deduction: number; // 합산 한도 400만원 적용 후
  capped: boolean;
  /** 총급여를 과세표준으로 가정한 한계세율 (상한 추정) */
  assumedRate: number;
  /** 예상 절세액 범위: 한 단계 낮은 세율 ~ 가정 세율, 지방소득세 10% 포함 */
  savingLow: number;
  savingHigh: number;
}

export function calcJeonseDeduction(
  annualRepayment: number,
  annualSavings: number,
  grossSalary: number,
): JeonseDeductionResult {
  const repay = Math.max(annualRepayment || 0, 0);
  const savings = Math.max(annualSavings || 0, 0);
  const salary = Math.max(grossSalary || 0, 0);
  const loanDeduction = repay * 0.4;
  const savingsEligible = salary > 0 && salary <= 70_000_000;
  const savingsDeduction = savingsEligible ? Math.min(savings, 3_000_000) * 0.4 : 0;
  const sum = loanDeduction + savingsDeduction;
  const deduction = Math.min(sum, 4_000_000);
  const assumedRate = marginalRate(salary);
  const idx = INCOME_TAX_BRACKETS.findIndex((x) => x.rate === assumedRate);
  const lowerRate = idx > 0 ? INCOME_TAX_BRACKETS[idx - 1].rate : assumedRate;
  return {
    loanDeduction,
    savingsDeduction,
    savingsEligible,
    deduction,
    capped: sum > 4_000_000,
    assumedRate,
    savingLow: deduction * lowerRate * 1.1,
    savingHigh: deduction * assumedRate * 1.1,
  };
}

/* ------------------------------------------------------------------ */
/* 4. 재난적 의료비 지원액 체커                                        */
/* 국민건강보험공단 재난적의료비 지원사업 리플릿 (2026-07-01 시행분)   */
/* - 기초생활수급자·차상위: 80%, 본인부담의료비 80만원 초과             */
/* - 기준중위소득 50% 이하: 70%, 1인 120만원 / 2인 이상 160만원 초과   */
/* - 기준중위소득 100% 이하: 60%, 본인부담의료비가 연소득 10% 초과     */
/* - 기준중위소득 100% 초과~200% 이하: 50%, 개별심사                   */
/* - 연간 한도 5,000만원, 진료일수 합계 연 180일 이내                  */
/* - 신청기한: 퇴원일(최종 진료일) 다음 날부터 180일 이내              */
/* ------------------------------------------------------------------ */

export type CatastrophicBand = "basic" | "under50" | "under100" | "under200";

export const CATASTROPHIC_RATE: Record<CatastrophicBand, number> = {
  basic: 0.8,
  under50: 0.7,
  under100: 0.6,
  under200: 0.5,
};

export interface CatastrophicResult {
  rate: number;
  /** 신청 가능 의료비 기준금액 (연소득 비율 구간은 null) */
  threshold: number | null;
  meetsThreshold: boolean | null; // null = 연소득 확인 필요
  /** 제외항목·실손보험금 차감 전 상한 예상액 (연 5,000만원 한도 적용) */
  estimate: number;
  capped: boolean;
}

export function calcCatastrophic(
  band: CatastrophicBand,
  householdSize: number,
  medicalCost: number,
): CatastrophicResult {
  const cost = Math.max(medicalCost || 0, 0);
  const size = Math.max(Math.round(householdSize || 1), 1);
  const rate = CATASTROPHIC_RATE[band];
  let threshold: number | null = null;
  if (band === "basic") threshold = 800_000;
  else if (band === "under50") threshold = size <= 1 ? 1_200_000 : 1_600_000;
  const raw = cost * rate;
  return {
    rate,
    threshold,
    meetsThreshold: threshold === null ? null : cost > threshold,
    estimate: Math.min(raw, 50_000_000),
    capped: raw > 50_000_000,
  };
}

/** 퇴원일(최종 진료일) 다음 날부터 180일째 날짜 (YYYY-MM-DD 입력) */
export function catastrophicDeadline(dischargeDate: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dischargeDate || "");
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (Number.isNaN(d.getTime())) return null;
  d.setUTCDate(d.getUTCDate() + 180);
  return d;
}
