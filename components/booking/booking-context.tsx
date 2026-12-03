"use client";

import * as React from "react";
import { BookingModal } from "./booking-modal";

type Ctx = { abrir: (origem?: HTMLElement | null, servico?: string) => void };

const BookingContext = React.createContext<Ctx | null>(null);

export function useBooking() {
  const ctx = React.useContext(BookingContext);
  if (!ctx) throw new Error("useBooking precisa estar dentro de <BookingProvider>");
  return ctx;
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [aberto, setAberto] = React.useState(false);
  const [servicoInicial, setServicoInicial] = React.useState<string | undefined>();
  const origemRef = React.useRef<HTMLElement | null>(null);

  const abrir = React.useCallback((origem?: HTMLElement | null, servico?: string) => {
    origemRef.current = origem ?? (document.activeElement as HTMLElement | null);
    setServicoInicial(servico);
    setAberto(true);
  }, []);

  return (
    <BookingContext.Provider value={{ abrir }}>
      {children}
      <BookingModal
        aberto={aberto}
        onAbertoChange={setAberto}
        servicoInicial={servicoInicial}
        origemRef={origemRef}
      />
    </BookingContext.Provider>
  );
}
