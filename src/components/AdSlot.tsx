"use client";

import { useEffect, useRef } from "react";
import { site } from "@/config/site";

type Props = {
  /** 애드센스 광고 단위 ID (비어 있으면 광고를 그리지 않음) */
  slot: string;
  /** 지면 이름 — 미리보기에서 위치를 구분하는 데 씁니다 */
  name: string;
  /** auto | rectangle | horizontal */
  format?: string;
  minHeight?: number;
  className?: string;
};

/** 로컬 검수용 미리보기 — 배포 빌드에는 넣지 않습니다. */
const PREVIEW = process.env.NEXT_PUBLIC_ADS_PREVIEW === "1";

export function AdSlot({ slot, name, format = "auto", minHeight = 250, className = "" }: Props) {
  const pushed = useRef(false);
  const enabled = Boolean(slot);

  useEffect(() => {
    if (!enabled || pushed.current) return;
    try {
      const w = window as typeof window & { adsbygoogle?: unknown[] };
      w.adsbygoogle = w.adsbygoogle || [];
      w.adsbygoogle.push({});
      pushed.current = true;
    } catch {
      /* 스크립트가 아직 없으면 다음 지면에서 다시 시도 */
    }
  }, [enabled]);

  if (!enabled) {
    if (!PREVIEW) return null;
    return (
      <aside
        aria-label="광고 지면 미리보기"
        className={`overflow-hidden rounded-xl border border-dashed border-line bg-surface/60 ${className}`}
        style={{ minHeight }}
      >
        <div className="flex h-full min-h-[inherit] flex-col items-center justify-center gap-1 px-4 py-6 text-center">
          <span className="kicker text-ink-mute">AD SLOT</span>
          <p className="text-[12px] font-semibold text-ink-soft">{name}</p>
          <p className="text-[10.5px] text-ink-mute">애드센스 광고 단위 연결 대기 · 최소 높이 {minHeight}px</p>
        </div>
      </aside>
    );
  }

  return (
    <aside aria-label="광고" className={className}>
      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-mute">{site.ads.label}</p>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: "block", minHeight }}
        data-ad-client={site.adsensePublisherId}
        data-ad-slot={slot}
        data-ad-format={format}
        {...(format !== "autorelaxed" ? { "data-full-width-responsive": "true" } : {})}
      />
    </aside>
  );
}
