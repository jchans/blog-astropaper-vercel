export const SITE = {
  website: "https://blog-astropaper-vercel.vercel.app/", // replace this with your deployed domain
  author: "Hans Chiang",
  profile: "",
  desc: "Hans' record of leaning frontend related things",
  title: "老翰的學習筆記",
  ogImage: "astropaper-og.jpg",
  lightAndDarkMode: true,
  postPerIndex: 4,
  postPerPage: 4,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: true, // show back button in post detail
  editPost: {
    enabled: true,
    text: "Suggest Changes",
    url: "https://github.com/jchans/blog-astropaper-vercel/edit/main/",
  },
  dynamicOgImage: true,
  lang: "zh-TW", // html lang code. Set this empty and default will be "en"
  timezone: "Asia/Taipei", // Default global timezone (IANA format) https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
} as const;
