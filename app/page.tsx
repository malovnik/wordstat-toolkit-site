import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { CodeBlock } from "@/components/CodeBlock";
import {
  Tag,
  ButtonLink,
  IconFrequency,
  IconDynamics,
  IconRegions,
  IconPhantom,
  IconSpark,
  IconOperators,
  IconHealth,
} from "@/components/ui";
import { SECTIONS, LINKS, INSTALL } from "./content";

const paras = (body: string) => body.split(/\n{2,}/).map((s) => s.trim()).filter(Boolean);

const CAP_ICONS = [
  IconFrequency,
  IconDynamics,
  IconRegions,
  IconPhantom,
  IconSpark,
  IconOperators,
  IconHealth,
];

const ZONES = [
  "SEO-семантика",
  "Контент и YouTube",
  "Реклама в Директе и РСЯ",
  "Карточки e-commerce",
  "Сезонность и тренды",
];

function SectionHead({ tag, heading }: { tag?: string; heading: string }) {
  return (
    <Reveal>
      {tag ? <Tag className="block">{tag}</Tag> : null}
      <h2 className="mt-4 max-w-3xl font-serif text-3xl leading-tight text-shiroi sm:text-4xl lg:text-5xl">
        {heading}
      </h2>
    </Reveal>
  );
}

