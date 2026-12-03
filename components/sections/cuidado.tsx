"use client";

import * as React from "react";
import { ChevronDown, Coffee, Flower2, GlassWater, HeartHandshake, Ribbon, Sparkles, Sun } from "lucide-react";
import { MarbleTexture } from "@/components/ui/marble";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading, Script } from "@/components/ui/section-heading";
import { cuidadoIncluso } from "@/content/site";
import { cn } from "@/lib/utils";

const icones = {
  ribbon: Ribbon,
  sun: Sun,
  droplets: Sparkles,
  flower: Flower2,
  coffee: Coffee,
  glass: GlassWater,
} as const;

export function Cuidado() {
  const [aberto, setAberto] = React.useState(false);

  return (
    <section aria-labelledby="titulo-cuidado" className="relative overflow-hidden bg-marmore py-20 md:py-32">
      <MarbleTexture opacity={0.08} />
      <div className="relative mx-auto max-w-3xl px-6">
        <SectionHeading id="titulo-cuidado">
          Bronzeamento não é só montar o biquíni e passar <Script>produto!</Script>
        </SectionHeading>

        <Reveal delay={0.1}>
          <p className="mt-6 text-center text-[15px] leading-relaxed text-chocolate md:text-base">
            Tudo isso faz parte do <span className="font-serif text-[1.15em] italic text-dourado-texto">cuidado</span>{" "}
            que você recebe:
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <ul className="mx-auto mt-8 grid max-w-xl grid-cols-3 gap-2.5 sm:gap-3">
            {cuidadoIncluso.principais.map((item) => {
              const Icone = icones[item.icone as keyof typeof icones];
              return (
                <li
                  key={item.nome}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dourado/60 bg-white/50 px-2 py-4 text-center text-[13px] leading-tight text-chocolate sm:text-[14px]"
                >
                  <Icone aria-hidden className="size-5 shrink-0 text-dourado-escuro" strokeWidth={1.3} />
                  {item.nome}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <div className="mt-8 flex flex-col items-center">
          <button
            type="button"
            aria-expanded={aberto}
            aria-controls="cuidado-tudo"
            onClick={() => setAberto((v) => !v)}
            className="inline-flex min-h-11 items-center gap-2 px-3 text-[14px] font-medium text-chocolate underline decoration-dourado underline-offset-[6px] transition-colors hover:text-chocolate-suave"
          >
            {aberto ? "Ver menos" : "Ver tudo que está incluso"}
            <ChevronDown
              aria-hidden
              className={cn("size-4 text-dourado-escuro transition-transform duration-300", aberto && "rotate-180")}
            />
          </button>

          <div
            id="cuidado-tudo"
            className={cn(
              "grid w-full transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              aberto ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
            )}
            inert={!aberto}
          >
            <div className="overflow-hidden">
              <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-dourado/40 bg-white/55 px-6 py-7 md:px-8">
                <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-chocolate-suave">
                  Também incluso
                </p>
                <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] text-chocolate">
                  {cuidadoIncluso.restante.map((r) => (
                    <li key={r} className="flex items-center gap-2.5">
                      <span aria-hidden className="size-1 shrink-0 rounded-full bg-dourado" />
                      {r}
                    </li>
                  ))}
                </ul>

                <span aria-hidden className="filete-metalico my-6 block h-px w-full opacity-60" />

                <p className="font-serif text-[1.375rem] font-medium text-chocolate">E tem mais:</p>
                <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] text-chocolate-suave">
                  {cuidadoIncluso.bastidores.map((r) => (
                    <li key={r} className="flex items-center gap-2.5">
                      <span aria-hidden className="size-1 shrink-0 rounded-full bg-dourado" />
                      {r}
                    </li>
                  ))}
                  <li className="col-span-2 mt-1 font-serif text-[1.2rem] italic text-chocolate">
                    …{cuidadoIncluso.bastidoresFecho}.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <Reveal delay={0.1} className="mt-14 flex flex-col items-center text-center">
          <HeartHandshake aria-hidden className="size-7 text-dourado-escuro" strokeWidth={1.2} />
          <p className="mt-4 max-w-sm font-serif text-[1.5rem] font-medium leading-snug text-chocolate md:text-[1.75rem]">
            Nosso compromisso vai muito além do <Script>seu bronze!</Script>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
