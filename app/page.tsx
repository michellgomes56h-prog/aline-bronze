import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Autoridade } from "@/components/sections/autoridade";
import { Sobre } from "@/components/sections/sobre";
import { Servicos } from "@/components/sections/servicos";
import { SessoesAvulsas } from "@/components/sections/sessoes-avulsas";
import { Cuidado } from "@/components/sections/cuidado";
import { Cosmeticos, Espaco, Resultados } from "@/components/sections/galerias";
import { Curso } from "@/components/sections/curso";
import { Horarios } from "@/components/sections/horarios";
import { OndeEstamos } from "@/components/sections/onde-estamos";
import { Footer } from "@/components/sections/footer";
import { WhatsAppFloat } from "@/components/sections/whatsapp-float";
import { ScrollFocus } from "@/components/ui/scroll-focus";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <ScrollFocus>
          <Autoridade />
          <Sobre />
        </ScrollFocus>
        <Servicos />
        <SessoesAvulsas />
        <Cuidado />
        <Espaco />
        <Cosmeticos />
        <Resultados />
        <Curso />
        <Horarios />
        <OndeEstamos />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
