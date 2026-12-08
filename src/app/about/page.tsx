import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "소개",
  description: "데일리살림은 공식 자료를 직접 확인해 숫자와 조건을 정리하는 생활금융 매거진입니다.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <LegalPage
      title="소개"
      description="지원금·세금·재테크를 숫자로 확인하는 생활금융 매거진, 데일리살림입니다."
      updated="2026년 12월 8일"
    >
      <h2>무엇을 하는 곳인가요</h2>
      <p>
        {site.name}은 매달 달라지는 제도와 생활 속 돈의 문제를 표·체크리스트·계산 예시로 정리합니다.
        근로장려금처럼 신청 기한이 정해진 지원금, 연말정산처럼 12월에 결정되는 공제, 전기요금·통신비처럼
        구조를 알면 줄일 수 있는 고정지출을 다룹니다.
      </p>
      <p>
        기사는 휴대폰으로 읽는 상황을 기준으로 설계했습니다. 스크롤만으로 결론까지 읽히도록 3줄
        요약을 먼저 두고, 본문은 목차·표·체크리스트로 나눠 필요한 부분만 골라 읽을 수 있게 했습니다.
      </p>

      <h2>편집 원칙</h2>
      <ol>
        <li>
          <strong>공식 자료를 먼저 봅니다.</strong> 법령(국가법령정보센터), 국세청·금융위원회·행정안전부
          등 담당 기관의 공고·보도자료, 금융기관 상품설명서를 확인하고 숫자를 대조합니다.
        </li>
        <li>
          <strong>확인한 날짜를 남깁니다.</strong> 글 하단에 참고 자료와 기준 날짜를 적습니다. 제도가
          바뀌면 본문과 갱신일을 함께 고칩니다.
        </li>
        <li>
          <strong>확정과 예정을 구분합니다.</strong> 국회 통과 전 정부안, 시행령에 맡겨진 내용은
          “확정 아님”으로 표시합니다. 검색 결과에서 본 숫자를 확정처럼 쓰지 않습니다.
        </li>
        <li>
          <strong>단정하지 않습니다.</strong> 유리한 상품·선택을 정해 주기보다, 본인 조건에서 확인할
          항목과 계산식을 제공합니다.
        </li>
      </ol>

      <h2>수익 구조</h2>
      <p>
        이 사이트의 운영 비용은 <strong>구글 애드센스 광고</strong> 수익으로 충당합니다. 광고는 본문
        상단·중간·하단에 지면으로 표시하며, 기사 내용이나 평가에 영향을 주지 않습니다. 광고 클릭을
        유도하는 배치나 오클릭을 유도하는 요소는 두지 않습니다. 제휴 마케팅(커미션)으로 특정 상품을
        추천하는 글을 쓰는 경우에는 본문에 그 사실을 먼저 밝힙니다.
      </p>

      <h2>오류 정정</h2>
      <p>
        숫자·기한이 틀렸거나 달라진 부분을 발견하면 <Link href="/contact">문의 페이지</Link>로 알려 주세요.
        확인 후 본문을 고치고 갱신일을 표시합니다. 법령·고시 변경으로 내용이 달라진 경우에도 같은
        방식으로 반영합니다.
      </p>

      <h2>운영</h2>
      <p>
        {site.editor.name}({site.editor.role})가 기획·리서치·편집을 맡고 있습니다. 문의는{" "}
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>로 받습니다.
      </p>
      <p className="text-[13px] text-ink-mute">
        본 사이트는 정보 제공 목적의 매거진이며, 세무·법률·투자 자문이나 대리 신청을 하지 않습니다.
      </p>
    </LegalPage>
  );
}
