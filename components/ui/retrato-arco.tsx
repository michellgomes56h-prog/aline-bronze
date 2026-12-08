"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** Uma moldura em arco que alterna entre as fotos com transição suave. */
export function RetratoArco({ fotos }: { fotos: { src: string; alt: string }[] }) {
  const [ativa, setAtiva] = React.useState(0);
  const reduzir = useReducedMotion();

  React.useEffect(() => {
    if (reduzir || fotos.length < 2) return;
    const t = window.setInterval(() => setAtiva((n) => (n + 1) % fotos.length), 5000);
    return () => window.clearInterval(t);
  }, [reduzir, fotos.length]);

  return (
    <div className="filete-metalico mx-auto w-[78%] max-w-[360px] rounded-t-full rounded-b-3xl p-px sombra-quente md:w-full md:max-w-[420px]">
      <div className="relative aspect-[4/5] max-h-[55vh] w-full overflow-hidden rounded-t-full rounded-b-[calc(1.5rem-1px)] bg-champanhe md:max-h-[620px]">
        {fotos.map((f, i) => (
          <Image
            key={f.src}
            src={f.src}
            alt={i === ativa ? f.alt : ""}
            aria-hidden={i !== ativa}
            fill
            sizes="(min-width: 768px) 420px, 78vw"
            className={cn(
              "object-cover object-[center_top] transition-opacity duration-1000 motion-reduce:transition-none",
              i === ativa ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>
    </div>
  );
}
