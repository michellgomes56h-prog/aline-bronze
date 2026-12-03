"use client";

import Image from "next/image";
import { GoldCarousel } from "@/components/ui/gold-carousel";
import { PhotoPlaceholder } from "@/components/ui/photo-placeholder";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading, Script } from "@/components/ui/section-heading";
import { InstagramIcon } from "@/components/ui/icons";
import { empresa, espaco } from "@/content/site";

function Slide({ children, legenda }: { children: React.ReactNode; legenda: string }) {
  return (
    <figure className="flex h-full flex-col bg-marmore">
      <div className="slide-midia relative aspect-[4/5] max-h-[55vh] w-full overflow-hidden md:max-h-[520px]">
        {children}
      </div>
      <figcaption className="slide-texto px-4 py-3.5 text-center text-[13px] leading-snug text-chocolate-suave">
        {legenda}
      </figcaption>
    </figure>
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
            slides={espaco.map((f) => (
              <Slide key={f.legenda} legenda={f.legenda}>
                {f.src ? (
                  <Image
                    src={f.src}
                    alt={f.alt}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 82vw"
                    className="object-cover object-[center_35%]"
                  />
                ) : (
                  // TROCAR: foto do espaço (ver content/site.ts)
                  <PhotoPlaceholder />
                )}
              </Slide>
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
        <div className="mt-10 md:mt-14">
          <GoldCarousel
            autoplay
            ariaLabel="Fotos de resultados"
            // TROCAR: fotos de resultados enviadas pela Aline
            slides={Array.from({ length: 6 }, (_, i) => (
              <Slide key={i} legenda="Resultado · em breve">
                <PhotoPlaceholder />
              </Slide>
            ))}
          />
        </div>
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
