import type { Metadata } from "next";
import { site } from "@/config/site";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "데일리살림이 처리하는 개인정보 항목과 목적, 광고 쿠키에 관한 안내입니다.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="개인정보처리방침"
      description="이 사이트가 어떤 정보를 처리하고, 광고에서 어떤 쿠키가 쓰이는지 안내합니다."
      updated="2026년 12월 8일"
    >
      <p>
        {site.name}(이하 “사이트”)은 정보 제공 목적의 매거진으로, 회원가입 없이 이용할 수 있습니다.
        사이트는 이용자의 개인정보를 최소한으로 처리하며, 아래와 같이 안내합니다.
      </p>

      <h2>1. 처리하는 정보</h2>
      <ul>
        <li>
          <strong>이용자가 직접 보내는 정보</strong>: 문의 메일을 보낼 때 기재한 이름(또는 닉네임), 회신
          이메일 주소, 문의 내용.
        </li>
        <li>
          <strong>자동으로 수집되는 정보</strong>: 접속 기록(IP 주소, 브라우저·기기 정보, 방문 일시,
          요청한 페이지). 호스팅 사업자(Vercel)와 광고 사업자가 서비스 운영·보안을 위해 처리합니다.
        </li>
        <li>
          사이트는 이름·주민등록번호·계좌번호 같은 민감한 정보를 요구하지 않습니다. 문의 메일에 이런
          정보를 적지 마세요.
        </li>
      </ul>

      <h2>2. 이용 목적</h2>
      <ul>
        <li>문의 응대 및 오류 정정</li>
        <li>사이트 운영·보안, 비정상 접근 차단</li>
        <li>광고 게재 및 성과 측정(아래 4항)</li>
      </ul>

      <h2>3. 보유 기간</h2>
      <p>
        문의 메일은 처리 완료 후 1년간 보관하고 파기합니다. 다만 관계 법령에 따라 보존이 필요한 경우
        해당 기간 동안 보관합니다. 접속 기록은 호스팅 사업자의 보존 정책에 따릅니다.
      </p>

      <h2>4. 광고와 쿠키</h2>
      <p>
        사이트는 구글 애드센스(Google AdSense)를 통해 광고를 게재합니다. 구글과 그 파트너는 이용자의
        이전 방문 기록을 기반으로 광고를 표시하기 위해 쿠키를 사용할 수 있습니다.
      </p>
      <ul>
        <li>
          구글이 광고에 쿠키를 사용하는 방식:{" "}
          <a href="https://policies.google.com/technologies/ads?hl=ko" target="_blank" rel="noopener noreferrer">
            policies.google.com/technologies/ads
          </a>
        </li>
        <li>
          맞춤 광고 설정 변경:{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
            adssettings.google.com
          </a>
        </li>
        <li>
          제3자 광고 사업자의 쿠키 비활성화:{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
            aboutads.info/choices
          </a>{" "}
          또는 브라우저의 쿠키 설정.
        </li>
      </ul>
      <p>
        쿠키를 차단해도 글을 읽는 데는 지장이 없습니다. 다만 광고가 이용자의 관심과 무관하게 표시될 수
        있습니다.
      </p>

      <h2>5. 제3자 제공 및 위탁</h2>
      <p>
        사이트는 이용자의 개인정보를 판매하지 않습니다. 서비스 운영을 위해 호스팅(Vercel Inc.)과
        광고(Google LLC) 사업자의 설비를 이용하며, 이 과정에서 접속 정보가 해당 사업자에 의해 처리될 수
        있습니다.
      </p>

      <h2>6. 이용자의 권리</h2>
      <p>
        이용자는 자신이 보낸 문의 메일의 열람·정정·삭제를 요청할 수 있습니다. 요청은{" "}
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>로 보내 주세요. 본인 확인 후 지체
        없이 처리합니다.
      </p>

      <h2>7. 문의처</h2>
      <p>
        개인정보 관련 문의: {site.editor.name}, <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
      </p>

      <h2>8. 고지</h2>
      <p>
        이 방침이 바뀌면 이 페이지에 변경 내용과 시행일을 표시합니다. 중요한 변경은 사이트 상단에
        7일 이상 안내합니다.
      </p>
    </LegalPage>
  );
}
