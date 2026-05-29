import type { ReactNode, SVGProps } from "react";

/* Пиксельный тег-лейбл (Press Start 2P, мелко, uppercase) */
export function Tag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`font-pixel text-[9px] sm:text-[10px] tracking-[0.15em] uppercase text-do ${className}`}
    >
      {children}
    </span>
  );
}

/* Кнопка-ссылка. variant primary — золотая обводка→заливка; secondary — серая */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center font-mono text-[13px] uppercase tracking-[0.1em] px-6 py-3.5 border-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kinzoku";
  const styles =
    variant === "primary"
      ? "border-kinzoku text-kinzoku hover:bg-kinzoku hover:text-kuro"
      : "border-hai text-kasumi hover:border-shiroi hover:text-shiroi";
  return (
    <a
      href={href}
      className={`${base} ${styles}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/* ── Пиксельно-геометрические иконки (stroke 2px, прямые углы, сетка 24) ── */
type IconProps = SVGProps<SVGSVGElement>;
const svgBase = (props: IconProps) => ({
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  shapeRendering: "crispEdges" as const,
  "aria-hidden": true,
  ...props,
});

export function IconFrequency(props: IconProps) {
  return (
    <svg {...svgBase(props)}>
      <rect x="3" y="13" width="4" height="8" />
      <rect x="10" y="8" width="4" height="13" />
      <rect x="17" y="3" width="4" height="18" />
    </svg>
  );
}
export function IconDynamics(props: IconProps) {
  return (
    <svg {...svgBase(props)}>
      <polyline points="3,17 9,11 13,15 21,5" />
      <polyline points="16,5 21,5 21,10" />
    </svg>
  );
}
export function IconRegions(props: IconProps) {
  return (
    <svg {...svgBase(props)}>
      <rect x="4" y="3" width="16" height="14" />
      <line x1="4" y1="9" x2="20" y2="9" />
      <line x1="12" y1="3" x2="12" y2="17" />
      <line x1="10" y1="17" x2="10" y2="21" />
      <line x1="14" y1="17" x2="14" y2="21" />
      <line x1="7" y1="21" x2="17" y2="21" />
    </svg>
  );
}
export function IconPhantom(props: IconProps) {
  return (
    <svg {...svgBase(props)}>
      <rect x="4" y="4" width="16" height="16" />
      <rect x="8" y="9" width="2" height="2" fill="currentColor" stroke="none" />
      <rect x="14" y="9" width="2" height="2" fill="currentColor" stroke="none" />
      <polyline points="4,20 7,17 10,20 13,17 16,20 19,17 20,18" />
    </svg>
  );
}
export function IconSpark(props: IconProps) {
  return (
    <svg {...svgBase(props)}>
      <polygon points="12,3 14,10 21,12 14,14 12,21 10,14 3,12 10,10" />
    </svg>
  );
}
export function IconOperators(props: IconProps) {
  return (
    <svg {...svgBase(props)}>
      <polyline points="8,4 4,4 4,20 8,20" />
      <polyline points="16,4 20,4 20,20 16,20" />
      <line x1="11" y1="9" x2="13" y2="9" />
      <line x1="11" y1="13" x2="13" y2="13" />
    </svg>
  );
}
export function IconHealth(props: IconProps) {
  return (
    <svg {...svgBase(props)}>
      <polygon points="12,3 20,6 20,12 12,21 4,12 4,6" />
      <polyline points="8,12 11,15 16,8" />
    </svg>
  );
}
