import { cn } from "@/lib/utils";
import { SunMark } from "./icons";
import { MarbleTexture } from "./marble";

/**
 * Espaço reservado elegante para fotos que ainda vão chegar.
 * Parece intencional: champanhe, mármore suave e o sol da logo.
 */
export function PhotoPlaceholder({
  legenda = "Foto em breve",
  className,
}: {
  legenda?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Espaço reservado: ${legenda}`}
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center gap-4 overflow-hidden bg-champanhe",
        className,
      )}
    >
      <MarbleTexture opacity={0.1} />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_45%,rgba(232,204,122,0.28),transparent)]"
      />
      <div aria-hidden className="absolute inset-3 rounded-xl border border-dourado/30" />
      <SunMark className="relative size-12 opacity-90" />
      <span className="relative text-[11px] font-medium uppercase tracking-[0.25em] text-chocolate-suave">
        {legenda}
      </span>
    </div>
  );
}
