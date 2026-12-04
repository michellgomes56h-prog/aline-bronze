"use client";

import * as React from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { mensagens } from "@/content/site";
import { abrirWhatsApp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/** Aparece depois que a hero sai da tela e some quando o rodapé aparece. */
export function WhatsAppFloat() {
  const [heroVisivel, setHeroVisivel] = React.useState(true);
  const [rodapeVisivel, setRodapeVisivel] = React.useState(false);

  React.useEffect(() => {
    const hero = document.getElementById("inicio");
    const rodape = document.getElementById("rodape");
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.target === hero) setHeroVisivel(e.isIntersecting);
        if (e.target === rodape) setRodapeVisivel(e.isIntersecting);
      }
    });
    if (hero) io.observe(hero);
    if (rodape) io.observe(rodape);
    return () => io.disconnect();
  }, []);

  const mostrar = !heroVisivel && !rodapeVisivel;

  return (
    <button
      type="button"
      onClick={() => abrirWhatsApp(mensagens.agendar)}
      aria-label="Agendar pelo WhatsApp"
      tabIndex={mostrar ? 0 : -1}
      aria-hidden={!mostrar}
      className={cn(
        "fixed right-4 z-40 flex size-[52px] items-center justify-center rounded-full bg-chocolate text-dourado-claro ring-1 ring-dourado ring-offset-2 ring-offset-creme/0 shadow-[0_14px_30px_-10px_rgba(59,36,24,0.55)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:right-6",
        "bottom-[calc(1rem+env(safe-area-inset-bottom))] md:bottom-6",
        mostrar ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <WhatsAppIcon className="size-6" />
    </button>
  );
}
