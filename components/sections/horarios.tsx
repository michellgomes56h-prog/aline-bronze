"use client";

import * as React from "react";
import { OwlIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading, Script } from "@/components/ui/section-heading";
import { horarios, ordemSemana } from "@/content/site";
import { agoraEmPortoVelho, horaCurta } from "@/lib/horarios";
import { cn } from "@/lib/utils";

export function SeloCorujao({ escuro }: { escuro?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.12em]",
        escuro
          ? "border-dourado-claro/70 text-dourado-claro"
          : "border-dourado/70 bg-dourado-claro/25 text-dourado-texto",
      )}
    >
      <OwlIcon className="size-3.5" />
      Corujão
    </span>
  );
}

export function Horarios() {
  // "Hoje" só é calculado no cliente (fuso de Porto Velho) para evitar erro de hidratação.
  const [hoje, setHoje] = React.useState<number | null>(null);
  React.useEffect(() => {
    const atualizar = () => setHoje(agoraEmPortoVelho().dia);
    atualizar();
    const t = window.setInterval(atualizar, 60_000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <section id="horarios" aria-labelledby="titulo-horarios" className="bg-creme py-20 md:py-32">
      <div className="mx-auto max-w-lg px-6">
        <SectionHeading id="titulo-horarios" rotulo="Funcionamento">
          Horários de <Script>atendimento</Script>
        </SectionHeading>

        <Reveal delay={0.1}>
          <ul className="mt-10 flex flex-col gap-1">
            {ordemSemana.map((d) => {
              const h = horarios.find((x) => x.dia === d)!;
              const eHoje = hoje === d;
              return (
                <li
                  key={d}
                  aria-current={eHoje ? "date" : undefined}
                  className={cn(
                    "flex min-h-12 items-center gap-3 rounded-full px-4 text-[15px] transition-colors duration-500",
                    eHoje ? "bg-chocolate text-creme" : "text-chocolate",
                  )}
                >
                  <span className={cn("relative font-medium", eHoje && "text-creme")}>
                    {h.nome}
                    {eHoje && (
                      <>
                        <span className="sr-only"> (hoje)</span>
                        <span
                          aria-hidden
                          className="absolute -top-3 left-0 text-[10px] font-semibold uppercase tracking-[0.2em] text-dourado-claro"
                        >
                          Hoje
                        </span>
                      </>
                    )}
                  </span>
                  {h.corujao && <SeloCorujao escuro={eHoje} />}
                  <span
                    aria-hidden
                    className={cn(
                      "min-w-4 flex-1 border-b border-dotted",
                      eHoje ? "border-dourado-claro/60" : "border-dourado",
                    )}
                  />
                  <span className="whitespace-nowrap tabular-nums">
                    {horaCurta(h.abre)} – {horaCurta(h.fecha)}
                  </span>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-10 text-center font-script text-[1.9rem] leading-tight text-dourado-escuro">
            Agende seu horário com antecedência!
          </p>
        </Reveal>
      </div>
    </section>
  );
}
