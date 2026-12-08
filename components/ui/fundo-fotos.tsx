"use client";

import * as React from "react";
import Image from "next/image";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Foto = { src: string; alt: string };

/**
 * Fotos em camadas que alternam com fade, usadas como fundo da entrada.
 * Sem movimento quando o sistema pede movimento reduzido.
 */
export function FundoFotos({ fotos, intervaloMs = 5000 }: { fotos: Foto[]; intervaloMs?: number }) {
  const reduzir = useReducedMotion();
  const [ativa, setAtiva] = React.useState(0);

  React.useEffect(() => {
    if (reduzir || fotos.length < 2) return;
    const id = window.setInterval(() => setAtiva((i) => (i + 1) % fotos.length), intervaloMs);
    return () => window.clearInterval(id);
  }, [reduzir, fotos.length, intervaloMs]);

  return (
    <div aria-hidden className="absolute inset-0">
      {fotos.map((f, i) => (
        <Image
          key={f.src}
          src={f.src}
          alt=""
          fill
          priority={i === 0}
          sizes="100vw"
          className={`object-cover object-[center_25%] transition-opacity duration-1000 motion-reduce:transition-none ${
            i === ativa ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
