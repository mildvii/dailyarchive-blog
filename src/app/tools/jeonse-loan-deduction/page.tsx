"use client";
import { useMemo, useState } from "react";
import { ToolShell, ResultRow, fmt, inputCls, labelCls } from "@/components/ToolShell";
import { calcJeonseDeduction } from "@/lib/tools-calc";

export default function JeonseLoanDeductionPage() {
  const [repay, setRepay] = useState(10_000_000);
  const [savings, setSavings] = useState(3_000_000);
  const [salary, setSalary] = useState(60_000_000);
  const r = useMemo(
    () => calcJeonseDeduction(repay || 0, savings || 0, salary || 0),
    [repay, savings, salary],
  );

  return (
    <ToolShell
      kicker="TOOLS · 연말정산"
      title="전세자금대출 소득공제 계산기"
      basis="소득세법·국세청 연말정산 안내 기준 · 2026-12-22 확인"
      formula={<>
        <p><strong>주택임차차입금 원리금상환액 공제</strong> — 12월 31일 현재 무주택 세대의 세대주(세대주가 주택자금 공제를 받지 않으면 세대원도 가능)가 국민주택규모(전용 85㎡ 이하, 수도권 제외 도시지역이 아닌 읍·면은 100㎡ 이하) 주택을 임차하려고 받은 대출의 원리금 상환액 40%를 소득공제합니다(소득세법 제52조 제4항).</p>
        <p><strong>주택청약종합저축 공제</strong> — 총급여 7,000만 원 이하 무주택 세대주(배우자 포함)가 연 납입액 300만 원까지의 40%, 최대 120만 원을 공제합니다.</p>
        <p><strong>합산 한도</strong> — 두 공제를 합쳐 연 400만 원을 넘을 수 없습니다. 공제액 = min(원리금 상환액 × 40% + 청약 납입액(300만 원 한도) × 40%, 400만 원).</p>
        <p><strong>예상 절세액</strong> — 소득공제는 과세표준을 줄여 한계세율만큼 세금이 줄어듭니다. 이 계산기는 총급여를 과세표준으로 가정한 세율(소득세법 제55조 기본세율)을 상한으로, 한 단계 낮은 세율을 하한으로 범위를 보여주며 지방소득세 10%를 포함합니다. 실제 과세표준은 근로소득공제 등으로 총급여보다 낮아 절세액은 범위 안에서 정해집니다.</p>
      </>}
      sources={[
        { label: "국세청 주택임차차입금 원리금 상환액 소득공제 안내", url: "https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=40609&cntntsId=239021" },
        { label: "국세청 기본세율표 (소득세법 제55조)", url: "https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2228&cntntsId=7675" },
      ]}
      related={[
        { label: "전세자금대출 소득공제 원리금 40%…청약통장과 합쳐 연 400만 원 한도 계산", href: "/posts/jeonse-loan-income-deduction-2026" },
        { label: "주택청약종합저축 소득공제 120만원과 1순위 조건…2026년 기준 정리", href: "/posts/housing-subscription-savings-2026" },
      ]}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="repay">연 원리금 상환액 (원금+이자, 원)</label>
          <input id="repay" type="number" className={inputCls} value={repay} min={0} step={100000} onChange={(e) => setRepay(Number(e.target.value))} />
        </div>
        <div>
          <label className={labelCls} htmlFor="savings">청약통장 연 납입액 (원)</label>
          <input id="savings" type="number" className={inputCls} value={savings} min={0} step={100000} onChange={(e) => setSavings(Number(e.target.value))} />
        </div>
        <div>
          <label className={labelCls} htmlFor="salary">총급여 (원)</label>
          <input id="salary" type="number" className={inputCls} value={salary} min={0} step={1000000} onChange={(e) => setSalary(Number(e.target.value))} />
        </div>
      </div>

      <div className="mt-6">
        <ResultRow label="전세대출 원리금 공제액 (상환액 × 40%)" value={fmt(r.loanDeduction)} />
        <ResultRow
          label={r.savingsEligible ? "청약통장 공제액 (납입액 300만 원 한도 × 40%)" : "청약통장 공제액 (총급여 7,000만 원 초과로 대상 아님)"}
          value={fmt(r.savingsDeduction)}
        />
        <ResultRow label={r.capped ? "소득공제액 (합산 한도 400만 원 적용)" : "소득공제액"} value={fmt(r.deduction)} strong />
        <ResultRow
          label={`예상 절세액 범위 (지방소득세 포함, 가정 한계세율 ${Math.round(r.assumedRate * 100)}% 이하)`}
          value={r.savingLow === r.savingHigh ? fmt(r.savingHigh) : `${fmt(r.savingLow)} ~ ${fmt(r.savingHigh)}`}
          strong
        />
      </div>
      <p className="mt-4 text-[13px] leading-relaxed text-ink-mute">
        무주택 세대주 여부, 전용면적, 대출 시점·입금 경로 등 요건을 모두 충족해야 공제됩니다. 요건 확인은 관련 글과 국세청 안내를 보세요.
      </p>
    </ToolShell>
  );
}
