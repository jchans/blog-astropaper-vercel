import satori from "satori";
import { SITE } from "@/config";
import loadGoogleFonts from "../loadGoogleFont";

// 全站共用的預覽圖（1200×630）：上方橘色色條、米色底、大標題。
// opts: {
//   kicker: 左上的小標（例如「文章」「作品」），
//   title, subtitle?, meta?（例如作者和日期），
//   list?: 下方一排標籤（例如作品名稱），
//   stations?: [{ slug, name }] 下方的路線圖，current: 要標出的站
// }
const ACCENT = "#c2410c";
const INK = "#2b2420";
const PAPER = "#faf6ef";

const el = (type, style, children) => ({
  type,
  props: { style, ...(children !== undefined ? { children } : {}) },
});

const titleSize = title => {
  const n = [...title].length;
  if (n <= 8) return 104;
  if (n <= 14) return 84;
  if (n <= 22) return 68;
  return 56;
};

function routeLine(stations, current) {
  const n = stations.length;
  const lineLeft = 90;
  const lineWidth = 1020;
  const step = lineWidth / (n - 1);
  const stops = stations.map((s, i) => {
    const on = s.slug === current;
    const size = on ? 40 : 26;
    return el(
      "div",
      {
        position: "absolute",
        left: lineLeft + i * step - 70,
        top: on ? 0 : 7,
        width: 140,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      },
      [
        el("div", {
          width: size,
          height: size,
          borderRadius: size,
          background: on ? ACCENT : PAPER,
          border: `6px solid ${ACCENT}`,
        }),
        el(
          "div",
          {
            marginTop: on ? 10 : 17,
            fontSize: on ? 34 : 28,
            fontWeight: on ? 700 : 400,
            color: on ? ACCENT : INK,
          },
          s.name
        ),
      ]
    );
  });
  return el(
    "div",
    {
      position: "relative",
      display: "flex",
      height: 110,
      marginTop: "auto",
      marginBottom: 30,
    },
    [
      el("div", {
        position: "absolute",
        left: lineLeft,
        top: 17,
        width: lineWidth,
        height: 6,
        background: ACCENT,
        opacity: 0.6,
      }),
      ...stops,
    ]
  );
}

function chips(list) {
  return el(
    "div",
    {
      display: "flex",
      flexWrap: "wrap",
      gap: 16,
      padding: "0 90px",
      marginTop: "auto",
      marginBottom: 56,
    },
    list.map(t =>
      el(
        "div",
        {
          fontSize: 30,
          padding: "8px 24px",
          borderRadius: 999,
          border: `3px solid ${ACCENT}`,
          color: ACCENT,
        },
        t
      )
    )
  );
}

export default async opts => {
  const { kicker, title, subtitle, meta, list, stations, current } = opts;
  const text = [
    kicker,
    title,
    subtitle ?? "",
    meta ?? "",
    SITE.title,
    ...(list ?? []),
    ...(stations ?? []).map(s => s.name),
    // 英文字型一定要有字可以抓，否則 Google Fonts 回 400
    "AI0123456789",
  ].join("");

  const bottom = stations?.length
    ? [routeLine(stations, current)]
    : list?.length
      ? [chips(list)]
      : [];

  return satori(
    el(
      "div",
      {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: PAPER,
        color: INK,
        // 中英文都用 Noto Sans TC，英文才不會變成等寬字型
        fontFamily: "Noto Sans TC",
      },
      [
        el("div", { width: "100%", height: 16, background: ACCENT }),
        el(
          "div",
          {
            display: "flex",
            flexDirection: "column",
            padding: "48px 90px 0 90px",
          },
          [
            el(
              "div",
              {
                display: "flex",
                justifyContent: "space-between",
                fontSize: 30,
                fontWeight: 700,
              },
              [
                el("span", { color: ACCENT }, kicker),
                el(
                  "span",
                  { opacity: 0.7 },
                  title === SITE.title ? "" : SITE.title
                ),
              ]
            ),
            el(
              "div",
              {
                fontSize: titleSize(title),
                fontWeight: 700,
                marginTop: 8,
                lineHeight: 1.2,
              },
              title
            ),
            ...(subtitle
              ? [
                  el(
                    "div",
                    { fontSize: 40, marginTop: 16, lineHeight: 1.4 },
                    subtitle
                  ),
                ]
              : []),
            ...(meta
              ? [el("div", { fontSize: 26, marginTop: 20, opacity: 0.7 }, meta)]
              : []),
          ]
        ),
        ...bottom,
      ]
    ),
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: await loadGoogleFonts(text),
    }
  );
};
