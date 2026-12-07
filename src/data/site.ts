import { images, type SiteImage } from "./images";

// Conteúdo da demo. Fontes: apresentação comercial em PDF e site oficial
// (jsmontagem.com.br). Onde as duas fontes divergem, o dado fica desligado
// (`pending`) e registrado em PROJECT_JS.md, seção de pendências.

export const nav = [
  { href: "#sobre", label: "Sobre" },
  { href: "#atuacao", label: "Atuação" },
  { href: "#competencias", label: "Competências" },
  { href: "#estrutura", label: "Estrutura" },
  { href: "#contato", label: "Contato" },
];

export const hero = {
  eyebrow: "JS Montagem e Manutenção · On-Offshore",
  headline: ["Construímos estruturas.", "Sustentamos operações."],
  subheadline:
    "Soluções em fabricação, montagem e manutenção para os setores naval, offshore, industrial e civil.",
  // Fotografia principal: asset conceitual KV01, com recorte vertical no mobile.
  image: images.kvHero,
  sources: {
    desktop: [
      { src: "/img/kv01_hero-1200.webp", width: 1200 },
      { src: "/img/kv01_hero-2400.webp", width: 2400 },
    ],
    mobile: "/img/kv01_hero-mobile-1200.webp",
  },
  // Registro real em destaque discreto: fotografia do material da JS, restaurada.
  record: { image: images.hero, label: "Registro de fabricação", href: "#estrutura", cta: "Ver estrutura" },
  place: "Rio de Janeiro, RJ",
  coordinates: "22°54′S · 43°12′W",
  // Take 01 (04_MOTION/Hero_Final). Só no desktop; no mobile fica a fotografia.
  video: {
    mp4: "/hero/take01-offshore-human-view.mp4" as string | null,
    webm: null as string | null,
    mobileMp4: null as string | null,
    conceptual: true,
  },
};

export const about = {
  title: "Uma operação completa, da fabricação à manutenção.",
  text: "Com sede no Rio de Janeiro, a JS reúne caldeiraria, soldagem, tubulação, pintura e inspeção para atender embarcações, plantas industriais e obras civis.",
  image: images.about,
  facts: [
    { label: "Sede", value: "Rio de Janeiro, RJ" },
    { label: "Escopo", value: "Fabricação, montagem e manutenção" },
    { label: "Setores", value: "Naval, offshore, industrial e civil" },
    { label: "Atendimento", value: "Emergência 24 horas" },
  ],
  values: [
    {
      title: "Segurança",
      text: "Produtividade e conhecimento técnico dentro dos mais altos padrões de segurança.",
    },
    {
      title: "Iniciativa",
      text: "Responsabilidade social e estímulo ao mérito e ao crescimento de cada colaborador.",
    },
    {
      title: "Foco no cliente",
      text: "Atenção à satisfação do cliente e à qualidade dos serviços.",
    },
  ],
};

export type Segment = { id: string; title: string; short: string; text: string; scope: string[]; image: SiteImage };

export const segments = {
  title: ["Diferentes ambientes.", "Uma mesma capacidade de execução."],
  items: [
    {
      id: "naval",
      title: "Naval & Offshore",
      short: "Naval & Offshore",
      text: "Manutenção, reparo e fabricação para embarcações e unidades offshore.",
      scope: ["Tubulações e válvulas", "Estruturas e olhais de içamento", "Dutos de HVAC e isolamento", "Cestas e caixas metálicas"],
      image: images.kvOffshore,
    },
    {
      id: "industrial",
      title: "Industrial",
      short: "Industrial",
      text: "Fabricação e montagem de sistemas para plantas industriais.",
      scope: ["Linhas, redes e spools", "Tanques, silos e vasos de pressão", "Skids de gases", "Esteiras transportadoras"],
      image: images.industrial,
    },
    {
      id: "civil",
      title: "Civil & Estruturas Metálicas",
      short: "Civil",
      text: "Estruturas metálicas para galpões, pontes e construção modular.",
      scope: ["Galpões e construção modular", "Pontes, viadutos e passarelas", "Escadas e mezaninos", "Estruturas pesadas"],
      image: images.civil,
    },
  ] as Segment[],
};

export type Capability = { title: string; summary: string; items: string[] };

