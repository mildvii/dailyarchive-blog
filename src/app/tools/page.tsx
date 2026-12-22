import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "생활 계산 도구",
  description: "육아휴직·육아기 근로시간 단축 급여, 전세자금대출 소득공제, 재난적 의료비 지원액을 공식 기준으로 직접 계산해 보세요.",
  alternates: { canonical: "/tools" },
};

const tools = [
  { href: "/tools/parental-leave", name: "육아휴직·육아기 단축 급여 계산기", desc: "월 통상임금과 휴직 개월 수, 단축 전후 근로시간을 넣으면 월별 급여표와 총액을 보여줍니다.", basis: "고용보험법 시행령 제95조·제104조의2 · 2026-12-22 확인" },
  { href: "/tools/jeonse-loan-deduction", name: "전세자금대출 소득공제 계산기", desc: "연 원리금 상환액과 청약통장 납입액을 넣으면 합산 한도 400만 원 적용 후 공제액과 예상 절세액을 보여줍니다.", basis: "소득세법 제52조 · 국세청 연말정산 안내 · 2026-12-22 확인" },
  { href: "/tools/catastrophic-medical", name: "재난적 의료비 지원액 체커", desc: "가구원 수와 소득 구간, 본인부담 의료비를 넣으면 예상 지원액 범위와 신청 기한을 보여줍니다.", basis: "국민건강보험공단 재난적의료비 지원사업 · 2026-12-22 확인" },
];

export default function ToolsPage() {
  return (
    <main className="shell py-10 sm:py-14">
      <p className="text-[12px] font-semibold tracking-widest text-brand">TOOLS</p>
      <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">생활 계산 도구</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
        글에서 본 숫자를 내 숫자로 바꿔 보는 도구입니다. 모든 도구는 법령·기관 공식 기준만 근거로 하고,
        계산식과 기준일을 페이지에 공개합니다. 입력값은 브라우저 안에서만 계산되며 서버로 전송되지 않습니다.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <Link key={t.href} href={t.href} className="block rounded-2xl border border-line bg-paper p-5 transition-colors hover:border-brand">
            <h2 className="text-[17px] font-bold text-ink">{t.name}</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{t.desc}</p>
            <p className="mt-4 text-[12px] text-ink-mute">{t.basis}</p>
            <p className="mt-2 text-[13px] font-semibold text-brand">계산해 보기 →</p>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-[13px] leading-relaxed text-ink-mute">
        도구 결과는 입력값 기준 예상치입니다. 최종 금액과 자격은 관할 기관(고용센터·국세청·국민건강보험공단) 확인이 우선합니다.
      </p>
    </main>
  );
}
