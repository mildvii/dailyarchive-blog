/**
 * 콘텐츠 검수 스크립트
 * - 분량(공백 제외 1,500~2,200자), 필수 필드, FAQ 수
 * - 렌더 결과에 취소선(del 태그)·리터럴 별표가 남지 않는지
 * - 표 1개 이상, 체크리스트 1개 이상, 광고 지면 마커 1개 이상
 *
 * 실제 사이트의 마크다운 렌더러와 같은 규칙(del 비활성, ** 단순 매칭)을 씁니다.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const MIN = 1500;
const MAX = 2200;

const categories = new Set(["subsidy", "tax", "money", "life"]);

function countChars(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, "")
    .replace(/[#>*_`\-|:]/g, "")
    .replace(/\s/g, "").length;
}

function createMarked() {
  const marked = new Marked({ gfm: true, breaks: false });
  marked.use({
    tokenizer: {
      del() {
        return undefined;
      },
      emStrong(src) {
        const strong = /^\*\*(?=\S)([^\n]*?\S)\*\*/.exec(src);
        if (strong) {
          const token = { type: "strong", raw: strong[0], text: strong[1], tokens: [] };
          this.lexer.inlineTokens(token.text, token.tokens);
          return token;
        }
        return undefined;
      },
    },
  });
  return marked;
}

const errors = [];
const warnings = [];
const seenSlugs = new Set();
const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md") && !f.startsWith("_"));

if (files.length < 8) errors.push(`글 수가 ${files.length}편입니다. 최소 8편이 필요합니다.`);

for (const file of files) {
  const slug = file.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);

  if (seenSlugs.has(slug)) errors.push(`${slug}: 중복 slug`);
  seenSlugs.add(slug);

  for (const key of ["title", "description", "date"]) {
    if (!data[key]) errors.push(`${slug}: ${key} 누락`);
  }
  if (!categories.has(String(data.category))) errors.push(`${slug}: 카테고리 "${data.category}" 오류`);
  if (!Array.isArray(data.summary) || data.summary.length !== 3) errors.push(`${slug}: summary는 3줄이어야 합니다.`);
  if (!Array.isArray(data.faq) || data.faq.length < 2) errors.push(`${slug}: faq가 부족합니다.`);
  if (!Array.isArray(data.keyNumbers) || data.keyNumbers.length < 2) errors.push(`${slug}: keyNumbers가 부족합니다.`);

  const chars = countChars(content);
  if (chars < MIN || chars > MAX) {
    errors.push(`${slug}: 분량 ${chars}자 (기준 ${MIN}~${MAX}자)`);
  }

  if (!content.includes("<!--ad-->")) warnings.push(`${slug}: 본문 중간 광고 마커(<!--ad-->) 없음`);
  if (!/^\|.*\|$/m.test(content)) warnings.push(`${slug}: 표 없음`);
  if (!/^- \[[ x]\]/m.test(content)) warnings.push(`${slug}: 체크리스트 없음`);

  const html = createMarked().parse(content);
  if (html.includes("<del")) errors.push(`${slug}: 취소선(<del>) 렌더 — 물결표 처리 확인`);
  if (/\*\*/.test(html.replace(/<[^>]+>/g, ""))) errors.push(`${slug}: 리터럴 ** 노출`);
  if (/~~/.test(html.replace(/<[^>]+>/g, ""))) warnings.push(`${slug}: 리터럴 ~~ 노출`);

  console.log(`✓ ${slug} — ${chars}자, 표 ${(content.match(/^\|.*\|$/gm) || []).length}줄, FAQ ${data.faq?.length ?? 0}`);
}

if (warnings.length) {
  console.warn("\n경고");
  for (const message of warnings) console.warn(`  · ${message}`);
}

if (errors.length) {
  console.error("\n오류");
  for (const message of errors) console.error(`  · ${message}`);
  process.exit(1);
}

console.log(`\n콘텐츠 ${files.length}편 검수 통과`);
