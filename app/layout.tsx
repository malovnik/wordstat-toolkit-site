import type { Metadata } from "next";
import { Noto_Serif_JP, Manrope, JetBrains_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";

const notoSerif = Noto_Serif_JP({
  variable: "--font-noto-serif-jp",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "700"],
  display: "swap",
});

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  subsets: ["latin", "cyrillic"],
  weight: "400",
  display: "swap",
});

const SITE_URL = "https://tools.nikexpert.ru/wordstat";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "wordstat-toolkit — анализ поискового спроса через Яндекс Вордстат для ИИ-агента",
  description:
    "Бесплатный инструмент сбора семантики: частотность, динамика, регионы, детектор-фантом. Локальный MCP-сервер для Claude Code, Claude Desktop и ChatGPT Codex.",
  keywords: [
    "вордстат",
    "семантическое ядро",
    "ключевые слова для сайта",
    "подбор ключевых слов",
    "частотность запросов",
    "анализ поисковых запросов",
    "сбор семантики",
    "MCP сервер",
    "wordstat api",
  ],
  authors: [{ name: "Никита Малов" }],
  openGraph: {
    title: "wordstat-toolkit — поисковый спрос Яндекса в руках ИИ-агента",
    description:
      "Частотность, динамика, регионы, детектор-фантом и живой язык рынка. Ставится одной командой в Claude Code, Claude Desktop, ChatGPT Codex.",
    url: SITE_URL,
    siteName: "wordstat-toolkit",
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "wordstat-toolkit — поисковый спрос Яндекса для ИИ-агента",
    description:
      "Бесплатный инструмент сбора семантики и оценки спроса. Локальный MCP-сервер.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ru"
      className={`${notoSerif.variable} ${manrope.variable} ${jetbrains.variable} ${pressStart.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
