"use client";

import { BrandShinyButton } from "@/components/ui/brand-button";
import { mensagens } from "@/content/site";
import { abrirWhatsApp } from "@/lib/whatsapp";

export function AgendarButton({
  label = "Agendar meu horário",
  size = "md",
  className,
}: {
  label?: string;
  size?: "md" | "sm";
  className?: string;
}) {
  return (
    <BrandShinyButton
      label={label}
      size={size}
      className={className}
      onClick={() => abrirWhatsApp(mensagens.agendar)}
    />
  );
}
