"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/markdown";

function TocList({ items, active }: { items: TocItem[]; active: string }) {
  return (
    <ol className="space-y-1.5 border-l border-line">
      {items.map((item) => (
        <li key={item.id} className={item.depth === 3 ? "pl-3" : ""}>
          <a
            href={`#${item.id}`}
            className={`-ml-px block border-l py-0.5 pl-3 text-[12.5px] leading-[1.5] transition-colors ${
              active === item.id
                ? "border-brand font-semibold text-brand"
                : "border-transparent text-ink-soft hover:border-ink/25 hover:text-ink"
            }`}
          >
            {item.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** 데스크톱용 고정 목차 — 읽는 위치를 표시 */
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px", threshold: [0, 1] },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 2) return null;

  return (
    <nav aria-label="목차" className="text-[12.5px]">
      <p className="kicker mb-3 text-ink-mute">목차</p>
      <TocList items={items} active={active} />
    </nav>
  );
}

/** 모바일용 접이식 목차 */
export function TocMobile({ items }: { items: TocItem[] }) {
  if (items.length < 2) return null;
  return (
    <details className="group rounded-xl border border-line bg-surface/60 px-4 py-3">
      <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] font-bold text-ink">
        <span>목차 {items.length}개</span>
        <span className="text-[11px] font-medium text-ink-mute group-open:hidden">펼치기</span>
        <span className="hidden text-[11px] font-medium text-ink-mute group-open:inline">접기</span>
      </summary>
      <div className="mt-3">
        <TocList items={items} active="" />
      </div>
    </details>
  );
}
