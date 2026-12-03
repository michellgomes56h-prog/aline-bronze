import { GraduationCap } from "lucide-react";
import { InstagramIcon, VerifiedIcon } from "@/components/ui/icons";
import { empresa } from "@/content/site";

const itens = [
  { Icone: InstagramIcon, destaque: empresa.instagramSeguidores, texto: "seguidoras no Instagram" },
  { Icone: VerifiedIcon, destaque: "Perfil", texto: "verificado" },
  { Icone: GraduationCap, destaque: "Cursos", texto: "para profissionais" },
];

export function Autoridade() {
  return (
    <section aria-label="Credenciais" className="relative bg-champanhe">
      <span aria-hidden className="filete-metalico absolute inset-x-0 top-0 h-px opacity-60" />
      <ul className="mx-auto grid max-w-4xl grid-cols-3 px-2 py-6 md:py-8">
        {itens.map(({ Icone, destaque, texto }, i) => (
          <li
            key={texto}
            className={
              "flex flex-col items-center gap-1.5 px-2 text-center md:flex-row md:justify-center md:gap-3 md:text-left" +
              (i > 0 ? " border-l border-dourado/40" : "")
            }
          >
            <Icone className="size-5 shrink-0 text-dourado-escuro md:size-6" strokeWidth={1.3} />
            <p className="flex flex-col leading-tight">
              <span className="font-serif text-[1.2rem] font-semibold text-chocolate md:text-[1.4rem]">
                {destaque}
              </span>
              <span className="text-[12px] text-chocolate-suave md:text-[13px]">{texto}</span>
            </p>
          </li>
        ))}
      </ul>
      <span aria-hidden className="filete-metalico absolute inset-x-0 bottom-0 h-px opacity-60" />
    </section>
  );
}
