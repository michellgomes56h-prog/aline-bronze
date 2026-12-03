import { empresa } from "@/content/site";

export function linkWhatsApp(mensagem?: string) {
  const base = `https://wa.me/${empresa.whatsapp}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
}

export function abrirWhatsApp(mensagem?: string) {
  window.open(linkWhatsApp(mensagem), "_blank", "noopener,noreferrer");
}
