import type { KeyNumber } from "@/lib/posts";

export function KeySummary({
  summary,
  keyNumbers,
}: {
  summary: string[];
  keyNumbers: KeyNumber[];
}) {
  if (summary.length === 0 && keyNumbers.length === 0) return null;
  return (
    <section
      aria-labelledby="summary-heading"
      className="mt-6 overflow-hidden rounded-2xl border border-brand/15 bg-surface"
    >
      <div className="flex items-center gap-2 border-b border-brand/10 bg-brand-tint/70 px-4 py-2.5 sm:px-5">
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-brand text-[10px] font-bold text-white">핵</span>
        <h2 id="summary-heading" className="text-[12.5px] font-extrabold tracking-[-0.01em] text-brand">
          3줄 요약
        </h2>
        <span className="ml-auto text-[10.5px] text-brand/70">이 글의 결론부터</span>
      </div>

      <div className="px-4 py-4 sm:px-5">
        {summary.length > 0 && (
          <ol className="space-y-2.5">
            {summary.map((line, i) => (
              <li key={line} className="flex gap-2.5 text-[14px] leading-[1.7] text-ink/90">
                <span className="mt-[3px] flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-brand/10 text-[10.5px] font-bold text-brand">
                  {i + 1}
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        )}

        {keyNumbers.length > 0 && (
          <dl
            className={`mt-4 grid gap-px overflow-hidden rounded-xl border border-brand/10 bg-brand/10 ${
              keyNumbers.length === 2 ? "grid-cols-2" : keyNumbers.length >= 3 ? "grid-cols-3" : "grid-cols-1"
            }`}
          >
            {keyNumbers.map((item) => (
              <div key={item.label} className="bg-paper px-3 py-3">
                <dt className="text-[10.5px] font-semibold text-ink-mute">{item.label}</dt>
                <dd className="mt-1 text-[15px] font-extrabold leading-tight tracking-[-0.02em] text-brand sm:text-[16.5px]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
