import { cn } from "@/lib/utils";

/**
 * Textura de mármore claro com veios dourados finos, desenhada em SVG (leve, sem imagem).
 * Use com opacity entre 0.06 e 0.10.
 */
export function MarbleTexture({
  className,
  opacity = 0.08,
}: {
  className?: string;
  opacity?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      style={{ opacity }}
      viewBox="0 0 800 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="#9C7A2E"
      strokeLinecap="round"
    >
      <path strokeWidth="1.4" d="M-20 120C90 150 140 90 230 140s120 160 230 150 160-120 260-90 120 70 140 60" />
      <path strokeWidth="0.7" d="M230 140c20 50-10 90 30 140s110 30 130 90" />
      <path strokeWidth="0.9" d="M-30 430c80-30 150 40 240 10s110-120 210-100 140 130 240 120 110-60 170-50" />
      <path strokeWidth="0.6" d="M450 410c-30 60 10 110-20 170s-90 70-100 140" />
      <path strokeWidth="1.1" d="M80 820c40-90 130-110 190-180s60-150 150-170" />
      <path strokeWidth="0.6" d="M600 -10c-20 80 40 120 20 200s-100 100-90 180" />
      <path strokeWidth="0.8" d="M560 820c30-60 110-80 150-140s40-110 110-130" />
      <path strokeWidth="0.5" d="M120 300c40 10 70-20 110 0s50 60 90 50" />
    </svg>
  );
}
