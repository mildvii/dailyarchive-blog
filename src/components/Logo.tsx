import Link from "next/link";
import { site } from "@/config/site";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${site.name} 홈`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-[11px] bg-brand text-white shadow-sm transition-colors group-hover:bg-brand-dark">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <rect x="2" y="10" width="3" height="6" rx="1" fill="currentColor" opacity="0.75" />
          <rect x="7.5" y="6" width="3" height="10" rx="1" fill="currentColor" />
          <rect x="13" y="2" width="3" height="14" rx="1" fill="currentColor" opacity="0.55" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[17px] font-extrabold tracking-[-0.04em] text-ink">{site.name}</span>
          <span className="mt-1 text-[8.5px] font-bold uppercase tracking-[0.2em] text-ink-mute">
            {site.nameEn}
          </span>
        </span>
      )}
    </Link>
  );
}