export const capabilities = {
  title: "Competência técnica em cada etapa.",
  intro: "Oito frentes de trabalho que cobrem o ciclo completo de um serviço.",
  image: images.kvWelding,
  groups: [
    {
      title: "Caldeiraria e estruturas metálicas",
      summary: "Fabricação, instalação e manutenção.",
      items: [
        "Estruturas, pontes, passarelas, escadas e mezaninos",
        "Tanques de fluidos em aço carbono e aço inox",
        "Silos, vasos e tanques de pressão",
        "Skids, cestas e caixas metálicas",
        "Dispositivos de içamento, como spreader bars e olhais",
      ],
    },
    {
      title: "Soldagem especializada",
      summary: "Processos e ligas para serviços críticos.",
      items: [
        "Eletrodo revestido, TIG, MIG e MAG",
        "Soldagem na posição 6G",
        "Aços duplex e super duplex",
        "Soldadores qualificados em ligas comuns e especiais",
      ],
    },
    {
      title: "Tubulações e sistemas industriais",
      summary: "Linhas de baixa e alta pressão.",
      items: [
        "Montagem de redes, linhas e spools",
        "Tubulações de água salgada, óleo e outros fluidos",
        "Tubulações em aço 4130 de alta pressão para serviço com H2S",
        "Tubulações de thrusters e stand pipe manifold",
        "Instalação, manutenção e substituição de válvulas",
      ],
    },
    {
      title: "Manutenção e montagem",
      summary: "Em campo, a bordo e em planta.",
      items: [
        "Montagem industrial",
        "Tanques de armazenamento e processamento",
        "Vigas de moon pool, estrutura de helideck e módulos de acomodação",
        "Esteiras transportadoras: fornecimento, instalação e manutenção",
        "Remoção de estruturas, reparo de âncoras e substituição de defensas",
      ],
    },
    {
      title: "Pintura e proteção de superfícies",
      summary: "Aplicação com procedimento e laudo.",
      items: [
        "Procedimento de pintura definido para cada serviço",
        "Trabalho acompanhado por inspetores",
        "Emissão de laudo",
      ],
    },
    {
      title: "Inspeção e controle de qualidade",
      summary: "Ensaios não destrutivos em solda.",
      items: [
        "Inspeção de soldagem",
        "Ensaio visual e líquido penetrante",
        "Partículas magnéticas e ultrassom",
        "Inspetores qualificados em ensaios não destrutivos",
      ],
    },
    {
      title: "Isolamento térmico e HVAC",
      summary: "Para aplicações navais e industriais.",
      items: [
        "Isolamento em fibra cerâmica, lã de rocha e lã de vidro",
        "Proteção mecânica em alumínio, aço galvanizado, inox ou tecido",
        "Dutos de HVAC em inox e galvanizado",
        "Fabricação e instalação",
      ],
    },
    {
      title: "Mão de obra especializada",
      summary: "Equipes técnicas e de engenharia.",
      items: [
        "Engenheiros mecânicos, civis, de segurança e ambientais",
        "Projetistas e gerentes de planejamento",
        "Soldadores, caldeireiros e encanadores",
        "Instrumentistas e mecânicos de manutenção",
        "Alpinistas industriais, isoladores térmicos e montadores de andaimes",
      ],
    },
  ] as Capability[],
  // Serviço de terceiros, identificado como tal.
  partnerNote:
    "Usinagem convencional e não convencional (torneamento, fresamento, furação e aplainamento) é realizada em parceria.",
  // Normas e qualificações citadas no PDF. Só exibir depois de validar a
  // vigência com a JS. Não transformar em selo.
  pendingStandards: [
    "NORSOK M-501, sistemas 1 e 7 (pintura)",
    "ISO 12944:2018 (pintura)",
    "SNQS/ABENDI (inspetores de END)",
    "IRATA N1, N2 e N3 (alpinismo industrial)",
  ],
};

export const infrastructure = {
  title: "Estrutura para grandes desafios.",
  text: "Instalações de fabricação e uma base de apoio a operações portuárias sustentam a execução dentro e fora da oficina.",
  image: images.infrastructure,
  facilities: [
    { title: "Fabricação e pintura", text: "Galpão para fabricação de pequeno e médio porte, com área de pintura." },
    { title: "Caldeiraria pesada", text: "Galpão dedicado à fabricação de caldeiraria pesada." },
    { title: "Apoio a port call", text: "Base de apoio para atendimento a embarcações em escala." },
  ],
  equipment: ["Ponte rolante", "Cabine de pintura", "Frota própria para transporte de material"],
  // PDF e site oficial divergem em quantidade de galpões, áreas e endereços.
  // Preencher e ligar somente após validação comercial.
  metrics: {
    enabled: false,
    items: [] as { value: string; label: string }[],
  },
};

export type Project = { category: string; image: SiteImage };

export const projects = {
  title: "Registros de execução",
  text: "Uma seleção de trabalhos em diferentes frentes.",
  // Sem nome de projeto, cliente, data ou resultado até validação.
  items: [
    { category: "Tubulações e isolamento", image: images.projectTubulacoes },
    { category: "Spools e inspeção", image: images.projectSpool },
    { category: "Manutenção naval", image: images.projectNaval },
    { category: "Estruturas metálicas", image: images.projectEstrutura },
  ] as Project[],
};

// Faixa de clientes e parceiros. Só entra marca com relação e autorização
// de uso confirmadas. Com a lista vazia, a faixa não é publicada; em
// desenvolvimento local ela aparece com espaços vazios para avaliar o layout.
export const clients = {
  title: "Clientes e parceiros",
  items: [] as { name: string; logo: string }[],
  placeholderSlots: 6,
};

export const closing = {
  headline: "Vamos conversar sobre a sua operação.",
  contactName: "Uederson Silva",
  phoneLabel: "+55 21 98223-7219",
  phoneHref: "tel:+5521982237219",
  whatsappHref: "https://wa.me/5521982237219",
  email: "comercial@jsmontagem.com.br",
  company: "JS Montagem e Manutenção On-Offshore",
  credit: "Creative Direction & Digital Experience by AERA®",
  preview: "Concept Preview 2027",
  disclaimer: "Demonstração conceitual. Conteúdo sujeito a validação.",
};
