"use client";

import { useEffect, useRef, useState } from "react";
import { NAV, LINKS } from "@/app/content";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Закрытие мобильного меню по Escape + возврат фокуса на кнопку-бургер.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-kuro/95 backdrop-blur-sm transition-colors duration-300 ${
        scrolled ? "border-hai" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kinzoku">
          <span aria-hidden className="grid h-7 w-7 place-items-center border border-kinzoku">
            <span className="h-2 w-2 bg-kinzoku" />
          </span>
          <span className="font-mono text-[15px] tracking-tight text-shiroi">
            wordstat<span className="text-kinzoku">-toolkit</span>
          </span>
        </a>

        <nav aria-label="Основная навигация" className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.anchor}
              href={`#${n.anchor}`}
              className="font-mono text-[13px] text-kasumi transition-colors duration-200 hover:text-kinzoku"
            >
              {n.label}
            </a>
          ))}
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-kinzoku px-4 py-2 font-mono text-[12px] uppercase tracking-[0.1em] text-kinzoku transition-colors duration-200 hover:bg-kinzoku hover:text-kuro"
          >
            GitHub
          </a>
        </nav>

        <button
          ref={burgerRef}
          type="button"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kinzoku"
        >
          <span className={`h-[2px] w-5 bg-kinzoku transition-transform duration-200 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`h-[2px] w-5 bg-kinzoku transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`h-[2px] w-5 bg-kinzoku transition-transform duration-200 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <nav aria-label="Основная навигация" className="border-t border-hai bg-kuro md:hidden">
          <div className="mx-auto flex max-w-[1200px] flex-col px-4 py-2 sm:px-6">
            {NAV.map((n) => (
              <a
                key={n.anchor}
                href={`#${n.anchor}`}
                onClick={() => setOpen(false)}
                className="border-b border-hai/60 py-3.5 font-mono text-[14px] text-kasumi transition-colors duration-200 hover:text-kinzoku"
              >
                {n.label}
              </a>
            ))}
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 mb-2 border-2 border-kinzoku px-4 py-3 text-center font-mono text-[13px] uppercase tracking-[0.1em] text-kinzoku"
            >
              GitHub
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
