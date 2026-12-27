import { SITE } from "@/config";
import { AUTHOR_LABELS } from "@/utils/authors";
import card from "./card";

// 和網站上一樣寫成「2026 年 12 月 27 日」
const formatDate = d => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: SITE.timezone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(d);
  const get = t => Number(parts.find(p => p.type === t).value);
  return `${get("year")} 年 ${get("month")} 月 ${get("day")} 日`;
};

// 文章的預覽圖：標題、作者標示、日期和標籤。
export default async post => {
  const { title, authorType, pubDatetime, modDatetime, tags } = post.data;
  const date = modDatetime
    ? `更新於 ${formatDate(modDatetime)}`
    : formatDate(pubDatetime);
  return card({
    kicker: "文章",
    title,
    meta: `作者：${AUTHOR_LABELS[authorType]}　${date}`,
    list: (tags ?? []).slice(0, 4).map(t => `#${t}`),
  });
};
