import { Marked, type Tokens } from "marked";

export type TocItem = { id: string; text: string; depth: 2 | 3 };

export type RenderedArticle = {
  /** 본문 HTML (광고 지면 자리에서 나뉘지 않은 전체) */
  html: string;
  /** 광고 마커(<!--ad-->)를 기준으로 나눈 HTML 조각들. 마커가 없으면 1개. */
  parts: string[];
  toc: TocItem[];
};

/** 광고 지면 자리에 들어가는 마커 (본문 HTML 안에는 남지 않습니다) */
const AD_MARKER = "<!--ad-->";
const AD_PLACEHOLDER = '<div data-ad-here="1"></div>';

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*|__|`|~~/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * 마크다운 → HTML.
 *
 * dailypulse 에서 실제로 났던 두 가지 렌더 결함을 구조적으로 막습니다.
 *  1) ASCII 물결표 `~` 가 취소선(<del>)으로 삼켜지는 문제
 *     → del 토크나이저를 아예 끕니다. `~` 는 언제나 글자 그대로 나옵니다.
 *  2) `**부부 감액 10%**는` 처럼 닫는 `**` 앞이 `%`·`)` 같은 문장부호이고
 *     바로 뒤에 한글이 붙으면 리터럴 별표가 노출되는 문제
 *     → CommonMark 의 flanking 규칙을 쓰지 않고, 줄 안에서 `**…**` 를
 *       단순·결정적으로 매칭하는 토크나이저로 바꿉니다.
 *
 * 이탤릭(단일 `*`/`_`)은 쓰지 않습니다. 본문에서 `*` 는 글자 그대로 남습니다.
 */
export function renderMarkdown(markdown: string): RenderedArticle {
  const toc: TocItem[] = [];
  let headingIndex = 0;

  const marked = new Marked({ gfm: true, breaks: false });

  marked.use({
    tokenizer: {
      // 취소선 비활성화 — `~` 는 텍스트로 남긴다
      del() {
        return undefined;
      },
      // 강조: `**…**` 만, 한 줄 안에서, 앞뒤 공백 없이
      emStrong(src: string) {
        const strong = /^\*\*(?=\S)([^\n]*?\S)\*\*/.exec(src);
        if (strong) {
          const token = {
            type: "strong" as const,
            raw: strong[0],
            text: strong[1],
            tokens: [] as Tokens.Generic[],
          };
          (this as unknown as { lexer: { inlineTokens: (t: string, out: Tokens.Generic[]) => void } }).lexer.inlineTokens(
            token.text,
            token.tokens,
          );
          return token;
        }
        // 단일 `*`·`_` 강조는 지원하지 않는다 (글자 그대로)
        return undefined;
      },
    },
    walkTokens(token) {
      if (token.type === "heading") {
        const heading = token as Tokens.Heading & { __id?: string };
        heading.__id = `s-${headingIndex++}`;
        if (heading.depth === 2 || heading.depth === 3) {
          toc.push({
            id: heading.__id,
            text: stripInlineMarkdown(heading.text),
            depth: heading.depth,
          });
        }
      }
    },
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Heading) {
        const id = (token as Tokens.Heading & { __id?: string }).__id ?? "s-0";
        const inner = this.parser.parseInline(token.tokens);
        return `<h${token.depth} id="${id}">${inner}</h${token.depth}>\n`;
      },
      strong(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Strong) {
        return `<strong>${this.parser.parseInline(token.tokens)}</strong>`;
      },
      table(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Table) {
        const header = token.header
          .map((cell) => `<th>${this.parser.parseInline(cell.tokens)}</th>`)
          .join("");
        const body = token.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${this.parser.parseInline(cell.tokens)}</td>`).join("")}</tr>`)
          .join("");
        return `<div class="table-wrap"><table><thead><tr>${header}</tr></thead><tbody>${body}</tbody></table></div>\n`;
      },
      link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Link) {
        const text = this.parser.parseInline(token.tokens);
        const external = /^https?:\/\//.test(token.href);
        const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a href="${token.href}"${attrs}>${text}</a>`;
      },
      image(token: Tokens.Image) {
        return `<img src="${token.href}" alt="${token.text}" loading="lazy" decoding="async" />`;
      },
    },
  });

  const source = markdown.replace(/\r\n/g, "\n").trim();
  const segments = source.split(new RegExp(`\\n\\s*${AD_MARKER}\\s*\\n`));
  const parts = segments.map((segment) => marked.parse(segment) as string);
  const html = parts.join(`\n${AD_PLACEHOLDER}\n`);

  return { html, parts, toc };
}
