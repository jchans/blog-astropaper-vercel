// 介紹型作品（魔法風雲會、龍與地下城等）共用的型別。
// 每個作品在 src/data/guides/<slug>/ 放自己的資料，頁面在 src/pages/projects/<slug>/。

export type Source = { label: string; url: string };

export type GuidePage = {
  /** 網址的最後一段；總覽頁是空字串 */
  slug: string;
  /** 分頁標題，也用在分頁選單 */
  title: string;
  /** 一句話說明，用在副標和頁面描述 */
  summary: string;
};

export type Guide = {
  slug: string;
  title: string;
  /** 總覽頁的副標 */
  tagline: string;
  /** 作品自己的強調色：淺色、深色模式各一（要在背景上夠清楚） */
  accent: { light: string; dark: string };
  pages: GuidePage[];
  /** 資料查到哪一天 */
  checkedAt: string;
  /** 權利人要求每頁都放的聲明：英文原文照放，旁邊附中文說明 */
  notice?: { text?: string; zh: string };
  /** 上一層的入口（例如神話系列的各分支），顯示在麵包屑 */
  parent?: { title: string; href: string };
  /** 內容用到開放授權資料時的署名（例如 D&D 的 SRD 5.2.1，CC BY 4.0）：英文原文照放 */
  license?: { text: string; zh: string };
};

export const pageHref = (guide: Guide, slug: string) =>
  slug ? `/projects/${guide.slug}/${slug}/` : `/projects/${guide.slug}/`;

/** 自由授權照片或公有領域圖片：作者、授權、原始檔案頁，有修改時註明 */
export type Photo = {
  file: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
  author: string;
  license: string;
  licenseUrl: string;
  page: string;
  /** 作者前面的稱呼，預設「攝影」；畫作寫「作者」 */
  authorLabel?: string;
  /** 有修改（裁切）時寫怎麼改的 */
  changed?: string;
};
