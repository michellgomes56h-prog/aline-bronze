"use client";

import Image from "next/image";
import { GoldCarousel } from "@/components/ui/gold-carousel";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading, Script } from "@/components/ui/section-heading";
import { InstagramIcon } from "@/components/ui/icons";
import { cosmeticos, empresa, espaco, espacoDestaque, trabalhos, type Trabalho } from "@/content/site";

function TrabalhoCard({ nome, descricao, imagem }: Trabalho) {
  return (
    <article className="flex w-full max-w-[320px] flex-col items-center bg-marmore text-center">
      <div className="relative w-full border-b border-dourado/40">
        {imagem ? (
          <Image
            src={imagem.src}
            alt={imagem.alt}
            width={imagem.largura}
            height={imagem.altura}
            sizes="(min-width: 768px) 320px, 82vw"
            className="h-auto w-full"
          />
        ) : (
          <div className="flex aspect-[4/5] w-full items-center justify-center bg-champanhe">
            <span className="text-[13px] uppercase tracking-[0.2em] text-chocolate-suave">Foto em breve</span>
          </div>
        )}
      </div>
      <div className="px-7 pb-8 pt-6">
        <h3 className="font-serif text-[1.375rem] font-medium leading-tight text-chocolate">{nome}</h3>
        <span aria-hidden className="filete-metalico mx-auto mt-3 block h-px w-8" />
        {descricao ? (
          <p className="mt-3 text-[15px] leading-[1.6] text-chocolate-suave">{descricao}</p>
        ) : null}
      </div>
    </article>
  );
}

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
        <div className="relative mx-auto mb-12 aspect-[3/4] w-full max-w-sm overflow-hidden border border-dourado/40 md:mb-14">
          <Image
            src="/imagens/cosmeticos-capa.jpg"
            alt="Aline Bronze com os produtos Body Splash, Óleo Corporal e Perfume Capilar da linha Aline Bronze Cosméticos"
            fill
            sizes="(min-width: 768px) 384px, 82vw"
            className="object-cover object-[center_30%]"
          />
        </div>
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
        <div className="mt-10 flex flex-wrap justify-center gap-6">
          {trabalhos.map((t) => (
            <TrabalhoCard key={t.nome} {...t} />
          ))}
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
