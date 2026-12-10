"use client";

import Image from "next/image";
import { BrandShinyButton } from "@/components/ui/brand-button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading, Script } from "@/components/ui/section-heading";
import { mensagens } from "@/content/site";
import { abrirWhatsApp } from "@/lib/whatsapp";

export function Curso() {
  return (
    <section
      id="curso"
      aria-labelledby="titulo-curso"
      className="relative overflow-hidden bg-chocolate py-20 text-creme md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(201,162,75,0.18),transparent)]"
      />
      <span aria-hidden className="filete-metalico absolute inset-x-0 top-0 h-px opacity-70" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1fr_1.1fr] md:gap-16 md:px-10">
        <Reveal className="mx-auto w-[64%] max-w-[300px] md:order-2 md:w-full md:max-w-[380px]">
          <div className="filete-metalico rounded-t-full rounded-b-3xl p-px">
            <div className="relative aspect-[4/5] max-h-[45vh] w-full overflow-hidden rounded-t-full rounded-b-[calc(1.5rem-1px)] bg-champanhe md:max-h-[520px]">
              <Image
                src="/imagens/aline-curso-bronzeamento.jpg"
                alt="Aline, de blusa marrom e calça preta, em frente a uma porta de vidro com plantas, Curso de Bronzeamento"
                fill
                sizes="(min-width: 768px) 380px, 64vw"
                className="object-cover object-[45%_top]"
              />
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <SectionHeading
            id="titulo-curso"
            rotulo="Para profissionais"
            escuro
            alinhamento="left"
            className="items-center text-center md:items-start md:text-left"
          >
            Aprenda com a <Script escuro>referência</Script> em Porto Velho
          </SectionHeading>

          {/* TEXTO SUGERIDO – revisar com a cliente */}
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-[15px] leading-[1.7] text-creme/85 md:text-base">
              Treinamentos com quem vive o bronzeamento todos os dias: técnica, atendimento e o padrão
              Aline Bronze.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-9">
            <BrandShinyButton
              label="Quero fazer o curso"
              // Borda interna dourada para o botão se destacar sobre o fundo chocolate
              insetColor="#9C7A2E"
              onClick={() => abrirWhatsApp(mensagens.curso)}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
