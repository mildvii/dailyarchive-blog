import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryBySlug, site } from "@/config/site";
import { formatDate, getAllSlugs, getPost, getRelated } from "@/lib/posts";
import { CategoryTag, PostCard } from "@/components/PostCard";
import { KeySummary } from "@/components/KeySummary";
import { Toc, TocMobile } from "@/components/Toc";
import { Faq } from "@/components/Faq";
import { AdSlot } from "@/components/AdSlot";
import { ShareBar } from "@/components/ShareBar";
import { ReadingProgress } from "@/components/ReadingProgress";
import { tight } from "@/lib/text";
import { PopularBox, CategoryBox } from "@/components/Sidebar";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "글을 찾을 수 없습니다" };
  const cat = categoryBySlug[post.category];
  const url = `/posts/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      siteName: site.brand,
      locale: site.locale,
      publishedTime: `${post.date}T08:00:00+09:00`,
      modifiedTime: `${post.updated ?? post.date}T08:00:00+09:00`,
      section: cat.name,
      tags: post.tags,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["/og-image.png"],
    },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const cat = categoryBySlug[post.category];
  const related = getRelated(post, 6);
  const url = `${site.url}/posts/${post.slug}`;
  const updated = post.updated ?? post.date;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: `${post.date}T08:00:00+09:00`,
    dateModified: `${updated}T08:00:00+09:00`,
    inLanguage: "ko",
    articleSection: cat.name,
    keywords: post.tags.join(", "),
    wordCount: post.charCount,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Organization", name: post.author, url: `${site.url}/about` },
    publisher: { "@type": "Organization", name: site.brand, url: site.url },
    image: `${site.url}/og-image.png`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: site.url },
      { "@type": "ListItem", position: 2, name: cat.name, item: `${site.url}/category/${cat.slug}` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  const faqJsonLd =
    post.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }
      : null;

  return (
    <article className="pb-4">
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <header className="shell pt-4 sm:pt-6">
        <nav aria-label="현재 위치" className="flex items-start gap-1.5 text-[11.5px] text-ink-mute">
          <Link href="/" className="shrink-0 hover:text-brand">
            홈
          </Link>
          <span aria-hidden="true" className="text-line">
            /
          </span>
          <Link href={`/category/${cat.slug}`} className="shrink-0 hover:text-brand">
            {cat.name}
          </Link>
          <span aria-hidden="true" className="text-line">
            /
          </span>
          <span className="line-clamp-1 text-ink-soft" aria-current="page">
            {post.title}
          </span>
        </nav>

        <div className="mt-4 max-w-[760px]">
          <div className="flex flex-wrap items-center gap-2">
            <CategoryTag category={post.category} solid />
            <span className="text-[11px] font-semibold text-ink-mute">{cat.nameEn}</span>
          </div>
          <h1 className="mt-3 text-[26px] font-extrabold leading-[1.28] tracking-[-0.045em] text-ink sm:text-[34px]">
            {tight(post.title)}
          </h1>
          <p className="mt-3 text-[15px] leading-[1.78] text-ink-soft sm:text-[16px]">{post.description}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 border-y border-line py-3 text-[11.5px] text-ink-mute">
            <span className="font-semibold text-ink">{post.author}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.updated && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-brand">{formatDate(post.updated)} 갱신</span>
              </>
            )}
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span>{post.readingMinutes}분 읽기</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">{post.charCount.toLocaleString("ko-KR")}자</span>
            <div className="ml-auto shrink-0">
              <ShareBar title={post.title} />
            </div>
          </div>
        </div>

        <div className="mt-5 max-w-[760px]">
          <AdSlot slot={site.ads.slots.articleTop} name="본문 상단" format="rectangle" size="card" />
        </div>

        <div className="max-w-[760px] lg:max-w-[720px]">
          <KeySummary summary={post.summary} keyNumbers={post.keyNumbers} />
          {(() => {
            const primarySource = post.sources.find((s) => s.url);
            if (!primarySource?.url) return null;
            return (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand/25 bg-brand-soft/60 px-4 py-3.5">
                <div className="min-w-0">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand">공식 안내 바로가기</p>
                  <p className="mt-0.5 truncate text-[13px] font-bold text-ink">{primarySource.label}</p>
                </div>
                <a
                  href={primarySource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-lg bg-brand px-4 py-2 text-[12.5px] font-bold text-white transition hover:opacity-90"
                >
                  대상·신청 확인하기 →
                </a>
              </div>
            );
          })()}
        </div>

        <div className="mt-5 max-w-[760px] lg:hidden">
          <TocMobile items={post.toc} />
        </div>
      </header>

      <div className="shell mt-6 grid gap-10 lg:grid-cols-[minmax(0,720px)_300px] lg:gap-14">
        <div className="min-w-0">
          {(() => {
            const merged = post.htmlParts.join("");
            const chunks = merged.split(/(?=<h2[\s>])/i).filter(Boolean);
            const primarySource = post.sources.find((s) => s.url);
            const middlePool = site.ads.slots.articleMiddlePool;

            return (
              <>
                {chunks.map((chunk, index) => {
                  const showAd = index >= 1 && index <= 4;
                  const slotId = middlePool[(index - 1) % middlePool.length] || site.ads.slots.articleMiddle;
                  const useSlim = index % 2 === 0;
                  return (
                    <div key={index}>
                      {showAd && (
                        <div className="my-7">
                          <AdSlot
                            slot={slotId}
                            name={`본문 중간 ${index}`}
                            format={useSlim ? "horizontal" : "rectangle"}
                            size={useSlim ? "slim" : "card"}
                          />
                        </div>
                      )}
                      <div className="article-body" dangerouslySetInnerHTML={{ __html: chunk }} />
                    </div>
                  );
                })}

                <div className="mt-7">
                  <AdSlot slot={site.ads.slots.articleBeforeCta} name="CTA 상단" format="horizontal" size="slim" />
                </div>

                {primarySource?.url && (
                  <div className="mt-6 rounded-2xl border border-brand/25 bg-brand-soft/60 p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand">공식 안내 바로가기</p>
                    <p className="mt-1 text-[14px] font-bold text-ink">{primarySource.label}</p>
                    <a
                      href={primarySource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2.5 text-[13px] font-bold text-white transition hover:opacity-90"
                    >
                      대상·신청 방법 확인하기 →
                    </a>
                  </div>
                )}
              </>
            );
          })()}

          <div className="mt-8">
            <AdSlot slot={site.ads.slots.articleBottom} name="본문 하단 (멀티플렉스)" format="autorelaxed" size="full" />
          </div>

          {post.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-1.5 border-t border-line pt-5">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/tags#${encodeURIComponent(tag)}`}
                  className="rounded-full border border-line px-2.5 py-1 text-[11.5px] text-ink-soft hover:border-brand hover:text-brand"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          <div className="mt-8 rounded-2xl bg-surface p-5">
            <div className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-[12px] font-bold text-white">
                살림
              </div>
              <div>
                <p className="text-[13px] font-bold text-ink">{post.author}</p>
                <p className="mt-1 text-[12.5px] leading-[1.7] text-ink-soft">{site.editor.bio}</p>
                <Link href="/about" className="mt-1.5 inline-block text-[11.5px] font-semibold text-brand hover:underline">
                  편집 원칙 보기 →
                </Link>
              </div>
            </div>
          </div>

          {/* 출처·면책 */}
          <section aria-labelledby="source-heading" className="mt-6 rounded-2xl border border-line p-5">
            <h2 id="source-heading" className="text-[12.5px] font-extrabold text-ink">
              확인한 자료와 기준
            </h2>
            {post.sources.length > 0 && (
              <ul className="mt-2 space-y-1">
                {post.sources.map((source) => (
                  <li key={source.label} className="text-[11.5px] leading-[1.6] text-ink-mute">
                    {source.url ? (
                      <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-2 hover:text-brand">
                        {source.label}
                      </a>
                    ) : (
                      source.label
                    )}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-3 border-t border-line pt-3 text-[11px] leading-[1.75] text-ink-mute">{site.disclaimer}</p>
          </section>

          <Faq items={post.faq} />

          <div className="mt-8">
            <AdSlot slot={site.ads.slots.articleAfterFaq} name="FAQ 하단" format="rectangle" size="card" />
          </div>

          <nav aria-label="이전·다음 글" className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line sm:grid-cols-2">
            {post.prev ? (
              <Link href={`/posts/${post.prev.slug}`} className="group bg-paper p-4 hover:bg-surface">
                <span className="kicker text-ink-mute">이전 글</span>
                <p className="mt-1.5 line-clamp-2 text-[13.5px] font-semibold leading-snug text-ink group-hover:text-brand">
                  {post.prev.title}
                </p>
              </Link>
            ) : (
              <div className="p-4" />
            )}
            {post.next ? (
              <Link
                href={`/posts/${post.next.slug}`}
                className="group bg-paper p-4 hover:bg-surface sm:border-l sm:border-line sm:text-right"
              >
                <span className="kicker text-ink-mute">다음 글</span>
                <p className="mt-1.5 line-clamp-2 text-[13.5px] font-semibold leading-snug text-ink group-hover:text-brand">
                  {post.next.title}
                </p>
              </Link>
            ) : (
              <div className="p-4" />
            )}
          </nav>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-[88px] space-y-6">
            <div className="rounded-2xl border border-line p-4">
              <Toc items={post.toc} />
            </div>
            <AdSlot slot={site.ads.slots.sidebar} name="사이드바" format="rectangle" size="card" />
            <PopularBox limit={5} compact />
            <CategoryBox />
            <AdSlot slot={site.ads.slots.sidebarBottom} name="사이드바 하단" format="rectangle" size="card" />
          </div>
        </aside>
      </div>

      <div className="shell mt-10">
        <AdSlot slot={site.ads.slots.articleRelatedTop} name="관련 글 상단" format="horizontal" size="slim" />
      </div>

      <section aria-labelledby="related-heading" className="shell mt-8 border-t border-line pt-7">
        <div className="flex items-baseline justify-between">
          <h2 id="related-heading" className="text-[19px] font-extrabold tracking-[-0.03em] text-ink">
            함께 읽으면 좋은 글
          </h2>
          <Link href={`/category/${cat.slug}`} className="text-[11.5px] font-semibold text-ink-mute hover:text-brand">
            {cat.name} 더 보기 →
          </Link>
        </div>
        <div className="mt-5 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <PostCard key={item.slug} post={item} />
          ))}
        </div>
      </section>
    </article>
  );
}
