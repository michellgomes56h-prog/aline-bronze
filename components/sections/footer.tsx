"use client";

// Baseado no "Rounded Top Footer" da Hirael <https://hirael.com/blocks/footer/footer-02>
// MIT · Mohammad Shehadeh · https://github.com/MohammadShehadeh/hirael
// Adaptado para a Aline Bronze: paleta chocolate/dourado, colunas próprias e
// animação de entrada disparada quando o rodapé entra na tela (uma vez só).

import * as React from "react";
import Image from "next/image";
import { OwlIcon } from "@/components/ui/icons";
import { MOSTRAR_CREDITO, empresa } from "@/content/site";
import { linkWhatsApp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const ENTER =
  "animate-in fade-in slide-in-from-bottom-4 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] fill-mode-both motion-reduce:animate-none";

const stagger = (index: number): React.CSSProperties => ({ animationDelay: `${index * 60}ms` });

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${empresa.lat},${empresa.lng}`;

type Link = { label: React.ReactNode; href?: string; externo?: boolean };
const COLUMNS: readonly { title: string; links: readonly Link[] }[] = [
  {
    title: "Serviços",
    links: [
      { label: "Bronzeamento", href: "#servicos" },
      { label: "Banhos & Tratamentos", href: "#servicos" },
      { label: "Spa & Bem-estar", href: "#servicos" },
      { label: "Curso", href: "#curso" },
    ],
  },
  {
    title: "Horários",
    links: [
      { label: "Dom 8h30–13h" },
      { label: "Seg e Ter 8h–18h" },
      {
        label: (
          <span className="flex flex-col gap-1">
            Qua a Sáb 8h–21h
            <span className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.14em] text-dourado-claro">
              <OwlIcon className="size-3.5" />
              Corujão
            </span>
          </span>
        ),
      },
    ],
  },
  {
    title: "Contato",
    links: [
      { label: `WhatsApp ${empresa.whatsappExibicao}`, href: linkWhatsApp(), externo: true },
      { label: `Instagram ${empresa.instagramArroba}`, href: empresa.instagram, externo: true },
      { label: `${empresa.endereco}, ${empresa.cidade}`, href: mapsHref, externo: true },
    ],
  },
];

export function Footer() {
  const ref = React.useRef<HTMLElement>(null);
  const [visivel, setVisivel] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisivel(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Antes de entrar na tela os blocos ficam invisíveis; com movimento reduzido, sempre visíveis.
  const entrada = visivel ? ENTER : "opacity-0 motion-reduce:opacity-100";

  return (
    <footer
      id="rodape"
      ref={ref}
      data-slot="footer"
      className="relative mx-2 rounded-t-3xl bg-chocolate text-creme xl:mx-4"
    >
      <div data-slot="footer-inner" className="relative mx-auto w-full max-w-6xl px-6 pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-14 md:px-10 lg:pt-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(40%_160px_at_50%_0%,rgba(201,162,75,0.28),transparent)]"
        />
        <span aria-hidden className="filete-metalico absolute inset-x-10 top-0 h-px opacity-60" />

        <div className="relative flex flex-col gap-10 lg:flex-row">
          <div data-slot="footer-brand" className={cn(entrada, "flex flex-col gap-4 lg:w-1/3")}>
            <Image
              src="/imagens/logo-aline-bronze-pequena.png"
              alt="Aline Bronze · Banhos & Spa Corporais"
              width={360}
              height={208}
              sizes="100px"
              className="h-14 w-auto self-start drop-shadow-[0_0_10px_rgba(201,162,75,0.25)]"
            />
            <p className="max-w-xs text-[14px] leading-relaxed text-creme/70">{empresa.slogan}</p>
          </div>

          <nav
            data-slot="footer-nav"
            aria-label="Rodapé"
            className="grid flex-1 grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3"
          >
            {COLUMNS.map((col, index) => (
              <div
                data-slot="footer-column"
                key={col.title}
                style={stagger(index + 1)}
                className={cn(entrada, col.title === "Contato" && "col-span-2 sm:col-span-1")}
              >
                <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-dourado-claro">
                  {col.title}
                </p>
                <ul className="mt-3 space-y-1">
                  {col.links.map((link, i) => (
                    <li key={i}>
                      {link.href ? (
                        <a
                          href={link.href}
                          {...(link.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="inline-flex min-h-11 items-center text-[14px] text-creme/70 transition-colors hover:text-creme"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <span className="inline-flex min-h-9 items-center text-[14px] text-creme/70">{link.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div
          data-slot="footer-meta"
          style={stagger(4)}
          className={cn(
            entrada,
            "relative mt-12 flex flex-col items-start justify-between gap-3 border-t border-dourado/25 pt-6",
            "sm:flex-row sm:items-center",
          )}
        >
          <p className="text-[12px] text-creme/70">
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {empresa.nome} · {empresa.assinatura}
          </p>
          {MOSTRAR_CREDITO && <p className="text-[11px] text-creme/60">Site por Michell</p>}
        </div>
      </div>
    </footer>
  );
}
