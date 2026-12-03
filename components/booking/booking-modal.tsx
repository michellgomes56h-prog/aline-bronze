"use client";

import * as React from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { CalendarDays, ChevronDown, X } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { BrandShinyButton } from "@/components/ui/brand-button";
import { MarbleTexture } from "@/components/ui/marble";
import { Script } from "@/components/ui/section-heading";
import { WhatsAppIcon } from "@/components/ui/icons";
import { CURSO_NOME, categoriasServicos, horarios } from "@/content/site";
import { agoraEmPortoVelho, horaCurta, horariosDisponiveis } from "@/lib/horarios";
import { abrirWhatsApp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type Erros = Partial<Record<"nome" | "servico" | "data" | "horario", string>>;

const campoBase =
  "h-11 w-full rounded-xl border border-dourado/50 bg-white/70 px-4 text-base text-chocolate placeholder:text-chocolate-suave/70 transition-colors focus:border-dourado focus:outline-none focus-visible:ring-2 focus-visible:ring-dourado focus-visible:ring-offset-2 focus-visible:ring-offset-marmore aria-[invalid=true]:border-[#A2452E]";

const rotuloBase = "mb-1.5 block text-[13px] font-medium uppercase tracking-[0.14em] text-chocolate-suave";

function mesmaData(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export function BookingModal({
  aberto,
  onAbertoChange,
  servicoInicial,
  origemRef,
}: {
  aberto: boolean;
  onAbertoChange: (v: boolean) => void;
  servicoInicial?: string;
  origemRef: React.RefObject<HTMLElement | null>;
}) {
  const [nome, setNome] = React.useState("");
  const [servico, setServico] = React.useState("");
  const [data, setData] = React.useState<Date | undefined>();
  const [horario, setHorario] = React.useState("");
  const [obs, setObs] = React.useState("");
  const [erros, setErros] = React.useState<Erros>({});
  const [calendarioAberto, setCalendarioAberto] = React.useState(false);
  const [agora, setAgora] = React.useState(() => agoraEmPortoVelho());

  const nomeRef = React.useRef<HTMLInputElement>(null);
  const servicoRef = React.useRef<HTMLSelectElement>(null);
  const dataRef = React.useRef<HTMLButtonElement>(null);
  const horariosRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!aberto) return;
    setAgora(agoraEmPortoVelho());
    if (servicoInicial) setServico(servicoInicial);
  }, [aberto, servicoInicial]);

  // "Hoje" em Porto Velho, como data local para o calendário
  const hoje = React.useMemo(
    () => new Date(agora.ano, agora.mes - 1, agora.diaDoMes),
    [agora],
  );

  const slots = React.useMemo(() => {
    if (!data) return [];
    const ehHoje = mesmaData(data, hoje);
    return horariosDisponiveis(data.getDay(), ehHoje ? agora.minutos : -1);
  }, [data, hoje, agora.minutos]);

  React.useEffect(() => {
    if (horario && !slots.includes(horario)) setHorario("");
  }, [slots, horario]);

  const dataFormatada = data
    ? `${horarios.find((h) => h.dia === data.getDay())?.nome}, ${String(data.getDate()).padStart(2, "0")}/${String(
        data.getMonth() + 1,
      ).padStart(2, "0")}`
    : "";

  function validar(): Erros {
    const e: Erros = {};
    if (nome.trim().length < 2) e.nome = "Conte pra gente o seu nome.";
    if (!servico) e.servico = "Escolha o serviço que você deseja.";
    if (!data) e.data = "Escolha a data.";
    else if (!horario) e.horario = "Escolha um horário de preferência.";
    return e;
  }

  function enviar(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    if (e.nome) return nomeRef.current?.focus();
    if (e.servico) return servicoRef.current?.focus();
    if (e.data) {
      setCalendarioAberto(true);
      return dataRef.current?.focus();
    }
    if (e.horario) return horariosRef.current?.querySelector("button")?.focus();

    const linhas = [
      "Olá, Aline! Gostaria de agendar um horário 💛",
      "",
      `*Nome:* ${nome.trim()}`,
      `*Serviço:* ${servico}`,
      `*Data:* ${dataFormatada}`,
      `*Horário preferido:* ${horario}`,
    ];
    if (obs.trim()) linhas.push(`*Obs.:* ${obs.trim()}`);
    abrirWhatsApp(linhas.join("\n"));
    onAbertoChange(false);
  }

  const diaEscolhido = data ? horarios.find((h) => h.dia === data.getDay()) : undefined;

  return (
    <Dialog.Root open={aberto} onOpenChange={onAbertoChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-chocolate/45 backdrop-blur-[2px] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none" />
        <Dialog.Content
          onCloseAutoFocus={(e) => {
            if (origemRef.current) {
              e.preventDefault();
              origemRef.current.focus();
            }
          }}
          className={cn(
            "fixed z-[90] flex flex-col overflow-hidden bg-marmore text-chocolate shadow-[0_-20px_60px_-20px_rgba(59,36,24,0.35)] outline-none",
            // Celular: bottom sheet
            "inset-x-0 bottom-0 max-h-[92svh] rounded-t-[28px] pb-[env(safe-area-inset-bottom)]",
            "data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom data-[state=open]:duration-500",
            "data-[state=closed]:animate-out data-[state=closed]:slide-out-to-bottom data-[state=closed]:duration-300",
            // Desktop: modal central de 440px
            "md:inset-x-auto md:bottom-auto md:left-1/2 md:top-1/2 md:max-h-[90vh] md:w-[440px] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-3xl md:pb-0",
            "md:data-[state=open]:slide-in-from-bottom-4 md:data-[state=open]:zoom-in-[0.97] md:data-[state=closed]:slide-out-to-bottom-0 md:data-[state=closed]:zoom-out-[0.97] md:data-[state=closed]:fade-out-0",
            "motion-reduce:animate-none",
          )}
        >
          <MarbleTexture opacity={0.07} />
          <span aria-hidden className="filete-metalico absolute inset-x-0 top-0 h-px" />

          {/* Alça (celular) */}
          <div aria-hidden className="relative flex justify-center pt-3 md:hidden">
            <span className="h-1 w-10 rounded-full bg-dourado/50" />
          </div>

          <Dialog.Close
            className="absolute right-3 top-3 z-10 inline-flex size-11 items-center justify-center rounded-full text-chocolate-suave transition-colors hover:bg-champanhe hover:text-chocolate"
            aria-label="Fechar"
          >
            <X className="size-5" strokeWidth={1.5} />
          </Dialog.Close>

          <div className="relative overflow-y-auto overscroll-contain px-6 pb-7 pt-3 md:px-8 md:pt-8">
            <div className="flex flex-col items-center text-center">
              <Image
                src="/imagens/logo-aline-bronze-pequena.png"
                alt=""
                width={360}
                height={208}
                sizes="96px"
                className="h-auto w-24"
              />
              <Dialog.Title className="mt-3 font-serif text-[1.75rem] font-medium leading-tight">
                Agende seu <Script>horário</Script>
              </Dialog.Title>
              <Dialog.Description className="mt-2 text-[15px] leading-relaxed text-chocolate-suave">
                Escolha o serviço e o melhor dia. Você envia tudo pelo WhatsApp.
              </Dialog.Description>
            </div>

            <form noValidate onSubmit={enviar} className="mt-6 flex flex-col gap-5">
              {/* Nome */}
              <div>
                <label htmlFor="ag-nome" className={rotuloBase}>
                  Nome
                </label>
                <input
                  ref={nomeRef}
                  id="ag-nome"
                  name="nome"
                  autoComplete="name"
                  value={nome}
                  onChange={(e) => {
                    setNome(e.target.value);
                    if (erros.nome) setErros((x) => ({ ...x, nome: undefined }));
                  }}
                  placeholder="Seu nome"
                  aria-invalid={!!erros.nome}
                  aria-describedby={erros.nome ? "ag-nome-erro" : undefined}
                  className={campoBase}
                />
                {erros.nome && <Erro id="ag-nome-erro">{erros.nome}</Erro>}
              </div>

              {/* Serviço */}
              <div>
                <label htmlFor="ag-servico" className={rotuloBase}>
                  Serviço
                </label>
                <div className="relative">
                  <select
                    ref={servicoRef}
                    id="ag-servico"
                    name="servico"
                    value={servico}
                    onChange={(e) => {
                      setServico(e.target.value);
                      if (erros.servico) setErros((x) => ({ ...x, servico: undefined }));
                    }}
                    aria-invalid={!!erros.servico}
                    aria-describedby={erros.servico ? "ag-servico-erro" : undefined}
                    className={cn(campoBase, "appearance-none pr-10", !servico && "text-chocolate-suave/80")}
                  >
                    <option value="" disabled>
                      Escolha o serviço
                    </option>
                    {categoriasServicos.map((cat) => (
                      <optgroup key={cat.id} label={cat.titulo}>
                        {cat.servicos.map((s) => (
                          <option key={s.nome} value={s.nome}>
                            {s.nome}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                    <optgroup label="Curso">
                      <option value={CURSO_NOME}>{CURSO_NOME}</option>
                    </optgroup>
                  </select>
                  <ChevronDown
                    aria-hidden
                    className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-dourado-escuro"
                  />
                </div>
                {erros.servico && <Erro id="ag-servico-erro">{erros.servico}</Erro>}
              </div>

              {/* Data */}
              <div>
                <label htmlFor="ag-data" className={rotuloBase}>
                  Data
                </label>
                <button
                  ref={dataRef}
                  id="ag-data"
                  type="button"
                  aria-expanded={calendarioAberto}
                  aria-controls="ag-calendario"
                  aria-describedby={erros.data ? "ag-data-erro" : undefined}
                  onClick={() => setCalendarioAberto((v) => !v)}
                  className={cn(campoBase, "flex items-center justify-between text-left", erros.data && "border-[#A2452E]")}
                >
                  <span className={cn(!data && "text-chocolate-suave/80")}>
                    {data ? dataFormatada : "Escolha a data"}
                  </span>
                  <CalendarDays aria-hidden className="size-4 text-dourado-escuro" strokeWidth={1.5} />
                </button>
                {erros.data && <Erro id="ag-data-erro">{erros.data}</Erro>}
                {calendarioAberto && (
                  <div
                    id="ag-calendario"
                    className="mt-2 rounded-2xl border border-dourado/40 bg-white/60 p-2 animate-in fade-in-0 slide-in-from-top-1 duration-300 motion-reduce:animate-none"
                  >
                    <Calendar
                      mode="single"
                      selected={data}
                      onSelect={(d) => {
                        setData(d);
                        if (d) {
                          setCalendarioAberto(false);
                          setErros((x) => ({ ...x, data: undefined }));
                        }
                      }}
                      disabled={{ before: hoje }}
                      startMonth={hoje}
                      defaultMonth={data ?? hoje}
                    />
                  </div>
                )}
              </div>

              {/* Horário */}
              {data && (
                <fieldset className="animate-in fade-in-0 duration-300 motion-reduce:animate-none">
                  <legend className={rotuloBase}>
                    Horário preferido
                    {diaEscolhido?.corujao && (
                      <span className="ml-2 normal-case tracking-normal text-dourado-texto">
                        · Corujão até {horaCurta("20:30")}
                      </span>
                    )}
                  </legend>
                  {slots.length ? (
                    <div ref={horariosRef} className="grid grid-cols-4 gap-2" role="group" aria-label="Horários disponíveis">
                      {slots.map((h) => (
                        <button
                          key={h}
                          type="button"
                          aria-pressed={horario === h}
                          onClick={() => {
                            setHorario(h);
                            setErros((x) => ({ ...x, horario: undefined }));
                          }}
                          className={cn(
                            "h-11 rounded-full border text-[14px] tabular-nums transition-colors",
                            horario === h
                              ? "border-chocolate bg-chocolate text-creme"
                              : "border-dourado/50 bg-white/60 text-chocolate hover:border-dourado hover:bg-champanhe",
                          )}
                        >
                          {h}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[15px] text-chocolate-suave">
                      Não há mais horários hoje. Escolha outra data.
                    </p>
                  )}
                  {erros.horario && <Erro id="ag-horario-erro">{erros.horario}</Erro>}
                </fieldset>
              )}

              {/* Observação */}
              <div>
                <label htmlFor="ag-obs" className={rotuloBase}>
                  Observação <span className="normal-case tracking-normal text-chocolate-suave/80">(opcional)</span>
                </label>
                <input
                  id="ag-obs"
                  name="observacao"
                  value={obs}
                  onChange={(e) => setObs(e.target.value)}
                  placeholder="Ex.: primeira vez, prefiro a tarde…"
                  className={campoBase}
                />
              </div>

              <div className="mt-1 flex flex-col items-center gap-3">
                <BrandShinyButton
                  type="submit"
                  label="Enviar pelo WhatsApp"
                  icon={<WhatsAppIcon className="size-[18px] text-dourado-claro" />}
                />
                <p className="text-center text-[13px] text-chocolate-suave">
                  O horário é confirmado pela Aline no WhatsApp.
                </p>
              </div>
            </form>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Erro({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} role="alert" className="mt-1.5 text-[13px] text-[#8E3B26]">
      {children}
    </p>
  );
}
