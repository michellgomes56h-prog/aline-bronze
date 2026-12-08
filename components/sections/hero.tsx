import Image from "next/image";
import { AgendarButton } from "@/components/booking/agendar-button";
import { FundoFotos } from "@/components/ui/fundo-fotos";
import { MarbleTexture } from "@/components/ui/marble";
import { empresa } from "@/content/site";

const fotosEntrada = [
  {
    src: "/imagens/entrada-trofeu-1.png",
    alt: "Aline Bronze segurando o troféu Social Bronze, no Congresso Internacional de Bronzeamento",
  },
  {
    src: "/imagens/entrada-trofeu-2.jpg",
    alt: "Troféu Social Bronze, Congresso Internacional de Bronzeamento, Rio de Janeiro 2026",
  },
];

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="titulo-hero"
      className="relative flex h-[100svh] min-h-[560px] items-center justify-center overflow-hidden bg-creme px-6"
    >
      <FundoFotos fotos={fotosEntrada} />
      <div aria-hidden className="absolute inset-0 bg-creme/75" />
      <MarbleTexture opacity={0.06} />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[44%] h-[70vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(232,204,122,0.38),rgba(243,227,207,0.25)_55%,transparent)]"
      />

      <h1 id="titulo-hero" className="sr-only">
        Aline Bronze – Bronzeamento e Spa em Porto Velho
      </h1>

      <div className="relative flex flex-col items-center text-center">
        <div
          className="hero-logo logo-brilho w-[70vw] max-w-[520px]"
          style={{ ["--logo-mask" as string]: "url(/imagens/logo-mascara.webp)" }}
        >
          <Image
            src="/imagens/logo-aline-bronze.png"
            alt="Aline Bronze · Banhos & Spa Corporais"
            width={1000}
            height={577}
            priority
            sizes="(min-width: 768px) 520px, 70vw"
            className="h-auto w-full drop-shadow-[0_10px_24px_rgba(156,122,46,0.18)]"
          />
        </div>

        <span
          aria-hidden
          className="hero-entra filete-metalico mt-8 block h-px w-[60px]"
          style={{ animationDelay: "500ms" }}
        />
        <p
          className="hero-entra mt-5 text-balance text-[13px] font-medium uppercase leading-relaxed tracking-[0.2em] text-chocolate-suave sm:tracking-[0.25em]"
          style={{ animationDelay: "650ms" }}
        >
          {empresa.slogan}
        </p>

        <div className="hero-entra mt-9" style={{ animationDelay: "800ms" }}>
          <AgendarButton />
        </div>

        <a
          href="#servicos"
          className="hero-entra mt-4 inline-flex min-h-11 items-center gap-1.5 px-3 text-[14px] text-chocolate-suave underline-offset-4 transition-colors hover:text-chocolate hover:underline"
          style={{ animationDelay: "950ms" }}
        >
          Conheça nossos serviços <span aria-hidden>↓</span>
        </a>
      </div>

      <div aria-hidden className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="h-12 w-px overflow-hidden bg-dourado/20">
          <span className="indicador-rolagem filete-metalico block h-full w-full" />
        </span>
      </div>
    </section>
  );
}
