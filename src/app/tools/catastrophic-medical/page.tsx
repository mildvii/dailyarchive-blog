"use client";
import { useMemo, useState } from "react";
import { ToolShell, ResultRow, fmt, inputCls, labelCls } from "@/components/ToolShell";
import {
  calcCatastrophic,
  catastrophicDeadline,
  type CatastrophicBand,
} from "@/lib/tools-calc";

const BAND_LABEL: Record<CatastrophicBand, string> = {
  basic: "기초생활수급자·차상위계층 (지원비율 80%)",
  under50: "기준중위소득 50% 이하 (지원비율 70%)",
  under100: "기준중위소득 50% 초과~100% 이하 (지원비율 60%)",
  under200: "기준중위소득 100% 초과~200% 이하 · 개별심사 (지원비율 50%)",
};

export default function CatastrophicMedicalPage() {
  const [size, setSize] = useState(2);
  const [band, setBand] = useState<CatastrophicBand>("under100");
  const [cost, setCost] = useState(10_000_000);
  const [discharge, setDischarge] = useState("");
  const r = useMemo(() => calcCatastrophic(band, size || 1, cost || 0), [band, size, cost]);
  const deadline = useMemo(() => catastrophicDeadline(discharge), [discharge]);
  const dday = deadline
    ? Math.ceil((deadline.getTime() - Date.now()) / 86_400_000)
    : null;

  return (
    <ToolShell
      kicker="TOOLS · 의료비 지원"
      title="재난적 의료비 지원액 체커"
      basis="국민건강보험공단 재난적의료비 지원사업 기준 · 2026-12-22 확인"
      formula={<>
        <p><strong>지원비율</strong> — 기초생활수급자·차상위계층 80%, 기준중위소득 50% 이하 70%, 기준중위소득 100% 이하 60%, 기준중위소득 100% 초과~200% 이하(개별심사) 50%입니다.</p>
        <p><strong>신청 가능한 의료비 기준</strong> — 기초생활수급자·차상위계층은 본인부담의료비 총액 80만 원 초과, 기준중위소득 50% 이하는 1인 가구 120만 원·2인 이상 가구 160만 원 초과, 기준중위소득 100% 이하는 본인부담의료비 총액이 가구 연소득의 10%를 초과해야 합니다. 소득 기준은 가구원 수별 건강보험료로 구분하고, 재산 합산액 7억 원 이하 요건도 함께 봅니다.</p>
        <p><strong>지원액 계산</strong> — [본인부담의료비(선별급여·2·3인실 입원료 등 + 전액본인부담금 + 비급여) − (지원제외항목 + 국가·지자체 지원금 + 실손보험금 등)] × 지원비율. 연간 5,000만 원 한도, 최종 진료일 이전 1년 이내 입원·외래 진료일수 합계 연 180일 이내입니다. 이 체커의 예상액은 제외항목·실손보험금 차감 전 상한이므로 실제 지원액은 이보다 적을 수 있습니다.</p>
        <p><strong>신청 기한</strong> — 퇴원일(외래는 최종 진료일) 다음 날부터 180일 이내(토·공휴일 포함)에 국민건강보험공단 지사에 신청합니다. 2026년 7월 1일 이후 진료분부터 경증질환, 7대 중증질환 외 2·3인실 입원료, 관리급여, 10만 원 미만 진료비·약제비는 지원에서 제외됩니다.</p>
      </>}
      sources={[
        { label: "국민건강보험공단 재난적의료비 지원사업 리플릿 (2026-07-01 시행분)", url: "https://www.nhis.or.kr/renewal_popup/poster/20260701_poster_longdesc_1.html" },
      ]}
      related={[
        { label: "재난적 의료비 지원 조건과 신청법…비급여 포함 최대 80%, 연 5천만 원 한도", href: "/posts/catastrophic-medical-expense-2026" },
        { label: "산정특례 대상 질병과 본인부담률…암 5%, 희귀질환 7%와 등록 신청 순서", href: "/posts/medical-special-case-copay-2026" },
      ]}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="size">가구원 수</label>
          <input id="size" type="number" className={inputCls} value={size} min={1} max={10} onChange={(e) => setSize(Number(e.target.value))} />
        </div>
        <div>
          <label className={labelCls} htmlFor="band">소득 구간</label>
          <select id="band" className={inputCls} value={band} onChange={(e) => setBand(e.target.value as CatastrophicBand)}>
            {(Object.keys(BAND_LABEL) as CatastrophicBand[]).map((b) => (
              <option key={b} value={b}>{BAND_LABEL[b]}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="cost">본인부담 의료비 총액 (원)</label>
          <input id="cost" type="number" className={inputCls} value={cost} min={0} step={100000} onChange={(e) => setCost(Number(e.target.value))} />
        </div>
        <div>
          <label className={labelCls} htmlFor="discharge">퇴원일 또는 최종 진료일 (선택)</label>
          <input id="discharge" type="date" className={inputCls} value={discharge} onChange={(e) => setDischarge(e.target.value)} />
        </div>
      </div>

      <div className="mt-6">
        <ResultRow label="적용 지원비율" value={`${Math.round(r.rate * 100)}%`} />
        {r.threshold !== null ? (
          <ResultRow
            label={`신청 기준 의료비 (${fmt(r.threshold)} 초과)`}
            value={r.meetsThreshold ? "기준 초과 — 신청 검토 가능" : "기준 이하 — 신청 기준 미달"}
          />
        ) : (
          <ResultRow
            label="신청 기준 의료비"
            value={band === "under200" ? "개별심사 — 공단 확인 필요" : "가구 연소득의 10% 초과 여부 확인 필요"}
          />
        )}
        <ResultRow
          label={r.capped ? "예상 지원액 상한 (연 5,000만 원 한도 적용, 차감 전)" : "예상 지원액 상한 (제외항목·실손 차감 전)"}
          value={fmt(r.estimate)}
          strong
        />
        {deadline && (
          <ResultRow
            label="신청 마감일 (퇴원일 다음 날부터 180일)"
            value={`${deadline.getUTCFullYear()}년 ${deadline.getUTCMonth() + 1}월 ${deadline.getUTCDate()}일${dday !== null ? (dday >= 0 ? ` · D-${dday}` : " · 기한 경과") : ""}`}
            strong
          />
        )}
      </div>
      <p className="mt-4 text-[13px] leading-relaxed text-ink-mute">
        실제 지원액은 지원제외항목과 실손보험금 등을 뺀 금액에 지원비율을 곱해 정해집니다. 소득 구간은 건강보험료 기준이라, 구간이 애매하면 국민건강보험공단(1577-1000)에 먼저 확인하세요.
      </p>
    </ToolShell>
  );
}
