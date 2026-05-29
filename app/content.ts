// Контент лендинга. Сгенерировано из дека агентства (.internal/content-deck.json).
// Тексты выверены по §5: без частиц «не»/«ни», без противопоставлений, без «честно».

export type Item = { title: string; text: string };
export type CTA = { primary?: string; secondary?: string };
export type Section = { id: string; tag?: string; heading: string; body: string; items?: Item[]; cta?: CTA };

export const LINKS = {
  github: "https://github.com/malovnik/wordstat-toolkit",
  readme: "https://github.com/malovnik/wordstat-toolkit#readme",
  telegram: "https://t.me/malovkaif",
  club: "https://tochkaclub.nikexpert.ru/",
};

export const NAV = [
  { label: "Возможности", anchor: "capabilities" },
  { label: "Метод", anchor: "method" },
  { label: "Установка", anchor: "install" },
  { label: "Сценарии", anchor: "scenarios" },
  { label: "GitHub", anchor: "final-cta" },
];

export const SEO = { title: "wordstat-toolkit — анализ спроса Яндекс Вордстат в Claude", description: "Бесплатный MCP-сервер: частотность, динамика, регионы и сбор живого языка рынка из Яндекс Вордстат. 14 тулов, установка одной командой uvx." };

export const SECTIONS: Record<string, Section> = {
  "hero": {
    id: "hero",
    tag: "// СПРОС",
    heading: "Реальный спрос рынка — прямо в Claude и ChatGPT",
    body: "Проси ассистента человеческим языком — он сам идёт в Яндекс Вордстат и приносит частотность, динамику, регионы и живые формулировки рынка.\n\nЛокальный MCP-сервер плюс плагин для Claude Code. 14 тулов. Установка одной командой uvx.",
    items: [
      { title: "Бесплатно", text: "Все 14 тулов спроса без подписки." },
      { title: "Open Source", text: "Форкай MCP-сервер под свой стек." },
      { title: "Yandex Cloud Search API v2", text: "Официальный доступ к данным Вордстата." },
    ],
    cta: { primary: "Забрать инструмент на GitHub", secondary: "Установить за минуту ↓" },
  },
  "what-is-it": {
    id: "what-is-it",
    tag: "// ФОРМАТ",
    heading: "Это инструмент внутри твоего AI-ассистента",
    body: "wordstat-toolkit живёт прямо в Claude Code, Claude Desktop и ChatGPT Codex. Ты формулируешь задачу словами — ассистент сам дёргает нужные тулы и возвращает данные о спросе.\n\nТри узла, одна команда: AI-ассистент → локальный MCP-сервер wordstat-toolkit → Яндекс Вордстат через Yandex Cloud Search API v2. Сервер крутится у тебя на машине, данные приходят чистыми. Спрос разворачивается прямо в разговоре: спросил словами — получил частотность, динамику и регионы в ответе.",
    items: [
      { title: "Твой AI-ассистент", text: "Claude Code, Claude Desktop или ChatGPT Codex — там, где ты уже работаешь." },
      { title: "Локальный MCP-сервер", text: "wordstat-toolkit запускается на твоей машине и держит 14 тулов наготове." },
      { title: "Яндекс Вордстат", text: "Прямой канал через Yandex Cloud Search API v2 — официальные цифры спроса." },
    ],
  },
  "capabilities": {
    id: "capabilities",
    tag: "// ВОЗМОЖНОСТИ",
    heading: "14 тулов под весь поисковый спрос",
    body: "Полный конвейер от первого seed до готового ядра. Каждый тул берёт свой участок работы, и вместе они закрывают разведку спроса целиком.",
    items: [
      { title: "getTop — частотность", text: "Топ запросов по теме с реальными числами показов." },
      { title: "getDynamics — динамика и сезонность", text: "Видишь, в какие месяцы спрос растёт, и планируешь запуск на рост." },
      { title: "getRegionsDistribution — регионы", text: "География спроса: где тема горячая, где набирает обороты." },
      { title: "measure_three_frequencies — детектор-фантом", text: "Broad, quoted и exact частотность плюс вердикт. Отделяет живые head-термины от фраз с раздутым broad." },
      { title: "collect_search_suggestions — живой язык", text: "Сбор реальных формулировок из autosuggest Яндекса и YouTube — словами рынка." },
      { title: "Билдер операторных фраз", text: "Собирает фразы с операторами Вордстата под точный замер спроса." },
      { title: "env-health", text: "Проверяет доступ и окружение одной командой — старт всегда чистый." },
    ],
  },
  "method": {
    id: "method",
    tag: "// МЕТОД",
    heading: "Метод реального языка рынка",
    body: "Рынок ищет симптомом. Эксперт называет решением. Между этими языками лежит разрыв, и метод соединяет их по порядку.\n\nСперва добываем язык рынка, потом проверяем его спросом, в конце оставляем живые head-термины. Так в ядро попадает только то, что люди действительно набирают в поиске.\n\nКиллер-фича — детектор фраз-фантомов. Фраза с broad 112 879 и exact 58 784 — живой спрос. Раздутый broad при тощем exact выдаёт фантом. Три частотности расставляют всё по местам.",
    items: [
      { title: "1. Добываем живой язык", text: "collect_search_suggestions вытягивает формулировки из autosuggest Яндекса и YouTube — как ищут люди." },
      { title: "2. Верифицируем спросом", text: "measure_three_frequencies замеряет broad, quoted и exact для каждой фразы." },
      { title: "3. Отсеиваем фантомы", text: "Детектор выносит вердикт и оставляет head-термины с настоящим спросом." },
    ],
  },
  "install": {
    id: "install",
    tag: "// УСТАНОВКА",
    heading: "Одна команда — и ты в деле",
    body: "Нужен Python с uvx и доступ к Yandex Cloud Search API. Выбери своего ассистента, скопируй команду, добавь пару строк конфига. Подробности по env — в README.",
    items: [
      { title: "Claude Code", text: "uvx wordstat-toolkit — добавь сервер в конфиг MCP, укажи ключи Yandex Cloud в env, запускай." },
      { title: "Claude Desktop", text: "Пропиши wordstat-toolkit через uvx в claude_desktop_config.json, задай env с доступом к Search API." },
      { title: "ChatGPT Codex", text: "Подключи MCP-сервер командой uvx, передай переменные окружения Yandex Cloud — готово." },
    ],
    cta: { primary: "Открыть README на GitHub" },
  },
  "scenarios": {
    id: "scenarios",
    tag: "// СЦЕНАРИИ",
    heading: "Скажи задачу — получи данные",
    body: "Пять рабочих диалогов. Слева — реплика ассистенту своими словами, справа — что вернёт инструмент.",
    items: [
      { title: "SEO-ядро", text: "«Собери семантику по теме «натяжные потолки» и отсей фантомы» → живые фразы с подтверждённым exact-спросом, готовые в кластеризацию." },
      { title: "YouTube-темы", text: "«Что реально ищут по нише фитнес дома» → формулировки из autosuggest YouTube и Яндекса с частотностью под сценарии роликов." },
      { title: "Директ и РСЯ", text: "«Дай операторные фразы и кандидатов в минус-слова по теме» → билдер фраз с операторами плюс замер спроса для точных кампаний." },
      { title: "E-commerce карточки", text: "«Подбери живой язык для карточки товара» → реальные слова покупателей с частотностью под заголовки и описания." },
      { title: "Сезонность и тренды", text: "«Покажи динамику спроса на тему за год» → getDynamics с месячными пиками: видно, когда спрос растёт, и легко выбрать момент запуска." },
    ],
  },
  "about-author": {
    id: "about-author",
    tag: "// АВТОР",
    heading: "За инструментом стоит практик",
    body: "Никита Малов — предприниматель с 2007 года, маркетолог с 700+ клиентами, основатель сообщества «ИИ Первопроходцы».\n\nЭтот инструмент вырос из ежедневной работы с реальным спросом, из сотен проектов, где язык рынка решал исход. Метод отработан на сотнях проектов и собран в код — берёшь готовый рабочий конвейер.\n\nРазборы ИИ-инструментов для бизнеса идут в Telegram-канале @malovkaif. Применяют их в Сообществе ИИ Первопроходцев — приходи смотреть, как это работает на живых задачах.",
    cta: { primary: "Telegram-канал @malovkaif", secondary: "Сообщество ИИ Первопроходцев" },
  },
  "final-cta": {
    id: "final-cta",
    tag: "// ДЕЙСТВИЕ",
    heading: "Бери и применяй",
    body: "Инструмент открыт, команда установки — одна. Спрос рынка ждёт твоего первого запроса.",
    items: [
      { title: "Бесплатно", text: "Полный доступ ко всем 14 тулам." },
      { title: "Open Source", text: "Код твой, форкай и развивай." },
    ],
    cta: { primary: "Забрать на GitHub", secondary: "Смотреть разборы инструментов в Telegram @malovkaif" },
  },
  "footer": {
    id: "footer",
    tag: "// WORDSTAT-TOOLKIT",
    heading: "wordstat-toolkit",
    body: "Анализ поискового спроса через Яндекс Вордстат прямо в твоём AI-ассистенте.\n\nGitHub: репозиторий · README · issues — https://github.com/malovnik/wordstat-toolkit\nЛицензия: open source.\nTelegram: @malovkaif (https://t.me/malovkaif) · Сообщество ИИ Первопроходцев: https://tochkaclub.nikexpert.ru/\n\nВозможности · Метод · Установка · Сценарии · GitHub\n\nPowered by Yandex Cloud Search API v2\n© Никита Малов / nikexpert",
  },
};

export const INSTALL = {
  claudeCode: `claude mcp add --scope user --transport stdio wordstat \\
  -e WORDSTAT_API_KEY=<ваш-ключ> \\
  -e WORDSTAT_FOLDER_ID=<ваш-folderId> \\
  -- uvx --from "git+https://github.com/malovnik/wordstat-toolkit#subdirectory=server" wordstat-mcp`,
  claudeDesktop: `{
  "mcpServers": {
    "wordstat": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/malovnik/wordstat-toolkit#subdirectory=server", "wordstat-mcp"],
      "env": {
        "WORDSTAT_API_KEY": "<ваш-ключ>",
        "WORDSTAT_FOLDER_ID": "<ваш-folderId>"
      }
    }
  }
}`,
  codex: `[mcp_servers.wordstat]
command = "uvx"
args = ["--from", "git+https://github.com/malovnik/wordstat-toolkit#subdirectory=server", "wordstat-mcp"]
env = { WORDSTAT_API_KEY = "<ваш-ключ>", WORDSTAT_FOLDER_ID = "<ваш-folderId>" }`,
};

