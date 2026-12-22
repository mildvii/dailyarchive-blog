import Link from "next/link";
import { categories, site } from "@/config/site";
import { Logo } from "@/components/Logo";

export function Header() {
  return (
    <header className="relative z-40 border-b border-line bg-paper">
      <div className="shell flex h-14 items-center justify-between gap-4 sm:h-16">
        <Logo />

        <nav aria-label="주요 섹션" className="hidden items-center gap-1 lg:flex">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="rounded-full px-3.5 py-2 text-[13.5px] font-semibold text-ink-soft transition-colors hover:bg-surface hover:text-brand"
            >
              {cat.name}
            </Link>
          ))}
          <Link
            href="/tools"
            className="rounded-full px-3.5 py-2 text-[13.5px] font-semibold text-ink-soft transition-colors hover:bg-surface hover:text-brand"
          >
            도구
          </Link>
          <Link
            href="/about"
            className="rounded-full px-3.5 py-2 text-[13.5px] font-semibold text-ink-soft transition-colors hover:bg-surface hover:text-brand"
          >
            소개
          </Link>
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/about"
            className="rounded-full px-2.5 py-2 text-[12px] font-semibold text-ink-mute hover:text-brand lg:hidden"
          >
            소개
          </Link>
          <Link
            href="/search"
            aria-label="글 검색"
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-surface hover:text-brand"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m16.5 16.5 4 4" strokeLinecap="round" />
            </svg>
          </Link>
          <Link href="/rss.xml" aria-label="RSS 구독" className="hidden h-9 w-9 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-surface hover:text-brand sm:flex">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <circle cx="5.5" cy="18.5" r="2.2" />
              <path d="M4 4h1.5c8 0 14.5 6.5 14.5 14.5V20h-3v-1.5C17 11.7 11.3 6 4.5 6H4V4Z" />
            </svg>
          </Link>
        </div>
      </div>

      {/* 모바일: 카테고리 가로 스크롤 */}
      <div className="border-t border-line lg:hidden">
        <nav aria-label="카테고리" className="shell no-scrollbar flex gap-1 overflow-x-auto py-2">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="shrink-0 rounded-full border border-line px-2.5 py-1.5 text-[11.5px] font-semibold tracking-[-0.02em] text-ink-soft"
            >
              {cat.name}
            </Link>
          ))}
          <Link
            href="/tools"
            className="shrink-0 rounded-full border border-line px-2.5 py-1.5 text-[11.5px] font-semibold tracking-[-0.02em] text-ink-soft"
          >
            도구
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="shell py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-[320px] text-[12.5px] leading-[1.75] text-ink-soft">{site.description}</p>
            <p className="mt-3 text-[11.5px] text-ink-mute">{site.editor.name} · {site.editor.role}</p>
          </div>

          <div>
            <p className="kicker text-ink-mute">카테고리</p>
            <ul className="mt-3 space-y-2">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/category/${cat.slug}`} className="text-[13px] text-ink-soft hover:text-brand">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="kicker text-ink-mute">사이트</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/about" className="text-[13px] text-ink-soft hover:text-brand">
                  소개·편집 원칙
                </Link>
              </li>
              <li>
                <Link href="/tools" className="text-[13px] text-ink-soft hover:text-brand">
                  생활 계산 도구
                </Link>
              </li>
              <li>
                <Link href="/tags" className="text-[13px] text-ink-soft hover:text-brand">
                  태그 모아보기
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-[13px] text-ink-soft hover:text-brand">
                  글 검색
                </Link>
              </li>
              <li>
                <Link href="/rss.xml" className="text-[13px] text-ink-soft hover:text-brand">
                  RSS 구독
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="kicker text-ink-mute">약관·문의</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/privacy" className="text-[13px] text-ink-soft hover:text-brand">
                  개인정보처리방침
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[13px] text-ink-soft hover:text-brand">
                  이용약관
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[13px] text-ink-soft hover:text-brand">
                  문의하기
                </Link>
              </li>
              <li>
                <a href={`mailto:${site.contactEmail}`} className="text-[13px] text-ink-soft hover:text-brand">
                  {site.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-6">
          <p className="text-[11.5px] leading-[1.8] text-ink-mute">{site.disclaimer}</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-mute">
            <p>
              © {site.since} {site.brand}. All rights reserved.
            </p>
            <p>정보 제공 목적의 매거진이며, 투자 권유나 세무 대리를 하지 않습니다.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
