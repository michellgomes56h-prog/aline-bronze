"use client";

import { ShinyButton } from "./shiny-button";
import type { ComponentProps } from "react";

/** ShinyButton com as cores da marca já aplicadas. */
export function BrandShinyButton(props: ComponentProps<typeof ShinyButton>) {
  return (
    <ShinyButton
      fillColor="#3B2418"
      labelColor="#F9E9DD"
      accentColor="#C9A24B"
      accentSoftColor="#E8CC7A"
      insetColor="#2A1810"
      cornerRadius={999}
      sweepDuration={3.5}
      speckleOpacity={0.25}
      {...props}
    />
  );
}
