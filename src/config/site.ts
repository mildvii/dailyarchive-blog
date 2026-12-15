/**
 * 데일리살림 — 사이트 설정
 * ------------------------------------------------------------------
 * 도메인·연락처·애드센스 ID·색인 정책은 이 파일 한 곳만 고치면 됩니다.
 * (public/ads.txt 의 게시자 ID도 함께 맞춰 주세요.)
 */

export const site = {
  name: "데일리살림",
  nameEn: "DAILY SALIM",
  brand: "데일리살림",
  tagline: "지원금·세금·재테크를 숫자로 확인하는 생활금융 매거진",
  description:
    "지원금·정책, 세금·연말정산, 금융·재테크, 생활·절약. 매달 달라지는 제도와 숫자를 표와 체크리스트로 정리해, 오늘 바로 쓸 수 있는 판단 기준을 전합니다.",
  /** 운영 도메인 */
  url: "https://info.dailyarchive.co.kr",
  /** GA4 측정 ID — 데일리아카이브 공통 속성 */
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-5TZCW4WPWS",
  locale: "ko_KR",
  lang: "ko",
  contactEmail: "meta_note@naver.com",
  editor: {
    name: "데일리살림 편집부",
    role: "생활금융 리서치·편집",
    bio: "정부·공공기관의 공고와 법령, 금융기관 상품설명서를 직접 확인해 숫자와 조건을 대조합니다. 확인한 날짜를 글마다 남깁니다.",
  },
  /**
   * 애드센스 게시자 ID (public/ads.txt 의 pub-… 값과 같은 값이어야 합니다)
   * 기존 dailyarchive.co.kr / dailypulse.co.kr 과 같은 계정을 씁니다.
   */
  adsensePublisherId: "ca-pub-3760468716769489",
  ads: {
    /**
     * 애드센스 '광고 단위'를 만든 뒤 ID를 넣으면 해당 지면에 광고가 나갑니다.
     * 비워 두면 광고 단위를 그리지 않고, 계정의 자동 광고만 동작합니다.
     */
    slots: {
      articleTop: "4643825038",
      articleMiddle: "5805310579",
      articleMiddlePool: ["5805310579", "7877647982", "4643825038"],
      articleBeforeCta: "5805310579",
      articleBottom: "2827793442",
      articleAfterFaq: "7877647982",
      articleRelatedTop: "4643825038",
      homeFeed: "5805310579",
      sidebar: "5805310579",
      sidebarBottom: "7877647982",
    },
    /** 지면 라벨 문구 */
    label: "광고",
  },
  /**
   * 구글 색인 정책
   * info.dailyarchive.co.kr 은 noindex 로 격리해 메인 도메인
   * (dailyarchive.co.kr)의 색인·평가에 영향을 주지 않도록 운영합니다.
   * 네이버 블로그에서 유입되는 랜딩 페이지 역할이 목적이므로 기본값은 false 입니다.
   * (검색 노출이 필요해지면 true 로 바꾸면 전체 페이지 메타가 index 로 바뀝니다.)
   */
  indexing: {
    allowGoogleIndex: false,
  },
  social: {
    rss: "/rss.xml",
  },
  /** 푸터 저작권 시작 연도 */
  since: 2026,
  /** 면책 문구 (글 하단 공통) */
  disclaimer:
    "이 글은 공개된 정부·공공기관 자료와 금융기관 안내를 바탕으로 작성한 정보입니다. 제도와 금액은 국회 의결·시행령·고시에 따라 달라질 수 있으므로, 실제 신청·납부 전에는 담당 기관의 최신 공고를 확인하세요. 본 사이트는 세무·법률·투자 자문을 제공하지 않습니다.",
} as const;

export type CategorySlug = "subsidy" | "tax" | "money" | "life";

export type Category = {
  slug: CategorySlug;
  name: string;
  nameEn: string;
  /** 한 줄 소개 */
  description: string;
  /** 카드에 쓰는 짧은 후킹 문구 */
  kicker: string;
  /** 목록·태그 강조색 (hex) */
  color: string;
  /** 배경 틴트 */
  tint: string;
};

export const categories: Category[] = [
  {
    slug: "subsidy",
    name: "지원금·정책",
    nameEn: "SUBSIDY",
    description:
      "근로장려금, 청년 적금, 연금·수당까지. 신청 시점과 소득·재산 기준을 숫자로 정리해 받을 돈을 놓치지 않게 합니다.",
    kicker: "받을 수 있는 돈, 조건부터",
    color: "#0B5A4A",
    tint: "#E8F3EF",
  },
  {
    slug: "tax",
    name: "세금·연말정산",
    nameEn: "TAX",
    description:
      "연말정산 공제, 월세 세액공제, 자동차세·재산세까지. 12월과 1월에 결정되는 세금을 표와 계산 예시로 풀어냅니다.",
    kicker: "12월에 결정되는 세금",
    color: "#9A4A0B",
    tint: "#FBEFE2",
  },
  {
    slug: "money",
    name: "금융·재테크",
    nameEn: "MONEY",
    description:
      "ISA, 청약통장, 예·적금 금리 비교. 상품 이름보다 조건과 한도를 먼저 확인하는 기준을 전합니다.",
    kicker: "상품보다 조건이 먼저",
    color: "#1D4ED8",
    tint: "#E9EEFC",
  },
  {
    slug: "life",
    name: "생활·절약",
    nameEn: "LIFE",
    description:
      "전기요금 누진제, 통신비, 고정지출 점검. 매달 새어 나가는 돈을 구조부터 이해하고 줄이는 방법을 다룹니다.",
    kicker: "고정지출을 구조로 줄이기",
    color: "#6D28D9",
    tint: "#F1EAFE",
  },
];

export const categoryBySlug = Object.fromEntries(
  categories.map((c) => [c.slug, c]),
) as Record<CategorySlug, Category>;

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

/** 상단 내비게이션 */
export const navLinks = [
  ...categories.map((c) => ({ href: `/category/${c.slug}`, label: c.name })),
  { href: "/about", label: "소개" },
];

/** 홈 '이번 달 체크' 모듈 — 매달 손볼 수 있게 데이터로 분리 */
export const monthlyChecklist = {
  month: "2026년 12월",
  headline: "이번 달, 놓치면 돈이 새는 날들",
  items: [
    {
      date: "12.31",
      title: "연말정산 공제 재료 마감",
      detail: "카드·의료비·월세·기부금은 12월 31일까지 쓴 금액이 반영됩니다.",
      href: "/posts/year-end-tax-2026-checklist",
    },
    {
      date: "12.31",
      title: "자동차세 2기분 납부",
      detail: "미납 시 가산금 3%가 붙습니다. 연납은 1월에 다시 신청합니다.",
      href: "/posts/car-tax-prepay-2027",
    },
    {
      date: "12.31",
      title: "결혼세액공제 혼인신고 마감",
      detail: "2024~2026년 혼인신고분까지 1인당 50만 원, 올해가 마지막입니다.",
      href: "/posts/year-end-tax-2026-checklist",
    },
    {
      date: "1.16~",
      title: "2027년 자동차세 연납",
      detail: "1월에 내면 연세액의 약 4.58%가 줄어듭니다.",
      href: "/posts/car-tax-prepay-2027",
    },
  ],
} as const;
