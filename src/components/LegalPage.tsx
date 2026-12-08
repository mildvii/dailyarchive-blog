import Link from "next/link";

export function LegalPage({
  title,
  description,
  updated,
  children,
}: {
  title: string;
  description: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="shell max-w-[820px] pb-16 pt-6">
      <nav aria-label="현재 위치" className="flex items-center gap-1.5 text-[11.5px] text-ink-mute">
        <Link href="/" className="hover:text-brand">홈</Link>
        <span aria-hidden="true" className="text-line">/</span>
        <span className="text-ink-soft" aria-current="page">{title}</span>
      </nav>

      <header className="mt-5 border-b border-line pb-6">
        <h1 className="text-[27px] font-extrabold tracking-[-0.04em] text-ink sm:text-[31px]">{title}</h1>
        <p className="mt-2 text-[14px] leading-[1.75] text-ink-soft">{description}</p>
        <p className="mt-3 text-[11.5px] text-ink-mute">최종 수정 {updated}</p>
      </header>

      <div className="article-body mt-7 !text-[15.5px] [&_h2]:!mt-9 [&_h2]:!text-[19px] [&_h3]:!text-[16.5px] [&_p]:!text-[15px] [&_li]:!text-[15px]">
        {children}
      </div>
    </div>
  );
}
