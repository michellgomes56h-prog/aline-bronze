import Image from "next/image";
import { SectionHeading, Script } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { MarbleTexture } from "@/components/ui/marble";
import { mensagens, sessoesAvulsas } from "@/content/site";
import { linkWhatsApp } from "@/lib/whatsapp";

export function SessoesAvulsas() {
  return (
    <section
      id="avulsas"
      aria-labelledby="titulo-avulsas"
      className="relative overflow-hidden bg-creme py-20 md:py-28"
    >
      <MarbleTexture opacity={0.06} />
      <div className="relative mx-auto max-w-3xl px-6 md:px-10">
        <SectionHeading id="titulo-avulsas" rotulo="Valores">
          Massagens <Script>relaxantes</Script>
        </SectionHeading>

        <Reveal delay={0.1} className="mt-12 flex flex-col gap-8">
          <figure className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-dourado/40 shadow-[0_20px_50px_-20px_rgba(59,36,24,0.25)]">
            <Image
              src="/imagens/tabela-sessoes-avulsas.jpg"
              alt="Tabela de sessões avulsas da Aline Bronze, com valores de massagem relaxante, quiropraxia, liberação miofascial, ventosaterapia, drenagem linfática, massagem craniocervical, combo de técnicas e escalda pés com reflexologia podal"
              width={1054}
              height={1480}
              sizes="(min-width: 768px) 448px, 92vw"
              className="h-auto w-full"
            />
          </figure>
          <ul className="flex flex-col gap-3">
            {sessoesAvulsas.map((sessao) => (
              <li key={sessao.nome}>
                <a
                  href={linkWhatsApp(mensagens.avulsa(sessao.nome, sessao.preco))}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Agendar ${sessao.nome}, ${sessao.preco}, pelo WhatsApp`}
                  className="group flex items-center justify-between gap-4 rounded-full border border-dourado/45 bg-marmore px-5 py-3.5 transition-colors duration-300 hover:border-dourado hover:bg-champanhe focus-visible:outline-offset-4 md:px-7"
                >
                  <span className="font-serif text-[1.125rem] font-medium leading-snug text-chocolate md:text-[1.25rem]">
                    {sessao.nome}
                  </span>
                  <span className="flex shrink-0 items-center gap-3">
                    <span className="rounded-full bg-chocolate px-4 py-1.5 text-[14px] font-medium tracking-[0.02em] text-creme">
                      Única: {sessao.preco}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <p className="mt-8 text-center text-[14px] leading-relaxed text-chocolate-suave">
          Toque em uma sessão para agendar pelo WhatsApp.
        </p>
      </div>
    </section>
  );
}
