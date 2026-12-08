import type { FaqItem } from "@/lib/posts";

/** FAQ 아코디언 — JS 없이 동작하는 details 기반 (모바일 속도·접근성) */
export function Faq({ items }: { items: FaqItem[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="faq-heading" className="mt-12">
      <h2 id="faq-heading" className="text-[20px] font-extrabold tracking-[-0.02em] text-ink">
        자주 묻는 질문
      </h2>
      <div className="mt-4 divide-y divide-line rounded-xl border border-line">
        {items.map((item) => (
          <details key={item.q} className="faq-item group px-4 py-3.5 sm:px-5">
            <summary className="flex cursor-pointer items-start justify-between gap-3 text-[14.5px] font-semibold leading-[1.55] text-ink">
              <span className="flex gap-2">
                <span className="font-extrabold text-brand">Q</span>
                <span>{item.q}</span>
              </span>
              <span className="faq-icon mt-0.5 shrink-0 text-[18px] font-light leading-none text-ink-mute transition-transform duration-200">
                +
              </span>
            </summary>
            <div className="mt-2.5 flex gap-2 pl-0 text-[14px] leading-[1.75] text-ink-soft">
              <span className="font-extrabold text-amber">A</span>
              <p className="m-0">{item.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
