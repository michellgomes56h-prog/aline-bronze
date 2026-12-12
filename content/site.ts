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

export type Imagem = { src: string; alt: string; largura: number; altura: number };
export type Servico = { nome: string; descricao: string; preco?: string; imagem?: Imagem };
export type CategoriaServico = {
  id: string;
  titulo: string;
  icone: "sun" | "moon" | "sparkles";
  /** Tabela/foto mostrada acima dos cards da categoria. */
  imagem?: Imagem;
  /** Observação mostrada abaixo dos cards da categoria. */
  observacao?: string;
  servicos: Servico[];
};

/** Catálogo oficial da Aline Bronze (das artes enviadas pela cliente). */
export const categoriasServicos: CategoriaServico[] = [
  {
    id: "bronzeamento",
    titulo: "Bronzeamento",
    icone: "sun",
    imagem: {
      src: "/imagens/tabela-bronzeamento-natural.jpg",
      alt: "Tabela de bronzeamento natural da Aline Bronze, com valores e descrição de cada tipo de bronze",
      largura: 1320,
      altura: 1306,
    },
    observacao: "Taxa de R$ 5,00 no cartão para todos os bronzeamentos.",
    servicos: [
      {
        nome: "Beijada pelo Sol",
        descricao:
          "Mix de parafinas e óleos com fixador, marquinha, descoloração e esfoliação. Procedimento em pé.",
        preco: "R$ 100,00",
      },
      {
        nome: "Bronze Ouro 24K",
        imagem: {
          src: "/imagens/servicos/bronze-ouro-24k.jpg",
          alt: "Pôster do Bronze Ouro 24K, Aline Bronze",
          largura: 852,
          altura: 1280,
        },
        descricao:
          "Indicado para pele branquinha. Manteiga de cupuaçu e óleo de macadâmia que bronzeiam, nutrem e hidratam. Inclui banho dourado, descoloração e esfoliação.",
        preco: "R$ 120,00 a R$ 160,00",
      },
      {
        nome: "Turbo Carioca Duplo",
        imagem: {
          src: "/imagens/servicos/turbo-carioca-duplo.jpg",
          alt: "Pôster do Turbo Carioca Duplo, Aline Bronze",
          largura: 852,
          altura: 1280,
        },
        descricao:
          "Resultado de duas sessões: bronze no sol e na cabine, com produto corporal, descoloração e esfoliação. Procedimento em pé.",
        preco: "R$ 160,00",
      },
      {
        nome: "Bronze Terapia",
        imagem: {
          src: "/imagens/servicos/bronze-terapia.jpg",
          alt: "Pôster do Bronze Terapia, Aline Bronze",
          largura: 854,
          altura: 1280,
        },
        descricao:
          "Procedimento 100% deitada, com bronze, tecnologia e cuidado. Sem dor e sem tempo de descanso. Na opção Imperial Comfort.",
        preco: "R$ 170,00",
      },
      {
        nome: "Black Neon",
        imagem: {
          src: "/imagens/servicos/black-neon.jpg",
          alt: "Pôster do Black Neon, Aline Bronze",
          largura: 852,
          altura: 1280,
        },
        descricao:
          "Resultado de 3 sessões em apenas 1 dia. Máquina vertical e horizontal, 45 minutos, com finalização Turbo Black.",
        preco: "R$ 200,00",
      },
      {
        nome: "Combo Flash Bronze",
        imagem: {
          src: "/imagens/servicos/combo-flash-bronze.jpg",
          alt: "Pôster do Combo Flash Bronze, Aline Bronze",
          largura: 1024,
          altura: 1280,
        },
        descricao:
          "Biquíni de fita, bronze no sol, spa de banhos deitada, clareamento de áreas, make das alças e intensificação com bronze gelado.",
        preco: "R$ 210,00",
      },
      {
        nome: "Bronze Fênix",
        imagem: {
          src: "/imagens/servicos/bronze-fenix.jpg",
          alt: "Pôster do Bronze Fênix, Aline Bronze",
          largura: 854,
          altura: 1280,
        },
        descricao:
          "O bronze mais potente da região, em 5 a 8 minutos. Cabine mais tecnológica e luxuosa, com sala exclusiva.",
        preco: "R$ 230,00",
      },
      {
        nome: "Bronzeamento a Jato",
        imagem: {
          src: "/imagens/servicos/bronzeamento-a-jato.jpg",
          alt: "Pôster do Bronzeamento a Jato, Aline Bronze",
          largura: 852,
          altura: 1280,
        },
        descricao:
          "Opção ética e saudável, com ingredientes vegetais e sem raios UV. Cor instantânea e aplicação uniforme. Atendimento a domicílio, com taxa de deslocamento a consultar.",
        preco: "R$ 230,00",
      },
      {
        nome: "Combo Bronze Neon",
        imagem: {
          src: "/imagens/servicos/combo-bronze-neon.jpg",
          alt: "Pôster do Combo Bronze Neon, Aline Bronze",
          largura: 1024,
          altura: 1280,
        },
        descricao:
          "Três tipos de bronze em uma sessão: sol, cabine de potência máxima e bronze gelado. Inclui spa de banhos deitada, clareamento de áreas e make das alças.",
        preco: "R$ 240,00",
      },
      {
        nome: "Champanhe",
        imagem: {
          src: "/imagens/servicos/champanhe.jpg",
          alt: "Pôster do Champanhe, Aline Bronze",
          largura: 852,
          altura: 1280,
        },
        descricao:
          "Rodízio completo: cabine em pé, cabine deitada e descoloração premium dos pelos. Resultado imediato, com tom dourado acetinado.",
        preco: "R$ 150,00",
      },
      {
        nome: "Marquinha Gradativa",
        imagem: {
          src: "/imagens/servicos/marquinha-gradativa.jpg",
          alt: "Pôster do Marquinha Gradativa, Aline Bronze",
          largura: 960,
          altura: 1280,
        },
        descricao:
          "Marquinha saudável é gradativa. Cada sessão é uma etapa: desenha, define, pigmenta e intensifica.",
      },
      {
        nome: "Bronze Esmufado",
        imagem: {
          src: "/imagens/servicos/bronze-esmufado.jpg",
          alt: "Bronze esmufado, Aline Bronze",
          largura: 900,
          altura: 1253,
        },
        descricao:
          "Escolha a modalidade: Bronze ao Sol ou Fotobronze. Benefício: 10% de desconto no procedimento escolhido. Você pode trazer seu próprio biquíni ou adquirir conosco o Biquíni Imita Fita por R$ 190,00. Nosso biquíni possui proteção UV, ideal para uma marquinha linda e bem definida.",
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
        imagem: {
          src: "/imagens/servicos/spa-afrodisiaco.jpg",
          alt: "Pôster do Spa Afrodisíaco, Aline Bronze",
          largura: 853,
          altura: 1280,
        },
        descricao:
          "8 passos de cuidado completo, com esfoliante afrodisíaco, mousse de canela e banho de espuma. Inclui massagem nos pés e chá gelado.",
        preco: "R$ 110,00",
      },
      {
        nome: "Spa de Capim Limão",
        imagem: {
          src: "/imagens/servicos/spa-de-capim-limao.jpg",
          alt: "Pôster do Spa de Capim Limão, Aline Bronze",
          largura: 853,
          altura: 1280,
        },
        descricao:
          "8 passos de cuidado completo, com esfoliante e mousse de capim limão e banho de espuma. Inclui massagem nos pés e chá gelado.",
        preco: "R$ 130,00",
      },
      {
        nome: "Spa de Morango",
        imagem: {
          src: "/imagens/servicos/spa-de-morango.jpg",
          alt: "Pôster do Spa de Morango, Aline Bronze",
          largura: 853,
          altura: 1280,
        },
        descricao:
          "8 passos com esfoliante e mousse de morango e banho de espuma. 60 minutos de puro relaxamento, deitada em sala aconchegante.",
        preco: "R$ 145,00",
      },
      {
        nome: "Spa de Maracujá",
        imagem: {
          src: "/imagens/servicos/spa-de-maracuja.jpg",
          alt: "Pôster do Spa de Maracujá, Aline Bronze",
          largura: 853,
          altura: 1280,
        },
        descricao:
          "8 passos com esfoliante e mousse de maracujá e banho de espuma. Inclui massagem nos pés e chá gelado.",
        preco: "R$ 170,00",
      },
      {
        nome: "Meu Dia Relax",
        imagem: {
          src: "/imagens/servicos/meu-dia-relax.jpg",
          alt: "Pôster do Meu Dia Relax, Aline Bronze",
          largura: 960,
          altura: 1280,
        },
        descricao:
          "Massagem relaxante e facial, banho de lua, banho de espuma, escalda pés, massagem nos pés e suco especial.",
        preco: "R$ 330,00",
      },
      {
        nome: "Protocolos Spa Coreano",
        descricao:
          "Head spa com terapia capilar, massagem capilar, facial, ombro e pescoço. Inclui escalda pés e massagem nos pés. Protocolo Desestressa & Desembaraça (1h) e Protocolo Me Mimei (1h20).",
        preco: "R$ 179,00 a R$ 279,00",
        imagem: {
          src: "/imagens/servicos/protocolos-spa-coreano.jpg",
          alt: "Pôster dos protocolos Spa Coreano: Me Mimei por R$ 279,00 e Desestressa & Desembaraça por R$ 179,00, Aline Bronze",
          largura: 1122,
          altura: 1402,
        },
      },
      {
        nome: "Spa Kids",
        descricao:
          "Uma experiência especial de cuidado para sua criança: hidratação corporal, esfoliação, banho de espuma, massagem nos pés nas nuvens e bandeja personalizada com produtos naturais, preparada especialmente para sua criança.",
        preco: "R$ 100,00",
        imagem: {
          src: "/imagens/servicos/spa-kids-poster.jpg",
          alt: "Pôster do Spa Kids, Aline Bronze",
          largura: 900,
          altura: 1600,
        },
      },
      {
        nome: "Decapagem Corporal",
        preco: "R$ 140,00",
        imagem: {
          src: "/imagens/servicos/decapagem-corporal.jpg",
          alt: "Pôster da decapagem corporal, Aline Bronze",
          largura: 913,
          altura: 1600,
        },
        descricao:
          "A decapagem corporal auxilia diretamente no rejuvenescimento da pele, clareando manchas causadas pela exposição solar, além de remover as células mortas e acelerar a produção de novas células.",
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
        imagem: {
          src: "/imagens/servicos/body-splash-e-perfumes.jpg",
          alt: "Pôster do Body Splash e Perfumes, Aline Bronze",
          largura: 720,
          altura: 1280,
        },
        descricao:
          "Diversas fragrâncias inspiradas nos importados mais desejados.",
      },
      {
        nome: "Kit Bronze em Casa",
        imagem: {
          src: "/imagens/servicos/kit-bronze-em-casa.jpg",
          alt: "Kit Bronze em Casa: geleia corporal iluminadora, esfoliante, ativador de bronzeado e pós-sol aloe vera, Aline Bronze Cosméticos",
          largura: 900,
          altura: 1600,
        },
        descricao:
          "Geleia iluminadora, esfoliante, ativador de bronzeado e pós-sol. Para bronzear em casa ou na praia.",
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

/** Fotos do espaço (só as fotos enviadas pela Aline aparecem no site). */
export const espaco = [
  {
    src: "/imagens/espaco-bronze-natural.jpg",
    alt: "Área externa de bronzeamento natural da Aline Bronze com espreguiçadeiras",
    legenda: "Área de bronzeamento natural",
  },
  {
    src: "/imagens/espaco-recepcao-fenix-hd.jpg",
    alt: "Recepção da Aline Bronze com poltrona creme, coluna dourada com a logo e a parede da Cabine Fênix",
    legenda: "Recepção · Cabine Fênix – Bronzeamento Premium",
  },
  {
    src: "/imagens/espaco-recepcao-cliente.jpg",
    alt: "Cliente na recepção da Aline Bronze, ao lado da coluna com a logo e da parede da Cabine Fênix",
    legenda: "Recepção · Cabine Fênix",
  },
  {
    src: "/imagens/espaco-sala-montagem.jpg",
    alt: "Sala de montagem da Aline Bronze, com espelho iluminado, cama de atendimento e iluminação dourada",
    legenda: "Sala de montagem",
  },
  {
    src: "/imagens/espaco-bem-vinda.jpg",
    alt: "Espelho oval com a frase \"Bem-vinda ao seu momento de autocuidado\" e o logo Aline Bronze, com vasos de rosas vermelhas",
    legenda: "Recepção · Bem-vinda",
  },
  {
    src: "/imagens/espaco-logo-banco.jpg",
    alt: "Logo Aline Bronze dourado na parede, com lustre e banco dourado na recepção",
    legenda: "Recepção · Logo",
  },
  {
    src: "/imagens/espaco-loja-manequim.jpg",
    alt: "Loja da Aline Bronze com arara dourada de moda praia, manequim de biquíni verde e lustre dourado",
    legenda: "Lojinha · Moda praia",
    destaque: true,
  },
  {
    src: "/imagens/espaco-corredor-spa-fototerapia.jpg",
    alt: "Corredor da Aline Bronze com portas de Spa e Fototerapia, arandela dourada e vasos de flores decorativos",
    legenda: "Corredor · Spa e Fototerapia",
  },
  {
    src: "/imagens/espaco-moda-praia-leopardo.jpg",
    alt: "Conjunto de moda praia em estampa leopardo com saída de crochê preta, em frente à parede dourada da Aline Bronze",
    legenda: "Moda praia · Estampa leopardo",
  },
  {
    src: "/imagens/espaco-moda-praia-dourado.jpg",
    alt: "Conjunto de crochê dourado de moda praia, em frente à parede dourada da Aline Bronze",
    legenda: "Moda praia · Crochê dourado",
  },
  {
    src: "/imagens/espaco-lojinha.jpg",
    alt: "Lojinha da Aline Bronze com araras de roupas coloridas, bolsas de palha, chapéu e prateleiras de produtos corporais",
    legenda: "Lojinha · Moda e acessórios",
    destaque: true,
  },
  {
    src: "/imagens/espaco-salao-prateleiras.jpg",
    alt: "Salão da Aline Bronze com prateleiras de produtos corporais, poltrona creme, tapete felpudo e vitrine de bonés e chinelos",
    legenda: "Lojinha · Produtos e cuidados",
  },
] as const;

/** Fotos da linha Aline Bronze Cosméticos (originais, sem recompressão). */
export const cosmeticos = [
  {
    src: "/imagens/cosmeticos-sabonete-liquido.jpg",
    alt: "Sabonete líquido Aline Bronze Cosméticos, 250 ml, em banho de chuveiro",
    legenda: "Sabonete líquido · 250 ml",
  },
  {
    src: "/imagens/cosmeticos-home-spray.jpg",
    alt: "Home Spray Aline Bronze Cosméticos, 200 ml, em frente à logo dourada",
    legenda: "Home Spray · 200 ml",
  },
  {
    src: "/imagens/cosmeticos-perfume-capilar.jpg",
    alt: "Perfume capilar Aline Bronze Cosméticos, 70 ml, brilho e maciez com perfume duradouro",
    legenda: "Perfume capilar · 70 ml",
  },
  {
    src: "/imagens/cosmeticos-body-splash.jpg",
    alt: "Body Splash Aline Bronze Cosméticos, 120 ml, dermatologicamente testado",
    legenda: "Body Splash · 120 ml",
  },
  {
    src: "/imagens/cosmeticos-glowskin-maracuja.jpg",
    alt: "Linha GlowSkin aroma maracujá: body splash, óleo, hidratante e sabonete líquido corporal",
    legenda: "GlowSkin · Maracujá",
  },
  {
    src: "/imagens/cosmeticos-creme-corporal.jpg",
    alt: "Creme corporal Aline Bronze Cosméticos sendo aplicado, com a marca no pote",
    legenda: "Creme corporal",
  },
  {
    src: "/imagens/cosmeticos-glowskin-morango.jpg",
    alt: "Linha GlowSkin aroma morango: body splash, óleo, hidratante e sabonete líquido corporal",
    legenda: "GlowSkin · Morango",
  },
  {
    src: "/imagens/cosmeticos-glowskin-love-spell.jpg",
    alt: "Linha GlowSkin aroma Love Spell: body splash, óleo, hidratante e sabonete líquido corporal",
    legenda: "GlowSkin · Love Spell",
  },
] as const;

/** Texto de apresentação da lojinha, mostrado sobre as fotos marcadas com `destaque`. */
export const espacoDestaque = {
  titulo: "ALINE BRONZE | Beleza & Lifestyle",
  linhas: [
    "Muito mais que um espaço de beleza!",
    "Aqui você encontra moda praia, lingerie, baby dolls, moda fitness, óculos, acessórios e produtos corporais.",
    "Seu cantinho de beleza, autocuidado e estilo em um só lugar!",
  ],
} as const;

export const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Espaço", href: "#espaco" },
  { label: "Curso", href: "#curso" },
  { label: "Horários", href: "#horarios" },
  { label: "Contato", href: "#contato" },
] as const;

/**
 * Trabalhos realizados (portfólio), sem preço.
 * Para incluir uma foto depois, troque `imagem: null` por `{ src, alt, largura, altura }`.
 */
export type Trabalho = { nome: string; descricao?: string; imagem: Imagem | null };
export const trabalhos: Trabalho[] = [
  { nome: "Spa Gestante", imagem: { src: "/imagens/spa.gestante.jpg.jpeg", alt: "Spa Gestante — Aline Bronze", largura: 738, altura: 935 } },
  {
    nome: "Biquíni de fita ou de tecido",
    imagem: {
      src: "/imagens/trabalho-biquini-fita-tecido.jpg",
      alt: "Arte comparando biquíni de fita e biquíni de tecido no bronzeamento, Aline Bronze",
      largura: 1136,
      altura: 1385,
    },
  },
];

export type SessaoAvulsa = { nome: string; preco: string };

/** Sessões avulsas (valor único), na ordem da tabela da cliente. */
export const sessoesAvulsas: SessaoAvulsa[] = [
  { nome: "Massagem Relaxante", preco: "R$ 160,00" },
  { nome: "Quiropraxia – Ajustes Clínicos", preco: "R$ 250,00" },
  { nome: "Liberação Miofascial", preco: "R$ 169,00" },
  { nome: "Ventosaterapia", preco: "R$ 150,00" },
  { nome: "Drenagem Linfática", preco: "R$ 150,00" },
  { nome: "Massagem Craniocervical", preco: "R$ 180,00" },
  { nome: "Combo de Técnicas", preco: "R$ 215,00" },
  { nome: "Escalda Pés e Reflexologia Podal", preco: "R$ 139,00" },
];

export const mensagens = {
  avulsa: (sessao: string, preco: string) =>
    `Olá, Aline! Vim pelo site e gostaria de agendar a sessão avulsa *${sessao}* (${preco}).`,
  agendar: "Olá, Aline! Vim pelo site e gostaria de agendar um horário.",
  agendarServico: (servico: string) =>
    `Olá, Aline! Vim pelo site e gostaria de agendar *${servico}*.`,
  consulta: (servico: string) =>
    `Olá, Aline! Gostaria de saber o valor de *${servico}*.`,
  curso:
    "Olá, Aline! Tenho interesse no curso de bronzeamento. Pode me passar as informações?",
};
