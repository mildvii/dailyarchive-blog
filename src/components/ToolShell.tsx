import Link from "next/link";
import type { ReactNode } from "react";

export const fmt = (n: number) => Math.round(n).toLocaleString("ko-KR") + "원";
export const inputCls =
  "w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-[15px] text-ink outline-none focus:border-brand";
export const labelCls = "mb-1.5 block text-[13px] font-semibold text-ink-soft";

export function ToolShell({
  kicker, title, basis, children, formula, sources, related,
}: {
  kicker: string; title: string; basis: string; children: ReactNode;
  formula: ReactNode; sources: { label: string; url: string }[];
  related: { label: string; href: string }[];
}) {
  return (
    <main className="shell py-10 sm:py-14">
      <p className="text-[12px] font-semibold tracking-widest text-brand">{kicker}</p>
      <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
      <p className="mt-2 text-[13px] text-ink-mute">{basis} · 입력값은 브라우저 안에서만 계산되며 서버로 전송되지 않습니다.</p>
      <section className="mt-7 rounded-2xl border border-line bg-surface p-5 sm:p-7">{children}</section>
      <section className="mt-10 max-w-3xl">
        <h2 className="text-xl font-bold text-ink">계산식 공개</h2>
        <div className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-ink-soft">{formula}</div>
        <h2 className="mt-8 text-xl font-bold text-ink">공식 출처</h2>
        <ul className="mt-3 space-y-1.5 text-[14.5px]">
          {sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-2">{s.label}</a>
            </li>
          ))}
        </ul>
        <p className="mt-8 rounded-xl border border-line p-4 text-[13.5px] leading-relaxed text-ink-mute">
          이 결과는 입력값 기준 예상치이며 참고용입니다. 최종 금액·자격은 관할 기관(고용센터·국세청·국민건강보험공단) 확인이 우선합니다.
        </p>
        <h2 className="mt-8 text-xl font-bold text-ink">관련 글</h2>
        <ul className="mt-3 space-y-1.5 text-[14.5px]">
          {related.map((r) => (
            <li key={r.href}><Link href={r.href} className="text-brand underline underline-offset-2">{r.label}</Link></li>
          ))}
          <li><Link href="/tools" className="text-brand underline underline-offset-2">다른 생활 계산 도구 보기</Link></li>
        </ul>
      </section>
    </main>
  );
}

export function ResultRow({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line/60 py-2.5 last:border-0">
      <span className="text-[14px] text-ink-soft">{label}</span>
      <span className={strong ? "text-[19px] font-bold text-brand" : "text-[15px] font-semibold text-ink"}>{value}</span>
    </div>
  );
}
