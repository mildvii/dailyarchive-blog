"use client";

import { useState } from "react";

export function ShareBar({ title, compact = false }: { title: string; compact?: boolean }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    const nav = navigator as Navigator & { share?: (data: ShareData) => Promise<void> };
    if (nav.share) {
      try {
        await nav.share({ title, url });
        return;
      } catch {
        /* 사용자가 취소하면 복사로 넘어감 */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("아래 주소를 복사하세요", url);
    }
  }

  return (
    <div className={`flex items-center gap-1.5 ${compact ? "" : ""}`}>
      <button
        type="button"
        onClick={share}
        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1.5 text-[11.5px] font-semibold text-ink-soft transition-colors hover:border-brand hover:text-brand"
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" strokeLinecap="round" />
          <path d="M12 16V3m0 0L7 8m5-5 5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {copied ? "복사됨" : "공유"}
      </button>
    </div>
  );
}
