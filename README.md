# wordstat-toolkit — лендинг

Презентационный сайт инструмента [wordstat-toolkit](https://github.com/malovnik/wordstat-toolkit) — анализ поискового спроса через Яндекс Вордстат прямо в ИИ-ассистенте (Claude Code, Claude Desktop, ChatGPT Codex).

Тёмная самурайско-пиксельная эстетика, мобильная адаптация, статический экспорт.

## Стек

- Next.js 16 (App Router, static export) · React 19 · TypeScript
- Tailwind 4 (CSS-first `@theme`)
- next/font: Noto Serif JP · Manrope · JetBrains Mono · Press Start 2P

## Разработка

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # статический экспорт в ./out
```

## Деплой

`npm run build` собирает статику в `out/` — её можно отдать с любого хостинга (Vercel, Netlify, GitHub Pages, Cloudflare Pages, S3 и т.д.).

## Структура

- `app/` — страница (`page.tsx`), макет, шрифты, токены (`globals.css`), контент (`content.ts`).
- `components/` — Header, Footer, Reveal (scroll-анимация), CodeBlock, UI-примитивы и пиксельные иконки.

Лицензия: MIT.
