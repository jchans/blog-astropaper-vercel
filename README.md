# 大坪林玩具箱

老翰的網頁實驗場，放學習紀錄、文章，也放和 AI 一起做的小作品。2025-06-02 建立，原名「老翰的學習筆記」，2026-12-27 改名「大坪林玩具箱」。

網站：https://blog-astropaper-vercel.vercel.app/

## 用了什麼

- [Astro](https://astro.build/) 5，產生純靜態網站
- [AstroPaper](https://github.com/satnaing/astro-paper) 5.2 模板
- Tailwind CSS 4
- [Pagefind](https://pagefind.app/)：站內搜尋，建置時產生索引
- [Vercel](https://vercel.com/)：推上 `main` 後自動部署

## 寫文章

文章放在 `src/data/blog/`，照年月分資料夾，例如 `src/data/blog/2025/06/rec-01-001.md`。檔名開頭是 `_` 的不會出現在網站上。

開頭的 frontmatter：

```yaml
---
title: "文章標題"
authorType: laohan  # 必填：laohan／laohan-ai／xiaoping
pubDatetime: 2025-06-02T12:00:00Z
description: "一句話說明，會出現在列表和分享預覽"
tags:
  - "Daily"
featured: false   # true 會放在首頁的精選
draft: false      # true 不會出現在網站上
# reviewed: false # authorType 是 xiaoping 時必填：老翰看過了沒
---
```

`authorType` 決定作者標示：`laohan` 是「老翰」，`laohan-ai` 是「老翰，AI 協助」，`xiaoping` 是「小坪（AI）」，也就是 AI 寫的文章。沒填會讓建置失敗。說明也放在網站的「關於」頁。

網站名稱、時區這些設定在 `src/config.ts`。

## 在自己電腦上跑

需要 Node.js 和 [pnpm](https://pnpm.io/)。

| 指令 | 做什麼 |
|---|---|
| `pnpm install` | 安裝套件 |
| `pnpm run dev` | 開本機預覽，網址是 `http://localhost:4321` |
| `pnpm run build` | 檢查型別，建置到 `dist/`，產生搜尋索引 |
| `pnpm run preview` | 預覽建置好的網站 |
| `pnpm run format` | 用 Prettier 排版 |
| `pnpm run lint` | 用 ESLint 檢查 |

## 維護方式

2026-12 起用 [Claude Code](https://www.anthropic.com/claude-code) 協助維護：檢查與升級套件、修改程式，推上 `main` 前會先在本機建置確認。過程記錄在文章〈用 Claude Code 整理這個 blog〉。

## 授權

模板來自 Sat Naing 的 [AstroPaper](https://github.com/satnaing/astro-paper)，MIT 授權，見 `LICENSE`。
