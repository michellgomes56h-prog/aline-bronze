"use client";

import Image from "next/image";
import { GoldCarousel } from "@/components/ui/gold-carousel";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading, Script } from "@/components/ui/section-heading";
import { InstagramIcon } from "@/components/ui/icons";
import { cosmeticos, empresa, espaco, espacoDestaque } from "@/content/site";

function Moldura({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col bg-marmore">
      <div className="slide-midia relative aspect-[4/5] max-h-[55vh] w-full overflow-hidden md:max-h-[520px]">
        {children}
      </div>
    </div>
  );
}

export function Espaco() {
  return (
    <section id="espaco" aria-labelledby="titulo-espaco" className="bg-creme py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading id="titulo-espaco" rotulo="O espaço">
          Um espaço pensado para <Script>você</Script>
        </SectionHeading>
        <Reveal delay={0.1}>
          <p className="mt-5 text-center text-[15px] text-chocolate-suave md:text-base">
            Conforto, privacidade e cada detalhe em dourado.
          </p>
        </Reveal>
        <div className="mt-10 md:mt-14">
          <GoldCarousel
            autoplay
            ariaLabel="Fotos do espaço"
            slides={espaco.filter((f) => f.src).map((f) => (
              <Moldura key={f.src}>
                <Image
                  src={f.src as string}
                  alt={f.alt}
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 82vw"
                  className="object-cover object-[center_35%]"
                />
                {"destaque" in f && f.destaque ? (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-chocolate via-chocolate/85 to-transparent px-5 pb-5 pt-20 text-creme">
                    <p className="font-serif text-[15px] font-semibold tracking-wide text-dourado-claro md:text-base">
                      {espacoDestaque.titulo}
                    </p>
                    {espacoDestaque.linhas.map((linha) => (
                      <p key={linha} className="mt-2 text-[12px] leading-snug md:text-[13px]">
                        {linha}
                      </p>
                    ))}
                  </div>
                ) : null}
              </Moldura>
            ))}
          />
        </div>
      </div>
    </section>
  );
}

export function Cosmeticos() {
  return (
    <section id="cosmeticos" aria-labelledby="titulo-cosmeticos" className="bg-champanhe py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading id="titulo-cosmeticos" rotulo="Aline Bronze Cosméticos">
          Cuidado para levar <Script>para casa</Script>
        </SectionHeading>
        <Reveal delay={0.1}>
          <p className="mt-5 text-center text-[15px] text-chocolate-suave md:text-base">
            Sabonetes, sprays, perfumes e a linha GlowSkin.
          </p>
        </Reveal>
        <div className="mt-10 md:mt-14">
          <GoldCarousel
            autoplay
            ariaLabel="Produtos Aline Bronze Cosméticos"
            slides={cosmeticos.map((f) => (
              <Moldura key={f.src}>
                <Image
                  src={f.src}
                  alt={f.alt}
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 82vw"
                  className="object-contain p-4"
                />
              </Moldura>
            ))}
          />
        </div>
      </div>
    </section>
  );
}

export function Resultados() {
  return (
    <section aria-labelledby="titulo-resultados" className="bg-champanhe py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading id="titulo-resultados" rotulo="Resultados">
          <Script>Resultados</Script> que falam por si
        </SectionHeading>
        <Reveal className="mt-8 flex justify-center">
          <a
            href={empresa.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 px-3 text-[13px] text-chocolate underline md:text-[14px] decoration-dourado underline-offset-[6px] hover:text-chocolate-suave"
          >
            <InstagramIcon className="size-4 text-dourado-escuro" />
            Veja mais no Instagram {empresa.instagramArroba}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
