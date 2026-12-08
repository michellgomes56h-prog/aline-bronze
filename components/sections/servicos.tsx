"use client";

import * as React from "react";
import Image from "next/image";
import { Moon, Sparkles, Sun, type LucideIcon } from "lucide-react";
import { GoldCarousel } from "@/components/ui/gold-carousel";
import { MarbleTexture } from "@/components/ui/marble";
import { SectionHeading, Script } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { categoriasServicos, mensagens, type Imagem, type Servico } from "@/content/site";
import { linkWhatsApp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { botaoContorno } from "@/lib/estilos";

const iconePorCategoria: Record<string, LucideIcon> = {
  sun: Sun,
  moon: Moon,
  sparkles: Sparkles,
};

/** Valor numérico do primeiro preço ("R$ 120,00 a R$ 160,00" → 120). Sem preço vai para o fim. */
function valorOrdem(s: Servico): number {
  const m = s.preco?.match(/\d[\d.]*,\d{2}|\d+/);
  return m ? parseFloat(m[0].replace(/\./g, "").replace(",", ".")) : Number.POSITIVE_INFINITY;
}

function porValor(a: Servico, b: Servico) {
  const x = valorOrdem(a);
  const y = valorOrdem(b);
  return x === y ? 0 : x < y ? -1 : 1;
}

function CartaoServico({ servico, icone }: { servico: Servico; icone: LucideIcon }) {
  const Icone = icone;
  const comPreco = Boolean(servico.preco);
  return (
    <article className="relative flex h-full min-h-[300px] flex-col items-center bg-marmore px-7 pb-8 pt-9 text-center">
      <MarbleTexture opacity={0.07} />
      {servico.imagem ? (
        <div className="slide-midia relative -mx-7 -mt-9 mb-7 w-[calc(100%+3.5rem)] shrink-0 overflow-hidden border-b border-dourado/40">
          <Image
            src={servico.imagem.src}
            alt={servico.imagem.alt}
            width={servico.imagem.largura}
            height={servico.imagem.altura}
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 82vw"
            className="h-auto w-full"
          />
        </div>
      ) : (
        <span className="slide-midia relative flex size-12 items-center justify-center rounded-full border border-dourado/50">
          <Icone className="size-5 text-dourado-escuro" strokeWidth={1.3} aria-hidden />
        </span>
      )}
      <h3 className="relative mt-5 font-serif text-[1.375rem] font-medium leading-tight text-chocolate">
        {servico.nome}
      </h3>
      <span aria-hidden className="filete-metalico relative mt-3 block h-px w-8" />
      {comPreco && (
        <p className="relative mt-3 text-[15px] font-semibold tracking-[0.02em] text-dourado-texto">
          {servico.preco}
        </p>
      )}
      <p className="slide-texto relative mt-3 max-w-[17rem] flex-1 text-[15px] leading-[1.6] text-chocolate-suave">
        {servico.descricao}
      </p>
      <a
        href={
          comPreco
            ? linkWhatsApp(mensagens.agendarServico(servico.nome))
            : linkWhatsApp(mensagens.consulta(servico.nome))
        }
        target="_blank"
        rel="noopener noreferrer"
        className={cn(botaoContorno, "relative mt-6")}
        aria-label={
          comPreco
            ? `Agendar ${servico.nome} pelo WhatsApp`
            : `Consulte valores de ${servico.nome} pelo WhatsApp`
        }
      >
        {comPreco ? "Agendar" : "Consulte valores"}
      </a>
    </article>
  );
}

function FotoCategoria({ imagem }: { imagem: Imagem }) {
  return (
    <figure className="mx-auto mb-10 w-full max-w-md overflow-hidden rounded-2xl border border-dourado/40 shadow-[0_20px_50px_-20px_rgba(59,36,24,0.25)] md:mb-12">
      <Image
        src={imagem.src}
        alt={imagem.alt}
        width={imagem.largura}
        height={imagem.altura}
        sizes="(min-width: 768px) 448px, 92vw"
        className="h-auto w-full"
      />
    </figure>
  );
}

export function Servicos() {
  const [ativa, setAtiva] = React.useState(0);
  const tabsRef = React.useRef<(HTMLButtonElement | null)[]>([]);
  // Indicador deslizante: posição medida da aba ativa
  const [indicador, setIndicador] = React.useState<{ x: number; w: number } | null>(null);

  React.useLayoutEffect(() => {
    const medir = () => {
      const el = tabsRef.current[ativa];
      if (el) setIndicador({ x: el.offsetLeft, w: el.offsetWidth });
    };
    medir();
    window.addEventListener("resize", medir);
    document.fonts?.ready.then(medir);
    return () => window.removeEventListener("resize", medir);
  }, [ativa]);

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const n = categoriasServicos.length;
    let prox = -1;
    if (e.key === "ArrowRight") prox = (i + 1) % n;
    if (e.key === "ArrowLeft") prox = (i - 1 + n) % n;
    if (e.key === "Home") prox = 0;
    if (e.key === "End") prox = n - 1;
    if (prox >= 0) {
      e.preventDefault();
      setAtiva(prox);
      tabsRef.current[prox]?.focus();
      tabsRef.current[prox]?.scrollIntoView({ block: "nearest", inline: "center" });
    }
  }

  const cat = categoriasServicos[ativa];

  return (
    <section id="servicos" aria-labelledby="titulo-servicos" className="relative bg-champanhe py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading id="titulo-servicos" rotulo="Nossos serviços">
          Escolha o seu <Script>momento</Script>
        </SectionHeading>

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Categorias de serviço"
            className="relative -mx-6 flex max-w-[calc(100%+3rem)] gap-1 overflow-x-auto pl-6 pr-[4.5rem] md:pr-6 [mask-image:linear-gradient(to_right,black_82%,transparent)] md:[mask-image:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:max-w-none md:rounded-full md:border md:border-dourado/40 md:bg-marmore/60 md:p-1"
          >
            {indicador && (
              <span
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 h-11 rounded-full bg-chocolate transition-[transform,width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:top-1"
                style={{ width: indicador.w, transform: `translateX(${indicador.x}px)` }}
              >
                <span className="filete-metalico absolute bottom-1.5 left-1/2 h-px w-6 -translate-x-1/2" />
              </span>
            )}
            {categoriasServicos.map((c, i) => {
              const sel = i === ativa;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabsRef.current[i] = el;
                  }}
                  role="tab"
                  id={`aba-${c.id}`}
                  aria-selected={sel}
                  aria-controls={`painel-${c.id}`}
                  tabIndex={sel ? 0 : -1}
                  onClick={() => setAtiva(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={cn(
                    "relative inline-flex h-11 shrink-0 items-center whitespace-nowrap rounded-full px-5 text-[14px] font-medium tracking-[0.02em] transition-colors duration-300",
                    sel
                      ? cn("border border-transparent text-creme", !indicador && "bg-chocolate")
                      : "border border-dourado/40 text-chocolate hover:bg-marmore/70 md:border-transparent",
                  )}
                >
                  <span className="relative">{c.titulo}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          role="tabpanel"
          id={`painel-${cat.id}`}
          aria-labelledby={`aba-${cat.id}`}
          className="mt-8 md:mt-12"
        >
          <div key={cat.id} className="animate-in fade-in-0 duration-500 motion-reduce:animate-none">
            {cat.imagem && <FotoCategoria imagem={cat.imagem} />}
            <GoldCarousel
              ariaLabel={`Serviços de ${cat.titulo}`}
              desktopPorVez={cat.servicos.length < 3 ? 2 : 3}
              className={cat.servicos.length < 3 ? "mx-auto lg:max-w-3xl" : undefined}
              slides={[...cat.servicos].sort(porValor).map((s) => (
                <CartaoServico key={s.nome} servico={s} icone={iconePorCategoria[cat.icone]} />
              ))}
            />
            {cat.observacao && (
              <p className="mx-auto mt-8 max-w-xl text-center text-[14px] leading-relaxed text-chocolate-suave">
                {cat.observacao}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
