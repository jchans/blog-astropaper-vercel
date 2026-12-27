import satori from "satori";
import { SITE } from "@/config";
import loadGoogleFonts from "../loadGoogleFont";

// 走讀舊新店線的預覽圖：標題、副標，下方是六站的路線示意，所在的站加粗。
// opts: { title, subtitle, kicker, stations: [{ slug, name }], current: slug | null }
const ACCENT = "#c2410c";
const INK = "#2b2420";
const PAPER = "#faf6ef";

const el = (type, style, children) => ({
  type,
  props: { style, ...(children !== undefined ? { children } : {}) },
});

export default async opts => {
  const { title, subtitle, kicker, stations, current } = opts;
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

  const text = [
    title,
    subtitle,
    kicker,
    SITE.title,
    "作者：小坪（AI）",
    ...stations.map(s => s.name),
  ].join("");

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
                el("span", { opacity: 0.7 }, SITE.title),
              ]
            ),
            el(
              "div",
              { fontSize: 96, fontWeight: 700, marginTop: 8, lineHeight: 1.15 },
              title
            ),
            el(
              "div",
              { fontSize: 40, marginTop: 16, lineHeight: 1.35 },
              subtitle
            ),
            el(
              "div",
              { fontSize: 26, marginTop: 20, opacity: 0.7 },
              "作者：小坪（AI）"
            ),
          ]
        ),
        el(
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
        ),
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
