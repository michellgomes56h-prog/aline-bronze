/**
 * Conteúdo central do site Aline Bronze.
 * Edite aqui textos, horários, serviços e contatos — os componentes leem tudo deste arquivo.
 */

export const empresa = {
  nome: "Aline Bronze",
  assinatura: "Banhos & Spa Corporais",
  slogan: "Referência em bronzeamento em Porto Velho",
  whatsapp: "5569992907169",
  whatsappExibicao: "(69) 99290-7169",
  instagram: "https://instagram.com/alinebronzepvh",
  instagramArroba: "@alinebronzepvh",
  instagramSeguidores: "14,9 mil",
  endereco: "R. Joaquim Nabuco, 1919 – Centro",
  bairro: "Areal / Centro",
  cidade: "Porto Velho – RO",
  cep: "76801-101",
  fusoHorario: "America/Porto_Velho", // 1h atrás de Brasília
  // Coordenadas da ficha do Google da própria "Aline Bronze Banhos & spa corporais"
  // (R. Joaquim Nabuco, 1919 – Areal, CEP 76801-101), conferidas contra a geometria
  // da Rua Joaquim Nabuco no OpenStreetMap (o ponto cai sobre a rua, entre os nº 1929 e 1976).
  lat: -8.7649088,
  lng: -63.8976112,
} as const;

/** Mostra "Site por Michell" no rodapé. */
export const MOSTRAR_CREDITO = true;

export type Horario = {
  dia: number;
  nome: string;
  abre: string;
  fecha: string;
  corujao: boolean;
};

// 0 = domingo ... 6 = sábado
export const horarios: Horario[] = [
  { dia: 0, nome: "Domingo", abre: "08:30", fecha: "13:00", corujao: false },
  { dia: 1, nome: "Segunda", abre: "08:00", fecha: "18:00", corujao: false },
  { dia: 2, nome: "Terça", abre: "08:00", fecha: "18:00", corujao: false },
  { dia: 3, nome: "Quarta", abre: "08:00", fecha: "21:00", corujao: true },
  { dia: 4, nome: "Quinta", abre: "08:00", fecha: "21:00", corujao: true },
  { dia: 5, nome: "Sexta", abre: "08:00", fecha: "21:00", corujao: true },
  { dia: 6, nome: "Sábado", abre: "08:00", fecha: "21:00", corujao: true },
];

/** Ordem de exibição na lista de horários (começa na segunda). */
export const ordemSemana = [1, 2, 3, 4, 5, 6, 0];

export type Servico = { nome: string; descricao: string };
export type CategoriaServico = {
  id: string;
  titulo: string;
  icone: "sun" | "moon" | "sparkles";
  servicos: Servico[];
};

// TEXTO SUGERIDO – revisar com a cliente
export const categoriasServicos: CategoriaServico[] = [
  {
    id: "bronzeamento",
    titulo: "Bronzeamento",
    icone: "sun",
    servicos: [
      {
        nome: "Bronzeamento Natural",
        descricao:
          "Bronze dourado e uniforme com acompanhamento profissional e cuidado com a sua pele.",
      },
      {
        // descrição a confirmar com a cliente
        nome: "Photo Bronze",
        descricao:
          "Sessão de bronze com resultado para fotos e ocasiões especiais.",
      },
      {
        nome: "Bronzeamento Esfumado",
        descricao:
          "Marquinha suave e degradê natural, para um bronze elegante e discreto.",
      },
    ],
  },
  {
    id: "banhos",
    titulo: "Banhos & Tratamentos",
    icone: "moon",
    servicos: [
      {
        nome: "Banho de Lua",
        descricao:
          "Clareamento dos pelos e pele renovada, com toque dourado e acabamento luminoso.",
      },
      {
        nome: "Decapagem Corporal",
        descricao:
          "Esfoliação profunda que remove células mortas e prepara a pele para um bronze por igual.",
      },
    ],
  },
  {
    id: "spa",
    titulo: "Spa & Bem-estar",
    icone: "sparkles",
    servicos: [
      {
        nome: "Massagem Relaxante",
        descricao:
          "Pausa para o corpo e a mente, com toques suaves e aromas que acalmam.",
      },
      {
        nome: "Spa Day",
        descricao: "Um dia inteiro de cuidados para você se desligar de tudo.",
      },
      {
        nome: "Spa Coreano",
        descricao:
          "Ritual inspirado nos spas da Coreia, com esfoliação, hidratação e relaxamento.",
      },
      {
        nome: "Spa Kids",
        descricao:
          "Um momento de spa pensado para os pequenos, com carinho e segurança.",
      },
    ],
  },
];

export const CURSO_NOME = "Curso de Bronzeamento";

/** Cuidado incluso em cada atendimento (das artes da Aline). */
export const cuidadoIncluso = {
  principais: [
    { nome: "Fitas", icone: "ribbon" },
    { nome: "Filtro solar", icone: "sun" },
    { nome: "Sais de banho", icone: "droplets" },
    { nome: "Essências", icone: "flower" },
    { nome: "Café e docinhos", icone: "coffee" },
    { nome: "Água mineral", icone: "glass" },
  ],
  restante: [
    "Tesoura",
    "Luvas",
    "Touca",
    "Óculos",
    "Sabonete",
    "Água oxigenada",
    "Pó descolorante",
    "Descartáveis",
    "Produtos de limpeza",
    "Amendoim",
    "Biscoitos",
  ],
  bastidores: [
    "Manutenção das máquinas",
    "Lâmpadas novas",
    "Eletricista",
    "Equipe",
    "Energia",
    "Água",
    "Impostos e taxas",
  ],
  bastidoresFecho: "e o meu tempo",
} as const;

export const espaco = [
  {
    src: "/imagens/espaco-recepcao-fenix-hd.jpg",
    alt: "Recepção da Aline Bronze com poltrona creme, coluna dourada com a logo e a parede da Cabine Fênix",
    legenda: "Recepção · Cabine Fênix – Bronzeamento Premium",
  },
  // TROCAR: foto da sala de bronzeamento
  { src: null, alt: "", legenda: "Sala de bronzeamento" },
  // TROCAR: foto da área de banhos
  { src: null, alt: "", legenda: "Área de banhos" },
  // TROCAR: foto da sala de spa
  { src: null, alt: "", legenda: "Sala de spa" },
  // TROCAR: foto de detalhes do espaço
  { src: null, alt: "", legenda: "Detalhes do espaço" },
] as const;

export const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Espaço", href: "#espaco" },
  { label: "Curso", href: "#curso" },
  { label: "Horários", href: "#horarios" },
  { label: "Contato", href: "#contato" },
] as const;

export const mensagens = {
  agendar: "Olá, Aline! Vim pelo site e gostaria de agendar um horário.",
  consulta: (servico: string) =>
    `Olá, Aline! Gostaria de saber o valor de *${servico}*.`,
  curso:
    "Olá, Aline! Tenho interesse no curso de bronzeamento. Pode me passar as informações?",
};
