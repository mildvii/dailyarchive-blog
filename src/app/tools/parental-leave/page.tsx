"use client";
import { useMemo, useState } from "react";
import { ToolShell, ResultRow, fmt, inputCls, labelCls } from "@/components/ToolShell";
import {
  calcParentalLeave,
  calcReducedHours,
  type ParentalLeaveKind,
} from "@/lib/tools-calc";

export default function ParentalLeavePage() {
  const [mode, setMode] = useState<"leave" | "reduced">("leave");
  const [wage, setWage] = useState(3_000_000);
  const [months, setMonths] = useState(12);
  const [kind, setKind] = useState<ParentalLeaveKind>("general");
  const [before, setBefore] = useState(40);
  const [after, setAfter] = useState(30);

  const leave = useMemo(() => calcParentalLeave(wage || 0, months || 0, kind), [wage, months, kind]);
  const reduced = useMemo(() => calcReducedHours(wage || 0, before || 0, after || 0), [wage, before, after]);

  return (
    <ToolShell
      kicker="TOOLS · 육아휴직"
      title="육아휴직·육아기 근로시간 단축 급여 계산기"
      basis="고용보험법 시행령 기준 · 2026-12-22 확인"
      formula={<>
        <p><strong>육아휴직 급여 (일반)</strong> — 1~3개월: 월 통상임금의 100%(상한 250만 원), 4~6개월: 100%(상한 200만 원), 7개월째부터: 80%(상한 160만 원). 전 구간 하한 월 70만 원입니다(고용보험법 시행령 제95조).</p>
        <p><strong>부모 함께 특례(6+6)</strong> — 자녀 출생 후 18개월 이내에 부모가 모두 육아휴직을 하면 각자 첫 6개월은 통상임금의 100%에 상한이 250·250·300·350·400·450만 원으로 단계적으로 오릅니다. 7개월째부터는 일반과 같은 80%(상한 160만 원)입니다(제95조의3 제1항). 한부모는 1~3개월 상한 300만 원, 4~6개월 200만 원, 7개월째부터 80%(상한 160만 원)입니다(제95조의3 제3항).</p>
        <p><strong>육아기 근로시간 단축 급여</strong> — 매주 최초 10시간 단축분은 기준금액(통상임금 100%, 상한 250만 원·하한 50만 원) × 10 ÷ 단축 전 소정근로시간, 나머지 단축분은 기준금액(통상임금 80%, 상한 160만 원·하한 50만 원) × 나머지 단축시간 ÷ 단축 전 소정근로시간입니다(제104조의2, 2026년 1월 1일 시행 상한액). 단축 후 근로시간은 주 15시간 이상 35시간 이내여야 합니다.</p>
        <p>월 단위 금액으로 계산합니다. 휴직·단축 기간이 한 달에 못 미치는 달은 일할 계산되어 실제 지급액과 다를 수 있습니다.</p>
      </>}
      sources={[
        { label: "국가법령정보센터 고용보험법 시행령 제95조·제95조의3·제104조의2", url: "https://law.go.kr/LSW/lsLinkCommonInfo.do?lspttninfSeq=106251" },
        { label: "고용24 육아기 근로시간 단축 제도안내", url: "https://m.work24.go.kr/cm/c/f/1100/selecSystInfo.do?systId=SI00000397" },
      ]}
      related={[
        { label: "육아휴직 급여 월 최대 250만원…기간별 상한과 부모 함께 특례", href: "/posts/parental-leave-benefit-2026" },
        { label: "육아기 근로시간 단축 급여 계산법…주 30시간이면 얼마, 상한 250만 원 기준", href: "/posts/childcare-reduced-hours-benefit-2026" },
      ]}
    >
      <div className="mb-5 flex gap-2" role="tablist" aria-label="계산 종류">
        <button type="button" onClick={() => setMode("leave")} className={`rounded-full px-4 py-2 text-[13.5px] font-semibold ${mode === "leave" ? "bg-brand text-white" : "border border-line bg-paper text-ink-soft"}`}>육아휴직 급여</button>
        <button type="button" onClick={() => setMode("reduced")} className={`rounded-full px-4 py-2 text-[13.5px] font-semibold ${mode === "reduced" ? "bg-brand text-white" : "border border-line bg-paper text-ink-soft"}`}>육아기 근로시간 단축 급여</button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="wage">월 통상임금 (원)</label>
          <input id="wage" type="number" className={inputCls} value={wage} min={0} step={10000} onChange={(e) => setWage(Number(e.target.value))} />
        </div>
        {mode === "leave" ? (
          <>
            <div>
              <label className={labelCls} htmlFor="kind">구분</label>
              <select id="kind" className={inputCls} value={kind} onChange={(e) => setKind(e.target.value as ParentalLeaveKind)}>
                <option value="general">일반</option>
                <option value="together">부모 함께 특례 (6+6, 생후 18개월 이내)</option>
                <option value="single">한부모</option>
              </select>
            </div>
            <div>
              <label className={labelCls} htmlFor="months">휴직 개월 수 (최대 18개월)</label>
              <input id="months" type="number" className={inputCls} value={months} min={0} max={18} onChange={(e) => setMonths(Number(e.target.value))} />
            </div>
          </>
        ) : (
          <>
            <div>
              <label className={labelCls} htmlFor="before">단축 전 주 소정근로시간</label>
              <input id="before" type="number" className={inputCls} value={before} min={0} max={60} onChange={(e) => setBefore(Number(e.target.value))} />
            </div>
            <div>
              <label className={labelCls} htmlFor="after">단축 후 주 소정근로시간 (15~35시간)</label>
              <input id="after" type="number" className={inputCls} value={after} min={0} max={60} onChange={(e) => setAfter(Number(e.target.value))} />
            </div>
          </>
        )}
      </div>

      {mode === "leave" ? (
        <div className="mt-6">
          {leave.rows.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-[14px]">
                <thead>
                  <tr className="border-b border-line text-left text-[12.5px] text-ink-mute">
                    <th className="py-2 pr-3 font-semibold">휴직 개월</th>
                    <th className="py-2 pr-3 font-semibold">지급률</th>
                    <th className="py-2 pr-3 font-semibold">상한액</th>
                    <th className="py-2 text-right font-semibold">월 급여</th>
                  </tr>
                </thead>
                <tbody>
                  {leave.rows.map((r) => (
                    <tr key={r.month} className="border-b border-line/60 last:border-0">
                      <td className="py-2 pr-3 text-ink-soft">{r.month}개월째</td>
                      <td className="py-2 pr-3 text-ink-soft">{Math.round(r.rate * 100)}%</td>
                      <td className="py-2 pr-3 text-ink-soft">{fmt(r.cap)}</td>
                      <td className="py-2 text-right font-semibold text-ink">{fmt(r.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <ResultRow label={`${leave.rows.length}개월 총 수령액`} value={fmt(leave.total)} strong />
        </div>
      ) : (
        <div className="mt-6">
          {!reduced.valid && (
            <p className="mb-3 rounded-xl border border-line bg-paper p-3.5 text-[13.5px] leading-relaxed text-ink-soft">
              단축 후 근로시간은 주 15시간 이상 35시간 이내여야 육아기 근로시간 단축 급여 대상입니다. 입력값을 확인해 주세요.
            </p>
          )}
          <ResultRow label={`주당 단축시간`} value={`${reduced.reducedHours}시간`} />
          <ResultRow label="최초 10시간 단축분 (월)" value={fmt(reduced.firstPart)} />
          <ResultRow label="나머지 단축분 (월)" value={fmt(reduced.restPart)} />
          <ResultRow label="월 단축 급여 합계" value={fmt(reduced.total)} strong />
        </div>
      )}
    </ToolShell>
  );
}
