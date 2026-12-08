/**
 * 제목의 ‘·’ 앞뒤에서 줄이 바뀌지 않게 한다.
 * 한글 제목에서 "38만원·" 으로 줄이 끝나거나 "·아동수당" 으로 줄이 시작하는
 * 어색한 줄바꿈을 막기 위해 폭 없는 연결자(WJ, U+2060)를 넣는다.
 */
export function tight(text: string): string {
  return text.replace(/·/g, "\u2060·\u2060");
}
