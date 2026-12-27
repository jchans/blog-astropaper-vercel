import { sortedProjects } from "@/data/projects";
import card from "./card";

// 作品列表頁的預覽圖：列出作品名稱。
export default async () =>
  card({
    kicker: "打開玩具箱",
    title: "作品",
    subtitle: "老翰學 AI 工具時做的小作品",
    list: sortedProjects.slice(0, 6).map(p => p.title),
  });
