# wordstat-toolkit — лендинг

Презентационный сайт инструмента [wordstat-toolkit](https://github.com/malovnik/wordstat-toolkit) — анализ поискового спроса через Яндекс Вордстат прямо в ИИ-ассистенте (Claude Code, Claude Desktop, ChatGPT Codex).

**Чистый статический сайт** — без сборки и зависимостей. Тёмная самурайско-пиксельная эстетика, мобильная адаптация, ~230 КБ на загрузку.

## Состав

```
index.html            — страница
assets/styles.css      — стили (дизайн-система брендбука)
assets/app.js          — бургер-меню, scroll-reveal, копирование команд (ваниль)
assets/fonts/*.woff2    — самохост шрифтов (latin+cyrillic): Noto Serif, Manrope, JetBrains Mono, Press Start 2P
assets/favicon.svg
```

## Запуск локально

Любой статический сервер, например:

```bash
python3 -m http.server 8000
# открыть http://localhost:8000
```

## Деплой

Скопировать файлы на любой хостинг (шаред, CDN, GitHub Pages, S3). Пути относительные — сайт работает и в корне домена, и по подпути (например `tools.nikexpert.ru/wordstat`). Сервера/Node/сборки не требуется.

Лицензия: MIT.
