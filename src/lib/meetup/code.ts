// 4 碼加入密碼的產生和檢查。
export const CODE_DIGITS = 4;
/** 隨機 4 碼數字（可以 0 開頭，當文字存）；給 avoid 時不會跟它一樣。 */
export function newCode(rand: () => number = Math.random, avoid?: string) {
  for (let i = 0; i < 20; i++) {
    const c = String(
      Math.floor(rand() * 10 ** CODE_DIGITS) % 10 ** CODE_DIGITS
    ).padStart(CODE_DIGITS, "0");
    if (c !== avoid) return c;
  }
  return String((Number(avoid ?? 0) + 1) % 10 ** CODE_DIGITS).padStart(
    CODE_DIGITS,
    "0"
  );
}

/** 全形數字換成半形、去掉空白（手機輸入法常打出全形）。 */
export function cleanCode(s: string): string {
  return s
    .replace(/[０-９]/g, ch => String(ch.charCodeAt(0) - 65296))
    .replace(/\s+/g, "");
}

export const isCode = (s: unknown): s is string =>
  typeof s === "string" && new RegExp("^\\d{" + CODE_DIGITS + "}$").test(s);
