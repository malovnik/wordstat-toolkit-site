import { NAV, LINKS } from "@/app/content";

export function Footer() {
  return (
    <footer className="border-t border-hai bg-kuro">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span aria-hidden className="grid h-7 w-7 place-items-center border border-kinzoku">
                <span className="h-2 w-2 bg-kinzoku" />
              </span>
              <span className="font-mono text-[15px] text-shiroi">
                wordstat<span className="text-kinzoku">-toolkit</span>
              </span>
            </div>
            <p className="mt-4 font-sans text-[14px] leading-relaxed text-kasumi">
              Анализ поискового спроса через Яндекс Вордстат прямо в твоём AI-ассистенте.
            </p>
            <p className="mt-3 font-mono text-[12px] text-kasumi">Powered by Yandex Cloud Search API v2</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterCol title="// Проект" links={[
              { label: "Репозиторий", href: LINKS.github },
              { label: "README", href: LINKS.readme },
              { label: "Issues", href: `${LINKS.github}/issues` },
            ]} />
            <FooterCol title="// Автор" links={[
              { label: "Telegram @malovkaif", href: LINKS.telegram },
              { label: "Сообщество ИИ Первопроходцев", href: LINKS.club },
            ]} />
            <nav aria-label="Разделы сайта" className="flex flex-col gap-3">
              <span className="font-pixel text-[9px] uppercase tracking-[0.15em] text-do">// Разделы</span>
              {NAV.slice(0, 4).map((n) => (
                <a key={n.anchor} href={`#${n.anchor}`} className="font-sans text-[14px] text-kasumi transition-colors duration-200 hover:text-kinzoku">
                  {n.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-12 border-t border-hai pt-6">
          <p className="font-mono text-[12px] text-kasumi">
            © 2026 Никита Малов · nikexpert · open source (MIT)
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title.replace("// ", "")} className="flex flex-col gap-3">
      <span className="font-pixel text-[9px] uppercase tracking-[0.15em] text-do">{title}</span>
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-[14px] text-kasumi transition-colors duration-200 hover:text-kinzoku"
        >
          {l.label}
        </a>
      ))}
    </nav>
  );
}
