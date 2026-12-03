import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Reveal } from "./reveal";

/** Rótulo em caixa alta + título em Cormorant, com palavra cursiva opcional via <Script>. */
export function SectionHeading({
  id,
  rotulo,
  children,
  className,
  escuro,
  alinhamento = "center",
}: {
  id: string;
  rotulo?: string;
  children: ReactNode;
  className?: string;
  escuro?: boolean;
  alinhamento?: "center" | "left";
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-3",
        alinhamento === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {rotulo && (
        <p
          className={cn(
            "text-[12px] font-medium uppercase tracking-[0.2em] md:text-[13px]",
            escuro ? "text-dourado-claro" : "text-chocolate-suave",
          )}
        >
          {rotulo}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          "font-serif text-[1.75rem] font-medium leading-[1.15] md:text-[2.5rem]",
          escuro ? "text-creme" : "text-chocolate",
        )}
      >
        {children}
      </h2>
      <span aria-hidden className="filete-metalico mt-1 block h-px w-14" />
    </Reveal>
  );
}

/** Palavra em cursiva dourada (1 a 3 palavras por seção). */
export function Script({
  children,
  escuro,
  className,
}: {
  children: ReactNode;
  escuro?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-script inline-block px-[0.06em] align-baseline text-[1.3em] font-normal leading-none",
        // Sobre fundo claro usamos o dourado-escuro (contraste ≥ 3:1 para texto grande).
        escuro ? "texto-metalico" : "text-dourado-escuro",
        className,
      )}
    >
      {children}
    </span>
  );
}
