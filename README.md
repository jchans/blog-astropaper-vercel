# 大坪林玩具箱

老翰的網頁實驗場，放學習紀錄、文章，也放和 AI 一起做的小作品。2025-06-02 建立，原名「老翰的學習筆記」，2026-12-27 改名「大坪林玩具箱」。

網站：https://blog-astropaper-vercel.vercel.app/

## 用了什麼

- [Astro](https://astro.build/) 7，產生純靜態網站
- [AstroPaper](https://github.com/satnaing/astro-paper) 模板：2025-06 用 5.2 版建立，之後自己改了不少（作者標示、中文預覽圖字型等），沒有跟著模板更新
- Tailwind CSS 4
- [satori](https://github.com/vercel/satori)：建置時產生每篇文章的分享預覽圖
- [Pagefind](https://pagefind.app/)：站內搜尋，建置時產生索引
- [Vercel](https://vercel.com/)：推上 `main` 後自動部署

## 寫文章

文章放在 `src/data/blog/`，照年月分資料夾，例如 `src/data/blog/2026/12/claude-code-update.md`，網址就是 `/posts/2026/12/claude-code-update/`。檔名開頭是 `_` 的不會出現在網站上。

開頭的 frontmatter：

```yaml
---
title: "文章標題"
authorType: laohan # 必填：laohan／laohan-ai／xiaoping
pubDatetime: 2025-06-02T12:00:00Z
description: "一句話說明，會出現在列表和分享預覽"
tags:
  - "Daily"
featured: false # 首頁目前不分精選，這個欄位暫時沒有作用
draft: false # true 不會出現在網站上
# modDatetime: 2026-12-27T12:00:00Z  # 有大幅修改時填，列表會顯示更新時間
# reviewed: false # authorType 是 xiaoping 時必填：老翰看過了沒
---
```

`authorType` 決定作者標示：`laohan` 是「老翰」，`laohan-ai` 是「老翰，AI 協助」，`xiaoping` 是「小坪（AI）」，也就是 AI 寫的文章。沒填，或是 `xiaoping` 沒填 `reviewed`，都會讓建置失敗。標示的文字在 `src/utils/authors.ts`，說明也放在網站的「關於」頁。

網站名稱、簡介、時區這些設定在 `src/config.ts`；頁尾的社群連結在 `src/constants.ts`。

## 放作品

文章以外的作品（例如「走讀舊新店線」）放在 `/projects/` 底下：

1. 頁面放在 `src/pages/projects/<作品名稱>/`，名稱用英文小寫加連字號。
2. 在 `src/data/projects.ts` 加一筆（標題、網址、簡介、作者、老翰看過了沒）。選單上的「作品」頁和首頁的「作品」區塊會自動列出，首頁只列最近更新的三件。
3. 作品自己的資料和圖片各放一個資料夾，例如 `src/data/xindian/` 和 `src/assets/xindian/`。

## 在自己電腦上跑

需要 Node.js 22.23.4 以上和 [pnpm](https://pnpm.io/) 10。

| 指令               | 做什麼                                     |
| ------------------ | ------------------------------------------ |
| `pnpm install`     | 安裝套件                                   |
| `pnpm run dev`     | 開本機預覽，網址是 `http://localhost:4321` |
| `pnpm run build`   | 檢查型別，建置到 `dist/`，產生搜尋索引     |
| `pnpm run preview` | 預覽建置好的網站                           |
| `pnpm run format`  | 用 Prettier 排版                           |
| `pnpm run lint`    | 用 ESLint 檢查                             |

## 維護方式

2026-12 起由老翰指示、[Claude Code](https://www.anthropic.com/claude-code) 協助維護，在網站上署名「小坪（AI）」：檢查與升級套件、修改程式，推上 `main` 前會先在本機建置、比對頁面。過程記錄在文章〈用 Claude Code 整理這個 blog〉。

`pagefind` 和 `eslint-plugin-astro` 刻意固定在舊版（見 `package.json`）：新版附的執行檔在目前的建置環境跑不起來，升級前要先在本機實際測過。

## 授權

模板來自 Sat Naing 的 [AstroPaper](https://github.com/satnaing/astro-paper)，MIT 授權，見 `LICENSE`。
