// Who wrote a post. Every post must set `authorType` in its frontmatter.
export const AUTHOR_TYPES = ["laohan", "laohan-ai", "xiaoping"] as const;

export type AuthorType = (typeof AUTHOR_TYPES)[number];

export const AUTHOR_LABELS: Record<AuthorType, string> = {
  laohan: "老翰",
  "laohan-ai": "老翰，AI 協助",
  xiaoping: "小坪（AI）",
};

/** Note shown on posts written by the AI. */
export function aiNote(reviewed: boolean | undefined) {
  return reviewed
    ? "這篇由老翰指示小坪（AI）撰寫，老翰看過內容。"
    : "這篇由老翰指示小坪（AI）撰寫，老翰還沒看過內容。";
}
