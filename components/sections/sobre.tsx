import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading, Script } from "@/components/ui/section-heading";

export function Sobre() {
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="bg-creme py-20 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-16 md:px-10">
        <Reveal className="mx-auto w-[78%] max-w-[360px] md:w-full md:max-w-[420px]">
          <div className="filete-metalico rounded-t-full rounded-b-3xl p-px sombra-quente">
            <div className="relative aspect-[4/5] max-h-[55vh] w-full overflow-hidden rounded-t-full rounded-b-[calc(1.5rem-1px)] bg-champanhe md:max-h-[620px]">
              <Image
                src="/imagens/aline-sobre-vestido-preto.jpg"
                alt="Aline, proprietária da Aline Bronze, sorrindo no estúdio, de vestido preto"
                fill
                sizes="(min-width: 768px) 420px, 78vw"
                className="object-cover object-[center_top]"
              />
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <SectionHeading id="titulo-sobre" rotulo="Quem cuida de você" alinhamento="left" className="items-center text-center md:items-start md:text-left">
            Aline <Script>Bronze</Script>
          </SectionHeading>

          {/* TEXTO SUGERIDO – revisar com a cliente */}
          <Reveal delay={0.1} className="mt-7 max-w-md space-y-4 text-[15px] leading-[1.7] text-chocolate md:text-base">
            <p>
              Mais do que bronzear, a Aline cria uma experiência: cada detalhe é pensado para você se
              sentir cuidada do começo ao fim.
            </p>
            <p>
              Referência em Porto Velho, ela também forma novas profissionais e atende clientes de toda
              a região.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 font-script text-[2.75rem] leading-none text-dourado-escuro" aria-label="Assinatura: Aline">
              Aline
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
