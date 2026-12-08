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

export type Servico = { nome: string; descricao: string; preco?: string };
export type CategoriaServico = {
  id: string;
  titulo: string;
  icone: "sun" | "moon" | "sparkles";
  servicos: Servico[];
};

/** Catálogo oficial da Aline Bronze (das artes enviadas pela cliente). */
export const categoriasServicos: CategoriaServico[] = [
  {
    id: "bronzeamento",
    titulo: "Bronzeamento",
    icone: "sun",
    servicos: [
      {
        nome: "Black Neon",
        descricao:
          "Resultado de 3 sessões em apenas 1 dia. Máquina vertical e horizontal, 45 minutos, com finalização Turbo Black.",
        preco: "R$ 200,00",
      },
      {
        nome: "Bronze Fênix",
        descricao:
          "O bronze mais potente da região, em 5 a 8 minutos. Cabine mais tecnológica e luxuosa, com sala exclusiva.",
        preco: "R$ 230,00",
      },
      {
        nome: "Bronze Turbo",
        descricao:
          "Carioca duplo: bronze na máquina e bronze no sol, com descoloração e esfoliação incluídas.",
        preco: "R$ 160,00",
      },
      {
        nome: "Bronze Champanhe",
        descricao:
          "Rodízio completo: cabine em pé, cabine deitada e descoloração premium dos pelos. Resultado imediato, com tom dourado acetinado.",
        preco: "R$ 150,00",
      },
      {
        nome: "Bronzeamento Ouro",
        descricao:
          "Indicado para pele branquinha. Manteiga de cupuaçu e óleo de macadâmia que bronzeiam, nutrem e hidratam. 45 min sem descoloração ou 60 min com descoloração premium.",
        preco: "R$ 120,00 a R$ 160,00",
      },
      {
        nome: "Bronzeamento a Jato",
        descricao:
          "Opção ética e saudável, com ingredientes vegetais e sem raios UV. Cor instantânea e aplicação uniforme. Atendimento a domicílio, com taxa de deslocamento a consultar.",
        preco: "R$ 230,00",
      },
      {
        nome: "Bronze Neon",
        descricao:
          "Bronze no sol e na máquina, banho de lua VIP, clareamento de áreas e make das alças.",
        preco: "R$ 240,00",
      },
      {
        nome: "Flash Bronze",
        descricao:
          "Bronze na máquina, banho de lua VIP, clareamento nas áreas e make nas alças.",
        preco: "R$ 210,00",
      },
      {
        nome: "Bronze Terapia",
        descricao:
          "Procedimento 100% deitada, com bronze, tecnologia e cuidado. Sem dor e sem tempo de descanso. Na opção Imperial Comfort.",
        preco: "R$ 170,00",
      },
      {
        nome: "Marquinha Gradativa",
        descricao:
          "Marquinha saudável é gradativa. Cada sessão é uma etapa: desenha, define, pigmenta e intensifica.",
      },
    ],
  },
  {
    id: "spas",
    titulo: "Spas",
    icone: "moon",
    servicos: [
      {
        nome: "Spa Afrodisíaco",
        descricao:
          "8 passos de cuidado completo, com esfoliante afrodisíaco, mousse de canela e banho de espuma. Inclui massagem nos pés e chá gelado.",
        preco: "R$ 110,00",
      },
      {
        nome: "Spa de Capim Limão",
        descricao:
          "8 passos de cuidado completo, com esfoliante e mousse de capim limão e banho de espuma. Inclui massagem nos pés e chá gelado.",
        preco: "R$ 130,00",
      },
      {
        nome: "Spa de Morango",
        descricao:
          "8 passos com esfoliante e mousse de morango e banho de espuma. 60 minutos de puro relaxamento, deitada em sala aconchegante.",
        preco: "R$ 145,00",
      },
      {
        nome: "Spa de Maracujá",
        descricao:
          "8 passos com esfoliante e mousse de maracujá e banho de espuma. Inclui massagem nos pés e chá gelado.",
        preco: "R$ 170,00",
      },
      {
        nome: "Meu Dia Relax",
        descricao:
          "Massagem relaxante e facial, banho de lua, banho de espuma, escalda pés, massagem nos pés e suco especial.",
        preco: "R$ 330,00",
      },
    ],
  },
  {
    id: "produtos",
    titulo: "Produtos",
    icone: "sparkles",
    servicos: [
      {
        nome: "Body Splash e Perfumes",
        descricao:
          "Diversas fragrâncias inspiradas nos importados mais desejados.",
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
  agendarServico: (servico: string) =>
    `Olá, Aline! Vim pelo site e gostaria de agendar *${servico}*.`,
  consulta: (servico: string) =>
    `Olá, Aline! Gostaria de saber o valor de *${servico}*.`,
  curso:
    "Olá, Aline! Tenho interesse no curso de bronzeamento. Pode me passar as informações?",
};
