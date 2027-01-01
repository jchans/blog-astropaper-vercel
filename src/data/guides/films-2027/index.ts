import type { Guide } from "../types";

export const TITLE = "2027 觀影指南";

export const films2027: Guide = {
  slug: "films-2027",
  title: TITLE,
  tagline: "台灣院線的 2027 年：每個月上映什麼、影展和頒獎什麼時候",
  accent: { light: "#be123c", dark: "#fda4af" },
  checkedAt: "2027-01-01",
  pages: [
    { slug: "", title: TITLE, summary: "這個月上映什麼、接下來的影展" },
    {
      slug: "list",
      title: "全年片單",
      summary: "依上映日排，可以篩選、標想看",
    },
    {
      slug: "festivals",
      title: "影展與頒獎季",
      summary: "國內外影展和頒獎的日期",
    },
  ],
  notice: {
    zh: "這是非官方的整理，跟各片商、戲院和影展都沒有關係。片名和預告屬於各權利人。海報和劇照的版權屬於片商，這裡沒有放，只附官方預告的連結。上映日期常會變動，實際場次以各戲院公布的為準。",
  },
};
