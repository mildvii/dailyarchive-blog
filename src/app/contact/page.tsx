import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "문의",
  description: "기사 오류 제보, 제휴·광고 문의, 개인정보 관련 요청을 받습니다.",
  alternates: { canonical: "/contact" },
};

const mailto = (subject: string) =>
  `mailto:${site.contactEmail}?subject=${encodeURIComponent(`[데일리살림] ${subject}`)}`;

export default function ContactPage() {
  return (
    <LegalPage
      title="문의"
      description="기사 오류 제보, 광고·제휴, 개인정보 관련 요청을 이메일로 받습니다."
      updated="2026년 12월 8일"
    >
      <p>
        모든 문의는 <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>로 받습니다. 영업일
        기준 2~3일 안에 회신합니다. 아래 제목을 그대로 쓰면 분류가 빨라집니다.
      </p>

      <div className="not-prose my-6 grid gap-3 sm:grid-cols-2">
        <a
          href={mailto("기사 오류 제보")}
          className="group rounded-2xl border border-line p-4 transition-colors hover:border-brand"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">FIX</p>
          <p className="mt-1.5 text-[14.5px] font-extrabold text-ink group-hover:text-brand">기사 오류 제보</p>
          <p className="mt-1 text-[12px] leading-[1.65] text-ink-soft">
            숫자·기한이 달라졌거나 잘못된 부분을 알려 주세요. 근거 자료가 있으면 함께 보내 주세요.
          </p>
        </a>
        <a
          href={mailto("광고·제휴 문의")}
          className="group rounded-2xl border border-line p-4 transition-colors hover:border-brand"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">ADS</p>
          <p className="mt-1.5 text-[14.5px] font-extrabold text-ink group-hover:text-brand">광고·제휴 문의</p>
          <p className="mt-1 text-[12px] leading-[1.65] text-ink-soft">
            사이트 운영은 애드센스 광고로 충당합니다. 별도 협업 제안은 내용과 조건을 적어 보내 주세요.
          </p>
        </a>
        <a
          href={mailto("개인정보 관련 요청")}
          className="group rounded-2xl border border-line p-4 transition-colors hover:border-brand"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">PRIVACY</p>
          <p className="mt-1.5 text-[14.5px] font-extrabold text-ink group-hover:text-brand">개인정보 관련 요청</p>
          <p className="mt-1 text-[12px] leading-[1.65] text-ink-soft">
            문의 메일의 열람·정정·삭제 요청. 본인 확인 후 처리합니다.
          </p>
        </a>
        <a
          href={mailto("기타 문의")}
          className="group rounded-2xl border border-line p-4 transition-colors hover:border-brand"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">ETC</p>
          <p className="mt-1.5 text-[14.5px] font-extrabold text-ink group-hover:text-brand">그 밖의 문의</p>
          <p className="mt-1 text-[12px] leading-[1.65] text-ink-soft">
            다루었으면 하는 주제, 사이트 이용 관련 의견을 보내 주세요.
          </p>
        </a>
      </div>

      <h2>보내기 전에 확인해 주세요</h2>
      <ul>
        <li>개별 세금·투자 상담은 답변하지 않습니다. 제도 일반에 관한 질문만 다룹니다.</li>
        <li>주민등록번호·계좌번호 등 민감한 정보는 보내지 마세요.</li>
        <li>
          신청·납부 결과에 대한 문의는 담당 기관(국세청 126, 정부24, 위택스, 금융사 고객센터)에 문의하는
          것이 정확합니다.
        </li>
      </ul>
      <p>
        사이트의 개인정보 처리 방식은 <Link href="/privacy">개인정보처리방침</Link>, 콘텐츠 이용 조건은{" "}
        <Link href="/terms">이용약관</Link>에서 확인할 수 있습니다.
      </p>
    </LegalPage>
  );
}
