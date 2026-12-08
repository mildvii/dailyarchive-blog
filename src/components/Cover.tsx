import type { PostMeta } from "@/lib/posts";
import { categoryBySlug } from "@/config/site";

type Props = {
  post: Pick<PostMeta, "title" | "category" | "keyNumbers">;
  size?: "lg" | "md" | "sm";
  className?: string;
};

function shade(hex: string, amount: number): string {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amount));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 0xff) + amount));
  const b = Math.max(0, Math.min(255, (n & 0xff) + amount));
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/**
 * 이미지 없이 카테고리 색과 '핵심 숫자'로 만드는 커버.
 * 이미지 파일을 관리하지 않아도 카드마다 시각적 구분이 생기고,
 * 숫자가 먼저 눈에 들어와 클릭 이유가 됩니다.
 */
export function Cover({ post, size = "md", className = "" }: Props) {
  const cat = categoryBySlug[post.category];
  const keyNumber = post.keyNumbers?.[0];
  const base = cat.color;
  const isLarge = size === "lg";
  const isSmall = size === "sm";

  return (
    <div
      className={`relative overflow-hidden rounded-xl ${className}`}
      style={{ background: `linear-gradient(135deg, ${shade(base, -18)} 0%, ${base} 55%, ${shade(base, 26)} 100%)` }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.9) 1px, transparent 1px)",
          backgroundSize: isSmall ? "26px 26px" : "38px 38px",
        }}
      />
      <div
        className="absolute -right-8 -top-10 h-32 w-32 rounded-full border border-white/20"
        style={{ background: "radial-gradient(circle at 35% 35%, rgba(255,255,255,.22), transparent 65%)" }}
      />
      <div className={`relative flex h-full flex-col justify-between ${isSmall ? "p-3" : "p-4 sm:p-5"}`}>
        <span
          className={`font-bold uppercase tracking-[0.18em] text-white/70 ${
            isSmall ? "text-[8.5px]" : "text-[9.5px] sm:text-[10.5px]"
          }`}
        >
          {cat.nameEn}
        </span>
        {keyNumber ? (
          <div>
            <p
              className={`font-extrabold leading-none tracking-[-0.03em] text-white ${
                isSmall ? "text-[19px]" : isLarge ? "text-[34px] sm:text-[44px]" : "text-[24px] sm:text-[28px]"
              }`}
            >
              {keyNumber.value}
            </p>
            {!isSmall && (
              <p className="mt-1.5 truncate text-[10.5px] font-medium text-white/75">{keyNumber.label}</p>
            )}
          </div>
        ) : (
          <p className={`font-bold text-white/90 ${isSmall ? "text-[13px]" : "text-[15px]"}`}>{cat.kicker}</p>
        )}
      </div>
    </div>
  );
}
