"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// Um único IntersectionObserver para todas as entradas da página.
let observer: IntersectionObserver | null = null;
function observar(el: Element) {
  if (!observer) {
    observer = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.visivel = "true";
            observer!.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
  }
  observer.observe(el);
  return () => observer?.unobserve(el);
}

/** Entrada elegante: fade + leve subida, uma única vez, ao aparecer na tela (CSS em globals.css). */
export function Reveal({
  children,
  delay = 0,
  y = 14,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "p" | "span";
}) {
  const ref = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    (window as unknown as { __hidratou?: boolean }).__hidratou = true;
    return ref.current ? observar(ref.current) : undefined;
  }, []);
  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={cn("reveal", className)}
      style={{ ["--reveal-delay" as string]: `${delay}s`, ["--reveal-y" as string]: `${y}px` }}
    >
      {children}
    </Tag>
  );
}
