import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[55vh] max-w-[640px] flex-col items-start justify-center py-16">
      <p className="kicker text-brand">404</p>
      <h1 className="mt-2 text-[26px] font-extrabold tracking-[-0.03em] text-ink sm:text-[30px]">
        찾는 페이지가 없습니다
      </h1>
      <p className="mt-2 text-[14px] leading-[1.8] text-ink-soft">
        주소가 바뀌었거나 글이 내려갔을 수 있습니다. 홈에서 최신 글을 확인해 보세요.
      </p>
      <div className="mt-6 flex gap-2">
        <Link href="/" className="btn-solid">홈으로</Link>
        <Link href="/search" className="btn-ghost">글 검색</Link>
      </div>
    </div>
  );
}
