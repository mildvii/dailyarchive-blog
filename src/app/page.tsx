import Link from "next/link";
import { categories, site } from "@/config/site";
import { getAllPosts, getFeatured, getPostsByCategory } from "@/lib/posts";
import { FeatureCard, PostCard, PostRow } from "@/components/PostCard";
import { DeadlineStrip } from "@/components/DeadlineStrip";
import { PopularBox, CategoryBox, EditorNote } from "@/components/Sidebar";
import { AdSlot } from "@/components/AdSlot";

export default function HomePage() {
  const featured = getFeatured();
  const posts = getAllPosts();
  const latest = posts.filter((p) => p.slug !== featured.slug).slice(0, 6);
  const feed = latest.slice(0, 4);
  const feedRest = latest.slice(4);

  return (
    <div className="shell pb-12 pt-5 sm:pt-7">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-10">
        <div className="min-w-0">
          <FeatureCard post={featured} />

          <div className="mt-6 lg:hidden">
            <DeadlineStrip />
          </div>

          <section aria-labelledby="latest-heading" className="mt-10">
            <div className="flex items-end justify-between border-b border-ink/10 pb-3">
              <div>
                <h2 id="latest-heading" className="text-[19px] font-extrabold tracking-[-0.03em] text-ink">
                  최신 글
                </h2>
                <p className="mt-1 text-[11.5px] text-ink-mute">새로 정리한 생활금융 정보 {latest.length}편</p>
              </div>
              <span className="text-[11px] text-ink-mute">전체 {posts.length}편</span>
            </div>

            <div className="mt-5 grid gap-x-6 gap-y-8 sm:grid-cols-2">
              {feed.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
              <div className="sm:col-span-2">
                <AdSlot slot={site.ads.slots.homeFeed} name="홈 피드" format="horizontal" minHeight={120} />
              </div>
              {feedRest.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </section>

          <section aria-labelledby="by-category" className="mt-12">
            <div className="flex items-end justify-between border-b border-ink/10 pb-3">
              <h2 id="by-category" className="text-[19px] font-extrabold tracking-[-0.03em] text-ink">
                카테고리별로 보기
              </h2>
              <Link href="/tags" className="text-[11.5px] font-semibold text-ink-mute hover:text-brand">
                태그로 찾기 →
              </Link>
            </div>

            <div className="mt-2 grid gap-x-8 sm:grid-cols-2">
              {categories.map((cat) => {
                const items = getPostsByCategory(cat.slug).slice(0, 2);
                if (items.length === 0) return null;
                return (
                  <div key={cat.slug} className="border-b border-line py-5 last:border-0 sm:[&:nth-last-child(-n+2)]:border-0">
                    <div className="flex items-center justify-between">
                      <Link href={`/category/${cat.slug}`} className="flex items-center gap-2 text-[14.5px] font-extrabold text-ink hover:text-brand">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                        {cat.name}
                      </Link>
                      <span className="text-[10.5px] text-ink-mute">{cat.kicker}</span>
                    </div>
                    <div className="mt-1">
                      {items.map((post) => (
                        <PostRow key={post.slug} post={post} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mt-10 rounded-2xl border border-line bg-surface px-5 py-6 sm:px-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[14.5px] font-extrabold text-ink">매달 바뀌는 제도, 놓치지 않으려면</p>
                <p className="mt-1 text-[12.5px] leading-[1.7] text-ink-soft">
                  신청 기한과 금액이 바뀌는 시점에 맞춰 필요한 글만 골라 정리합니다. RSS로 받아보세요.
                </p>
              </div>
              <Link href="/rss.xml" className="btn-solid shrink-0">
                RSS 구독하기
              </Link>
            </div>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-[88px] space-y-6">
            <DeadlineStrip />
            <PopularBox />
            <CategoryBox />
            <EditorNote />
          </div>
        </aside>
      </div>
    </div>
  );
}
