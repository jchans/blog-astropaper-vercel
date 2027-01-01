import type { Source } from "../types";

// 月片單文章列的主要來源
export const S = {
  atmovies: {
    label: "開眼電影網：近期上映",
    url: "https://www.atmovies.com.tw/movie/next/w2/",
  },
  lineToday: {
    label: "LINE TODAY：院線新片",
    url: "https://today.line.me/tw/v3/movie/incinemas/newrelease",
  },
  ambassador: {
    label: "國賓影城：即將上映",
    url: "https://www.ambassador.com.tw/home/MovieList?Type=0",
  },
  tvbsShowcase: {
    label: "TVBS：三大影展聯映",
    url: "https://news.tvbs.com.tw/entertainment/movies/4071361",
  },
} satisfies Record<string, Source>;
