"use client";

import * as React from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { AgendarButton } from "@/components/booking/agendar-button";
import { InstagramIcon, SunMark } from "@/components/ui/icons";
import { MarbleTexture } from "@/components/ui/marble";
import { empresa, navLinks } from "@/content/site";
import { cn } from "@/lib/utils";

function irPara(href: string) {
  const el = document.querySelector(href);
  if (!el) return;
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduzir ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", href);
}

export function Header() {
  const [rolou, setRolou] = React.useState(false);
  const [foraDaHero, setForaDaHero] = React.useState(false);
  const [menuAberto, setMenuAberto] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const hero = document.getElementById("inicio");
    let io: IntersectionObserver | undefined;
    if (hero) {
      io = new IntersectionObserver(([e]) => setForaDaHero(!e.isIntersecting), {
        rootMargin: "-72px 0px 0px 0px",
      });
      io.observe(hero);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,height,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        rolou ? "h-14 bg-creme/85 backdrop-blur-md" : "h-16 bg-transparent",
      )}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 md:px-8">
        <a
          href="#inicio"
          aria-label="Aline Bronze – voltar ao início"
          tabIndex={foraDaHero ? 0 : -1}
          aria-hidden={!foraDaHero}
          className={cn(
            "flex h-11 items-center transition-opacity duration-500",
            foraDaHero ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          <Image
            src="/imagens/logo-aline-bronze-pequena.png"
            alt=""
            width={360}
            height={208}
            sizes="72px"
            className="h-9 w-auto md:h-10"
          />
        </a>

        {/* Desktop */}
        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative inline-flex h-11 items-center px-3 text-[13px] font-medium uppercase tracking-[0.14em] text-chocolate transition-colors after:absolute after:inset-x-3 after:bottom-2.5 after:h-px after:origin-left after:scale-x-0 after:bg-dourado after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
          <AgendarButton label="Agendar" size="sm" className="ml-3" />
        </nav>

        {/* Celular / tablet */}
        <Dialog.Root open={menuAberto} onOpenChange={setMenuAberto}>
          <Dialog.Trigger
            aria-label="Abrir menu"
            className="inline-flex size-11 items-center justify-center rounded-full text-chocolate transition-colors hover:bg-champanhe lg:hidden"
          >
            <Menu className="size-6" strokeWidth={1.4} />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content
              className="fixed inset-0 z-[70] flex flex-col bg-creme data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 motion-reduce:animate-none"
              onCloseAutoFocus={(e) => e.preventDefault()}
            >
              <MarbleTexture opacity={0.07} />
              <Dialog.Title className="sr-only">Menu</Dialog.Title>
              <Dialog.Description className="sr-only">Navegue pelas seções do site</Dialog.Description>
              <div className="relative flex h-16 items-center justify-between px-4">
                <SunMark className="ml-1 size-8" />
                <Dialog.Close
                  aria-label="Fechar menu"
                  className="inline-flex size-11 items-center justify-center rounded-full text-chocolate hover:bg-champanhe"
                >
                  <X className="size-6" strokeWidth={1.4} />
                </Dialog.Close>
              </div>
              <nav aria-label="Menu" className="relative flex flex-1 flex-col items-center justify-center gap-1 pb-10">
                {navLinks.map((l, i) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMenuAberto(false);
                      window.setTimeout(() => irPara(l.href), 320);
                    }}
                    style={{ animationDelay: `${80 + i * 50}ms` }}
                    className="inline-flex min-h-12 items-center px-6 font-serif text-[1.625rem] font-medium text-chocolate animate-in fade-in-0 slide-in-from-bottom-2 fill-mode-both duration-500 motion-reduce:animate-none"
                  >
                    {l.label}
                  </a>
                ))}
                <span aria-hidden className="filete-metalico my-6 block h-px w-14" />
                <AgendarButton />
                <a
                  href={empresa.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-[14px] text-chocolate-suave"
                >
                  <InstagramIcon className="size-4 text-dourado-escuro" />
                  {empresa.instagramArroba}
                </a>
              </nav>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
      <span
        aria-hidden
        className={cn(
          "filete-metalico absolute inset-x-0 bottom-0 h-px transition-opacity duration-500",
          rolou ? "opacity-70" : "opacity-0",
        )}
      />
    </header>
  );
}
