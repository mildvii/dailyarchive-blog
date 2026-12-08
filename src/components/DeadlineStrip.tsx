import Link from "next/link";
import { monthlyChecklist } from "@/config/site";

/** 홈 상단 '이번 달 체크' — 매달 갱신되는 기한 모음 */
export function DeadlineStrip() {
  return (
    <section aria-labelledby="deadline-heading" className="rounded-2xl border border-line bg-surface/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-1">
        <h2 id="deadline-heading" className="text-[13.5px] font-extrabold tracking-[-0.01em] text-ink">
          {monthlyChecklist.headline}
        </h2>
        <span className="text-[10.5px] font-semibold text-brand">{monthlyChecklist.month}</span>
      </div>
      <ul className="mt-3 divide-y divide-line/80">
        {monthlyChecklist.items.map((item) => (
          <li key={item.title}>
            <Link href={item.href} className="group flex items-start gap-3 py-2.5">
              <span className="mt-0.5 w-[42px] shrink-0 rounded-md bg-paper px-1 py-1 text-center text-[10.5px] font-extrabold text-brand ring-1 ring-line">
                {item.date}
              </span>
              <span className="min-w-0">
                <span className="block text-[12.5px] font-semibold text-ink group-hover:text-brand">{item.title}</span>
                <span className="mt-0.5 block text-[11px] leading-[1.5] text-ink-mute">{item.detail}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
