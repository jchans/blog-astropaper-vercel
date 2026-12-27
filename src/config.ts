export const SITE = {
  website: "https://blog-astropaper-vercel.vercel.app/", // replace this with your deployed domain
  author: "老翰",
  profile: "",
  desc: "老翰的網頁實驗場：學習紀錄、文章和小作品",
  title: "大坪林玩具箱",
  ogImage: "", // 空白：用 src/pages/og.png.ts 產生的網站預覽圖
  lightAndDarkMode: true,
  postPerIndex: 1, // 首頁「最新文章」列幾篇
  postPerPage: 4,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: true, // show back button in post detail
  editPost: {
    enabled: true,
    text: "建議修改",
    url: "https://github.com/jchans/blog-astropaper-vercel/edit/main/",
  },
  dynamicOgImage: true,
  lang: "zh-TW", // html lang code. Set this empty and default will be "en"
  timezone: "Asia/Taipei", // Default global timezone (IANA format) https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
} as const;
