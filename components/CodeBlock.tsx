"use client";

import { useState } from "react";

export function CodeBlock({ code, label }: { code: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="border border-hai bg-kuro">
      <div className="flex items-center justify-between border-b border-hai px-4 py-2.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-do">{label}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={`Скопировать команду: ${label}`}
          className="font-mono text-[11px] uppercase tracking-[0.1em] text-kasumi transition-colors duration-200 hover:text-kinzoku focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kinzoku"
        >
          {copied ? "Скопировано ✓" : "Копировать"}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-4">
        <code className="font-mono text-[12.5px] leading-relaxed text-shiroi whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}
