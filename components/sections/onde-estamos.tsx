"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { MapPin, Navigation } from "lucide-react";
import { SunMark, WhatsAppIcon } from "@/components/ui/icons";
import { MarbleTexture } from "@/components/ui/marble";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading, Script } from "@/components/ui/section-heading";
import { empresa } from "@/content/site";
import { statusAgora, type StatusFuncionamento } from "@/lib/horarios";
import { linkWhatsApp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const MapaAline = dynamic(() => import("./mapa-aline"), { ssr: false });

const { lat, lng } = empresa;
const rotas = {
  google: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
  waze: `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`,
  uber: `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=${lat}&dropoff[longitude]=${lng}&dropoff[nickname]=Aline%20Bronze`,
};

function SeloStatus() {
  // Calculado só no cliente (depois de montar), no fuso de Porto Velho.
  const [status, setStatus] = React.useState<StatusFuncionamento | null>(null);
  React.useEffect(() => {
    const atualizar = () => setStatus(statusAgora());
    atualizar();
    const t = window.setInterval(atualizar, 30_000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <p
      aria-live="polite"
      className={cn(
        "inline-flex min-h-8 items-center gap-2 rounded-full border px-3.5 py-1 text-[13px] font-medium transition-opacity duration-500",
        status ? "opacity-100" : "opacity-0",
        status?.aberto ? "border-[#6E9A72]/50 bg-[#E7F0E2] text-[#2F4B33]" : "border-dourado/40 bg-white/60 text-chocolate",
      )}
    >
      <span
        aria-hidden
        className={cn("size-2 rounded-full", status?.aberto ? "bg-[#6E9A72]" : "bg-chocolate-suave")}
      />
      {status?.texto ?? "Carregando horário…"}
    </p>
  );
}

const botaoRota =
  "inline-flex min-h-11 flex-1 items-center justify-center whitespace-nowrap rounded-full border border-dourado px-2 text-[13px] font-medium text-chocolate transition-colors hover:bg-champanhe";

export function OndeEstamos() {
  const mapaRef = React.useRef<HTMLDivElement>(null);
  const [carregarMapa, setCarregarMapa] = React.useState(false);

  React.useEffect(() => {
    const el = mapaRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setCarregarMapa(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="contato" aria-labelledby="titulo-onde" className="relative overflow-hidden bg-champanhe py-20 md:py-32">
      <MarbleTexture opacity={0.08} />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading id="titulo-onde" rotulo="Visite-nos">
          Onde <Script>estamos?</Script>
        </SectionHeading>

        <div className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-[380px_1fr] lg:gap-8">
          {/* Cartão de informações */}
          <Reveal className="rounded-2xl border border-dourado/45 bg-marmore p-5 sombra-quente sm:p-6 md:p-8">
            <Image
              src="/imagens/logo-aline-bronze-pequena.png"
              alt="Aline Bronze"
              width={360}
              height={208}
              sizes="110px"
              className="h-auto w-[110px]"
            />
            <div className="mt-5">
              <SeloStatus />
            </div>
            <address className="mt-5 flex flex-col gap-3 not-italic text-[15px] leading-relaxed text-chocolate">
              <span className="flex gap-3">
                <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-dourado-escuro" strokeWidth={1.5} />
                <span>
                  {empresa.endereco}
                  <br />
                  <span className="text-chocolate-suave">
                    {empresa.cidade} · CEP {empresa.cep}
                  </span>
                </span>
              </span>
              <a
                href={linkWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-3 underline decoration-dourado/60 underline-offset-4 hover:decoration-dourado"
              >
                <WhatsAppIcon className="size-4 shrink-0 text-dourado-escuro" />
                {empresa.whatsappExibicao}
              </a>
            </address>

            <p className="mt-5 flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.18em] text-chocolate-suave">
              <Navigation aria-hidden className="size-3.5 text-dourado-escuro" strokeWidth={1.5} />
              Como chegar
            </p>
            <div className="mt-3 flex gap-2">
              <a href={rotas.google} target="_blank" rel="noopener noreferrer" className={cn(botaoRota, "flex-[1.45]")}>
                Google Maps
              </a>
              <a href={rotas.waze} target="_blank" rel="noopener noreferrer" className={botaoRota}>
                Waze
              </a>
              <a href={rotas.uber} target="_blank" rel="noopener noreferrer" className={botaoRota}>
                Uber
              </a>
            </div>
          </Reveal>

          {/* Mapa */}
          <Reveal delay={0.1}>
            <div
              ref={mapaRef}
              className="filete-metalico relative h-[300px] overflow-hidden rounded-2xl p-px md:h-[460px]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[calc(1rem-1px)] bg-[#F6E9DC]">
                {!carregarMapa && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <SunMark className="size-10 opacity-60" />
                  </div>
                )}
                {carregarMapa && <MapaAline rotasHref={rotas.google} />}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
