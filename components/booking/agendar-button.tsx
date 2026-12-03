"use client";

import { BrandShinyButton } from "@/components/ui/brand-button";
import { useBooking } from "./booking-context";

export function AgendarButton({
  label = "Agendar meu horário",
  size = "md",
  className,
}: {
  label?: string;
  size?: "md" | "sm";
  className?: string;
}) {
  const { abrir } = useBooking();
  return (
    <BrandShinyButton
      label={label}
      size={size}
      className={className}
      onClick={(e) => abrir(e.currentTarget)}
    />
  );
}
