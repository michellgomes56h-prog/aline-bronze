"use client";

import * as React from "react";

/**
 * A seção começa desfocada (blur-md, opacidade 0.6) e fica nítida conforme a rolagem.
 * Sem efeito com prefers-reduced-motion.
 */
export function ScrollFocus({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const aplicar = () => {
      raf = 0;
      if (mq.matches) {
        el.style.filter = "";
        el.style.opacity = "";
        return;
      }
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      // 0 quando o topo encosta no fim da tela; 1 quando chega a 45% da altura
      const p = Math.min(1, Math.max(0, (vh - top) / (vh * 0.55)));
      el.style.filter = p >= 1 ? "" : `blur(${(12 * (1 - p)).toFixed(2)}px)`;
      el.style.opacity = p >= 1 ? "" : String(0.6 + 0.4 * p);
    };
    const agendar = () => {
      if (!raf) raf = requestAnimationFrame(aplicar);
    };
    aplicar();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    mq.addEventListener("change", agendar);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
      mq.removeEventListener("change", agendar);
    };
  }, []);

  return (
    <div ref={ref} style={{ willChange: "filter, opacity" }}>
      {children}
    </div>
  );
}
