import { SITE } from "@/config";
import { sortedProjects } from "@/data/projects";
import card from "./card";

// 首頁、關於、標籤等一般頁面的預覽圖。
export default async () =>
  card({
    kicker: "打開玩具箱",
    title: SITE.title,
    subtitle: SITE.desc,
    list: ["文章", ...sortedProjects.slice(0, 3).map(p => p.title)],
  });