export default function Home() {
  const s = SECTIONS;
  return (
    <>
      <Header />
      <main>
        {/* ───────── HERO ───────── */}
        <section id="hero" className="relative overflow-hidden pixel-grid">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 top-1/2 hidden -translate-y-1/2 select-none font-serif text-[420px] leading-none text-kinzoku/[0.05] lg:block"
          >
            侍
          </div>
          <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 md:py-24 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-28">
            <div>
              <Reveal>
                <Tag>{s.hero.tag}</Tag>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mt-5 font-serif text-4xl leading-[1.1] text-kinzoku sm:text-5xl lg:text-6xl">
                  {s.hero.heading}
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <div className="mt-6 max-w-xl space-y-4 font-sans text-base leading-relaxed text-shiroi sm:text-lg">
                  {paras(s.hero.body).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                  <ButtonLink href={LINKS.github} external>
                    {s.hero.cta?.primary}
                  </ButtonLink>
                  <ButtonLink href="#install" variant="secondary">
                    {s.hero.cta?.secondary}
                  </ButtonLink>
                </div>
              </Reveal>
            </div>

            {/* Терминал-мокап */}
            <Reveal delay={200} className="lg:justify-self-end">
              <div className="w-full border border-hai bg-sumi">
                <div className="flex items-center gap-2 border-b border-hai px-4 py-3">
                  <span className="h-2.5 w-2.5 bg-hai" />
                  <span className="h-2.5 w-2.5 bg-hai" />
                  <span className="h-2.5 w-2.5 bg-do" />
                  <span className="ml-2 font-mono text-[11px] text-kasumi">claude — wordstat</span>
                </div>
                <div className="space-y-3 px-5 py-5 font-mono text-[12.5px] leading-relaxed">
                  <p className="text-kasumi">
                    <span className="text-kinzoku">›</span> собери спрос по теме «семантическое ядро»
                  </p>
                  <p className="text-shiroi">
                    <span className="text-do">getTop</span> → totalCount{" "}
                    <span className="text-kogane">5179</span>
                  </p>
                  <p className="text-shiroi">
                    <span className="text-do">measure_three_frequencies</span>
                  </p>
                  <p className="pl-3 text-kasumi">broad 5179 · quoted 1052 · exact 681</p>
                  <p className="pl-3 text-shiroi">
                    вердикт: <span className="text-kinzoku">живой</span>
                  </p>
                  <p className="text-kasumi">
                    <span className="text-kinzoku">›</span> <span className="text-kinzoku">▋</span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────── ЧТО ЭТО ───────── */}
        <section id="what-is-it" className="bg-sumi">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <SectionHead tag={s["what-is-it"].tag} heading={s["what-is-it"].heading} />
            <Reveal>
              <div className="mt-6 max-w-3xl space-y-4 font-sans text-base leading-relaxed text-shiroi sm:text-lg">
                {paras(s["what-is-it"].body).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 items-stretch gap-4 sm:gap-6 md:grid-cols-3">
              {s["what-is-it"].items?.map((it, i) => (
                <Reveal key={i} delay={i * 80} className="relative">
                  <div className="h-full border border-hai bg-kuro p-7">
                    <span className="font-mono text-[12px] text-do">0{i + 1}</span>
                    <h3 className="mt-3 font-serif text-xl text-shiroi">{it.title}</h3>
                    <p className="mt-2 font-sans text-[15px] leading-relaxed text-kasumi">{it.text}</p>
                  </div>
                  {i < 2 ? (
                    <span aria-hidden className="absolute -right-4 top-1/2 hidden -translate-y-1/2 font-mono text-2xl text-do md:block">
                      →
                    </span>
                  ) : null}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── ВОЗМОЖНОСТИ ───────── */}
        <section id="capabilities" className="pixel-grid">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <SectionHead tag={s.capabilities.tag} heading={s.capabilities.heading} />
            <Reveal>
              <p className="mt-6 max-w-3xl font-sans text-base leading-relaxed text-kasumi sm:text-lg">
                {s.capabilities.body}
              </p>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
              {s.capabilities.items?.map((it, i) => {
                const Icon = CAP_ICONS[i] ?? IconHealth;
                return (
                  <Reveal key={i} delay={(i % 3) * 80}>
                    <article className="group h-full border border-hai bg-sumi p-7 transition-colors duration-300 hover:border-kinzoku">
                      <Icon className="text-kinzoku" />
                      <h3 className="mt-4 font-serif text-lg text-shiroi">{it.title}</h3>
                      <p className="mt-2 font-sans text-[14px] leading-relaxed text-kasumi">{it.text}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
            <Reveal>
              <div className="mt-10 flex flex-wrap gap-3">
                {ZONES.map((z) => (
                  <span
                    key={z}
                    className="border border-hai px-4 py-2 font-mono text-[12px] text-kasumi transition-colors duration-200 hover:border-do hover:text-shiroi"
                  >
                    {z}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────── МЕТОД ───────── */}
        <section id="method" className="relative overflow-hidden bg-sumi">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-16 bottom-0 select-none font-serif text-[360px] leading-none text-shiroi/[0.03]"
          >
            道
          </div>
          <div className="relative mx-auto max-w-[1200px] px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <SectionHead tag={s.method.tag} heading={s.method.heading} />
            <Reveal>
              <div className="mt-6 max-w-3xl space-y-4 font-sans text-base leading-relaxed text-shiroi sm:text-lg">
                {paras(s.method.body).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-hai bg-hai md:grid-cols-3">
              {s.method.items?.map((it, i) => (
                <Reveal key={i} delay={i * 100} className="bg-sumi">
                  <div className="h-full p-7">
                    <span className="font-serif text-5xl text-kinzoku/30">{i + 1}</span>
                    <h3 className="mt-3 font-serif text-lg text-shiroi">{it.title}</h3>
                    <p className="mt-2 font-sans text-[14px] leading-relaxed text-kasumi">{it.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── УСТАНОВКА ───────── */}
        <section id="install" className="bg-kuro">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <SectionHead tag={s.install.tag} heading={s.install.heading} />
            <Reveal>
              <p className="mt-6 max-w-3xl font-sans text-base leading-relaxed text-shiroi sm:text-lg">
                {s.install.body}
              </p>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <Reveal>
                <CodeBlock label="Claude Code" code={INSTALL.claudeCode} />
              </Reveal>
              <Reveal delay={80}>
                <CodeBlock label="Claude Desktop · claude_desktop_config.json" code={INSTALL.claudeDesktop} />
              </Reveal>
              <Reveal delay={160}>
                <CodeBlock label="ChatGPT Codex · ~/.codex/config.toml" code={INSTALL.codex} />
              </Reveal>
            </div>
            <Reveal>
              <div className="mt-9">
                <ButtonLink href={LINKS.readme} variant="secondary" external>
                  {s.install.cta?.primary}
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────── СЦЕНАРИИ ───────── */}
        <section id="scenarios" className="bg-sumi">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <SectionHead tag={s.scenarios.tag} heading={s.scenarios.heading} />
            <Reveal>
              <p className="mt-6 max-w-3xl font-sans text-base leading-relaxed text-kasumi sm:text-lg">
                {s.scenarios.body}
              </p>
            </Reveal>
            <div className="mt-10 flex flex-col border border-hai">
              {s.scenarios.items?.map((it, i) => (
                <Reveal key={i} delay={(i % 2) * 80}>
                  <div
                    className={`grid grid-cols-1 gap-3 p-6 sm:p-7 md:grid-cols-[1fr_auto_1.2fr] md:items-center md:gap-6 ${
                      i > 0 ? "border-t border-hai" : ""
                    }`}
                  >
                    <p className="font-sans text-[15px] text-shiroi">
                      <span className="mr-2 font-mono text-do">›</span>
                      {it.title}
                    </p>
                    <span aria-hidden className="hidden font-mono text-kinzoku md:block">
                      →
                    </span>
                    <p className="font-sans text-[14px] leading-relaxed text-kasumi">{it.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── АВТОР ───────── */}
        <section id="about-author" className="relative overflow-hidden pixel-grid">
          <div
            aria-hidden
            className="pointer-events-none absolute right-6 top-10 select-none font-serif text-[280px] leading-none text-kinzoku/[0.04]"
          >
            心
          </div>
          <div className="relative mx-auto max-w-[1200px] px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <SectionHead tag={s["about-author"].tag} heading={s["about-author"].heading} />
            <Reveal>
              <div className="mt-6 max-w-2xl space-y-4 font-sans text-base leading-relaxed text-shiroi sm:text-lg">
                {paras(s["about-author"].body).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <ButtonLink href={LINKS.telegram} external>
                  {s["about-author"].cta?.primary}
                </ButtonLink>
                <ButtonLink href={LINKS.club} variant="secondary" external>
                  {s["about-author"].cta?.secondary}
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────── ФИНАЛЬНЫЙ CTA ───────── */}
        <section id="final-cta" className="relative overflow-hidden border-t border-hai bg-sumi">
          <div className="mx-auto max-w-[1200px] px-4 py-20 text-center sm:px-6 md:py-24 lg:px-8 lg:py-28">
            <Reveal>
              <Tag>{s["final-cta"].tag}</Tag>
              <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-kinzoku sm:text-5xl lg:text-6xl">
                {s["final-cta"].heading}
              </h2>
              <p className="mx-auto mt-6 max-w-xl font-sans text-base leading-relaxed text-shiroi sm:text-lg">
                {s["final-cta"].body}
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-9 flex justify-center">
                <ButtonLink href={LINKS.github} external>
                  {s["final-cta"].cta?.primary}
                </ButtonLink>
              </div>
              <p className="mt-6 font-mono text-[13px] text-kasumi">
                {s["final-cta"].cta?.secondary}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {s["final-cta"].items?.map((it) => (
                  <span key={it.title} className="border border-hai px-4 py-2 font-mono text-[12px] text-kasumi">
                    {it.title}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
