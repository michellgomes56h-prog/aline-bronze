"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "./carousel";
import { cn } from "@/lib/utils";

type GoldCarouselProps = {
  slides: React.ReactNode[];
  /** Rótulo acessível do carrossel inteiro. */
  ariaLabel: string;
  /** Autoplay de 5s — usar só em galerias de foto. */
  autoplay?: boolean;
  /** Quantos slides por vez no desktop (padrão 3). */
  desktopPorVez?: 1 | 2 | 3;
  className?: string;
};

const dois = (n: number) => String(n).padStart(2, "0");

/**
 * Carrossel com acabamento dourado: peek do próximo slide, slide ativo com filete
 * metálico e brilho único, indicadores que se alongam e contador em Cormorant.
 */
export function GoldCarousel({
  slides,
  ariaLabel,
  autoplay = false,
  desktopPorVez = 3,
  className,
}: GoldCarouselProps) {
  const reduzir = useReducedMotion();
  const [api, setApi] = React.useState<CarouselApi>();
  const [ativo, setAtivo] = React.useState(0);
  const [interagiu, setInteragiu] = React.useState(false);
  // Quando todos os slides cabem na tela (ex.: 3 serviços no desktop) vira uma grade estática.
  const [estatico, setEstatico] = React.useState(false);
  const total = slides.length;

  const plugins = React.useMemo(
    () =>
      autoplay && !reduzir
        ? [
            Autoplay({
              delay: 5000,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
              stopOnFocusIn: true,
            }),
          ]
        : [],
    [autoplay, reduzir],
  );

  React.useEffect(() => {
    if (!api) return;
    const onSelect = () => {
      setAtivo(api.selectedScrollSnap());
      setEstatico(api.scrollSnapList().length <= 1);
    };
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    const onPointer = () => setInteragiu(true);
    api.on("pointerDown", onPointer);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
      api.off("pointerDown", onPointer);
    };
  }, [api]);

  // Pausa o autoplay ao tocar (retoma depois de alguns segundos sem interação).
  React.useEffect(() => {
    if (!api || !interagiu) return;
    const ap = api.plugins()?.autoplay;
    if (!ap) return;
    ap.stop();
    const t = window.setTimeout(() => {
      ap.play();
      setInteragiu(false);
    }, 8000);
    return () => window.clearTimeout(t);
  }, [api, interagiu]);

  const basisDesktop =
    desktopPorVez === 3 ? "lg:basis-1/3" : desktopPorVez === 2 ? "lg:basis-1/2" : "lg:basis-full";

  return (
    <Carousel
      setApi={setApi}
      opts={{ loop: total > 2, align: "center" }}
      plugins={plugins}
      aria-label={ariaLabel}
      className={cn("w-full", className)}
    >
      <CarouselContent className="-ml-3 py-3 md:-ml-5">
        {slides.map((slide, i) => {
          const eAtivo = estatico || i === ativo;
          return (
            <CarouselItem
              key={i}
              aria-label={`${i + 1} de ${total}`}
              aria-current={!estatico && eAtivo ? "true" : undefined}
              data-inativo={eAtivo ? undefined : "true"}
              className={cn("group/slide basis-[82%] pl-3 sm:basis-[60%] md:basis-[45%] md:pl-5", basisDesktop)}
            >
              <div
                className={cn(
                  "relative h-full rounded-2xl p-px transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  // Laterais menores e esmaecidas. O texto fica a 80% e escurece (ver .slide-texto) para manter o
                  // contraste AA; imagens e enfeites ficam em ~60%, como pedido.
                  eAtivo ? "scale-100 opacity-100" : "scale-[0.94] opacity-80",
                )}
              >
                {/* Filete metálico (só no ativo) */}
                <span
                  aria-hidden
                  className={cn(
                    "filete-metalico pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-500",
                    eAtivo ? "opacity-100" : "opacity-0",
                  )}
                />
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-0 rounded-2xl border border-dourado/30 transition-opacity duration-500",
                    eAtivo ? "opacity-0" : "opacity-100",
                  )}
                />
                <div className="relative h-full overflow-hidden rounded-[calc(1rem-1px)]">
                  {slide}
                  {eAtivo && !estatico && !reduzir && (
                    <span
                      key={`brilho-${ativo}`}
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 overflow-hidden"
                    >
                      <span className="shimmer-uma-vez absolute inset-y-0 left-0 w-full bg-gradient-to-r from-transparent via-[rgba(255,243,196,0.55)] to-transparent" />
                    </span>
                  )}
                </div>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>

      {/* Controles */}
      <div className={cn("mt-5 flex items-center justify-center gap-4 md:mt-7 md:gap-6", estatico && "hidden")}>
        <CarouselPrevious className="hidden border border-dourado text-chocolate transition-colors hover:bg-dourado-claro disabled:opacity-40 md:inline-flex" />

        <div className="flex items-center" role="group" aria-label="Escolher slide">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => api?.scrollTo(i)}
              aria-label={`Ir para o slide ${i + 1} de ${total}`}
              aria-current={i === ativo ? "true" : undefined}
              className="group flex h-11 w-7 items-center justify-center sm:w-9"
            >
              <span
                className={cn(
                  "block h-[3px] rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  i === ativo ? "filete-metalico w-7" : "w-2 bg-dourado/45 group-hover:bg-dourado",
                )}
              />
            </button>
          ))}
        </div>

        <CarouselNext className="hidden border border-dourado text-chocolate transition-colors hover:bg-dourado-claro disabled:opacity-40 md:inline-flex" />
      </div>
      <p
        className={cn("mt-1 text-center font-serif text-[15px] tracking-[0.15em] text-dourado-texto", estatico && "hidden")}
        aria-hidden
      >
        {dois(ativo + 1)} <span className="mx-1 text-dourado">/</span> {dois(total)}
      </p>
    </Carousel>
  );
}
