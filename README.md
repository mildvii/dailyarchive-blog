# 데일리살림 (info.dailyarchive.co.kr)

지원금·세금·재테크·생활절약을 숫자로 정리하는 **생활금융 매거진**입니다.
기존 `blog.dailyarchive.co.kr`의 클라우드웨이즈 워드프레스 서버를 정리하고 새 서브도메인(`info.dailyarchive.co.kr`)으로 이전하기 위해
Next.js(App Router) + Tailwind CSS 로 만들었고, 모든 페이지를 빌드 시점에 정적 생성해
Vercel에서 서버 비용 없이(무료 플랜 범위) 운영할 수 있습니다.

- 프레임워크: Next.js 15 (App Router, TypeScript, Tailwind CSS 3)
- 콘텐츠: `content/posts/*.md` (마크다운 + frontmatter)
- 광고: Google AdSense (`ca-pub-3760468716769489`)
- 검색 색인: 기본 `noindex, follow` (메인 도메인 보호, 설정 한 줄로 전환)

## 빠르게 실행

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # 정적 페이지 생성 (28개)
npm run start      # 프로덕션 서버
npm run check:content   # 글 분량·렌더 결함 검수
```

## 폴더 구조

```
content/posts/            글(마크다운) — 파일명이 URL slug
public/ads.txt            애드센스 게시자 확인 파일
public/og-image.png       공유 썸네일(1200×630)
scripts/check-content.mjs 글 검수 스크립트
src/app/                  페이지(홈·글·카테고리·검색·태그·약관·RSS·사이트맵)
src/components/           헤더·카드·요약카드·목차·FAQ·광고 슬롯 등
src/config/site.ts        도메인·브랜드·애드센스·색인 정책 설정 (한 곳)
src/lib/posts.ts          글 읽기·분류·관련 글
src/lib/markdown.ts       마크다운 렌더러 (물결표/별표 결함 방지)
```

## 글 추가하기

`content/posts/새-글-slug.md` 파일을 만들고 아래 frontmatter를 채웁니다.

```yaml
---
title: "제목"
description: "검색·공유에 쓰이는 1~2문장 요약"
date: "2026-12-08"
updated: "2026-12-08"        # 선택
category: "subsidy"          # subsidy | tax | money | life
tags: ["근로장려금", "2027년 세법"]
featured: false              # 홈 대표 글(한 편만 true)
popular: false               # 인기 글 TOP 5 우선 노출
summary:                     # 3줄 요약 (필수)
  - "첫째 줄"
  - "둘째 줄"
  - "셋째 줄"
keyNumbers:                  # 카드 커버·요약 카드에 쓰는 숫자
  - label: "최대지급액"
    value: "360만원"
faq:                         # 아코디언 (2개 이상)
  - q: "질문"
    a: "답변"
sources:                     # 글 하단 '확인한 자료'
  - label: "국세청 안내(2026.4.30)"
    url: "https://..."
---

본문 마크다운...
```

본문 규칙

- 분량: 공백 제외 1,500~2,200자 (`npm run check:content`가 검사)
- 표 1개 이상, 체크리스트(`- [ ] 항목`) 1개 이상
- 본문 중간 광고 지면을 넣고 싶은 위치에 `<!--ad-->` 한 줄
- `~`(물결표)는 그대로 표시됩니다. 범위는 `1,000~1,400만원`처럼 써도 안전합니다.
- `**굵게**`는 문장부호 뒤에서도 정상 렌더됩니다(`**10%**는` 형태 포함).

## 애드센스 설정

1. `public/ads.txt` — 게시자 ID가 들어 있습니다. 계정을 바꾸면 함께 수정하세요.
2. 광고 단위 생성 후 `src/config/site.ts`의 `ads.slots`에 ID를 넣습니다.

```ts
slots: {
  articleTop: "1234567890",
  articleMiddle: "1234567890",
  articleBottom: "1234567890",
  homeFeed: "1234567890",
}
```

- ID가 비어 있으면 해당 지면은 렌더되지 않습니다(빈 광고 박스가 남지 않음).
- 슬롯이 비어 있어도 계정의 **자동 광고**는 스크립트로 동작합니다.
- 지면을 미리 보고 싶으면 `NEXT_PUBLIC_ADS_PREVIEW=1 npm run build`로 빌드합니다.
  (배포 빌드에는 넣지 마세요. 점선 자리 표시자가 보입니다.)

## 검색 색인 정책

`src/config/site.ts`의 `indexing.allowGoogleIndex`가 `false`이면 모든 페이지가
`noindex, follow`로 렌더됩니다. 기존 `blog.dailyarchive.co.kr`을 메인 도메인과
분리해 운영하던 정책을 유지한 것입니다. 검색 노출이 필요해지면 `true`로 바꾸고
다시 배포하면 됩니다. (`robots.txt`는 크롤링을 막지 않습니다 — noindex를 읽히기 위해서입니다.)

## Vercel 배포

1. Vercel 대시보드 → **Add New → Project** → `mildvii/dailyarchive-blog` Import
2. Framework Preset: **Next.js** (그대로 두면 됩니다) → Deploy
3. 배포 후 **Settings → Domains**에서 `info.dailyarchive.co.kr` 추가
4. 도메인 DNS(가비아 등)에서 CNAME `info` → `cname.vercel-dns.com.` (기존 `blog` 레코드는 삭제)
5. 기존 클라우드웨이즈 서버는 DNS 전환이 확인된 뒤 해지

## 참고

- 본문 마크다운 렌더러는 dailypulse에서 발생했던 두 결함(ASCII `~`가 취소선으로
  바뀌는 문제, `%**는`처럼 문장부호 뒤 별표가 그대로 노출되는 문제)을 막기 위해
  취소선 토큰을 끄고 `**…**`를 단순 매칭합니다.
- 브레드크럼 마지막 항목은 실제 글 제목을 출력합니다.
- 모든 글은 빌드 시 HTML로 생성되어 초기 로딩 JS가 약 103~110KB입니다.
