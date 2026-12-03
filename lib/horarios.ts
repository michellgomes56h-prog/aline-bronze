import { empresa, horarios, type Horario } from "@/content/site";

export function paraMinutos(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function deMinutos(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** "08:00" → "8h", "08:30" → "8h30" */
export function horaCurta(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return m ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
}

const DIAS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Data/hora atual no fuso de Porto Velho, independente do fuso do aparelho. */
export function agoraEmPortoVelho(base: Date = new Date()) {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: empresa.fusoHorario,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(base);
  const get = (t: string) => partes.find((p) => p.type === t)?.value ?? "";
  return {
    dia: DIAS_EN.indexOf(get("weekday")),
    minutos: Number(get("hour")) * 60 + Number(get("minute")),
    ano: Number(get("year")),
    mes: Number(get("month")),
    diaDoMes: Number(get("day")),
  };
}

export function horarioDoDia(dia: number): Horario {
  return horarios.find((h) => h.dia === dia)!;
}

export type StatusFuncionamento = {
  aberto: boolean;
  texto: string;
};

export function statusAgora(base: Date = new Date()): StatusFuncionamento {
  const { dia, minutos } = agoraEmPortoVelho(base);
  const hoje = horarioDoDia(dia);
  const abre = paraMinutos(hoje.abre);
  const fecha = paraMinutos(hoje.fecha);

  if (minutos >= abre && minutos < fecha) {
    return { aberto: true, texto: `Aberto agora · fecha às ${horaCurta(hoje.fecha)}` };
  }
  if (minutos < abre) {
    return { aberto: false, texto: `Fechado · abre hoje às ${horaCurta(hoje.abre)}` };
  }
  const amanha = horarioDoDia((dia + 1) % 7);
  return { aberto: false, texto: `Fechado · abre amanhã às ${horaCurta(amanha.abre)}` };
}

/** Horários de 30 em 30 min para o dia da semana (o último começa 30 min antes de fechar). */
export function horariosDisponiveis(diaSemana: number, aPartirDeMinutos = 0) {
  const h = horarioDoDia(diaSemana);
  const lista: string[] = [];
  for (let m = paraMinutos(h.abre); m <= paraMinutos(h.fecha) - 30; m += 30) {
    if (m > aPartirDeMinutos) lista.push(deMinutos(m));
  }
  return lista;
}

/** Ex.: { "Mo,Tu": ... } → openingHoursSpecification para JSON-LD */
const DIAS_SCHEMA = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function openingHoursSpecification() {
  return horarios.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: `https://schema.org/${DIAS_SCHEMA[h.dia]}`,
    opens: h.abre,
    closes: h.fecha,
  }));
}
