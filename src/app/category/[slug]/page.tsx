import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, categoryBySlug, type CategorySlug } from "@/config/site";
import { getPostsByCategory } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import { PopularBox } from "@/components/Sidebar";
import { tight } from "@/lib/text";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = categoryBySlug[slug as CategorySlug];
  if (!cat) return { title: "카테고리를 찾을 수 없습니다" };
  return {
    title: `${cat.name} 글 모음`,
    description: cat.description,
    alternates: { canonical: `/category/${cat.slug}` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const cat = categoryBySlug[slug as CategorySlug];
  if (!cat) notFound();
  const posts = getPostsByCategory(cat.slug);
  const [lead, ...rest] = posts;

  return (
    <div className="shell pb-12 pt-6">
      <nav aria-label="현재 위치" className="flex items-center gap-1.5 text-[11.5px] text-ink-mute">
        <Link href="/" className="hover:text-brand">
          홈
        </Link>
        <span aria-hidden="true" className="text-line">
          /
        </span>
        <span className="text-ink-soft" aria-current="page">
          {cat.name}
        </span>
      </nav>

      <header className="mt-5 border-b border-line pb-6">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
          <span className="kicker" style={{ color: cat.color }}>
            {cat.nameEn}
          </span>
        </div>
        <h1 className="mt-2 text-[27px] font-extrabold tracking-[-0.04em] text-ink sm:text-[32px]">{cat.name}</h1>
        <p className="mt-2 max-w-[640px] text-[14px] leading-[1.75] text-ink-soft">{cat.description}</p>
        <p className="mt-3 text-[11.5px] text-ink-mute">글 {posts.length}편 · {cat.kicker}</p>
      </header>

      <div className="mt-7 grid gap-9 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
        <div>
          {lead && (
            <Link href={`/posts/${lead.slug}`} className="group block border-b border-line pb-7">
              <article>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-mute">
                  <span className="rounded-md px-2 py-1 font-bold" style={{ backgroundColor: cat.tint, color: cat.color }}>
                    최신
                  </span>
                  <span>{lead.readingMinutes}분 읽기</span>
                  <span aria-hidden="true" className="text-line">·</span>
                  <span>{lead.charCount.toLocaleString("ko-KR")}자</span>
                </div>
                <h2 className="mt-2.5 text-[23px] font-extrabold leading-[1.3] tracking-[-0.035em] text-ink group-hover:text-brand sm:text-[27px]">
                  {tight(lead.title)}
                </h2>
                <p className="mt-2 line-clamp-2 text-[14px] leading-[1.75] text-ink-soft">{lead.description}</p>
              </article>
            </Link>
          )}

          <div className="mt-7 grid gap-x-6 gap-y-9 sm:grid-cols-2">
            {rest.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>

          {posts.length === 0 && (
            <p className="rounded-xl border border-dashed border-line p-8 text-center text-[13px] text-ink-mute">
              아직 이 카테고리에 글이 없습니다.
            </p>
          )}
        </div>

        <aside className="lg:pt-1">
          <div className="space-y-6">
            <PopularBox limit={5} compact />
            <section className="rounded-2xl border border-line p-4">
              <p className="kicker text-ink-mute">다른 카테고리</p>
              <ul className="mt-3 space-y-1.5">
                {categories
                  .filter((c) => c.slug !== cat.slug)
                  .map((c) => (
                    <li key={c.slug}>
                      <Link href={`/category/${c.slug}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12.5px] font-semibold text-ink-soft hover:bg-surface hover:text-brand">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c.color }} />
                        {c.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          </div>
        </aside>
      </div>
    </div>
  );
}
