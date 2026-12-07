import { images, type SiteImage } from "./images";

// Todo o conteúdo da demo. Nada aqui foi inventado: os itens vêm do PDF
// institucional (p. 3 a 7 e legendas das p. 9 a 30). Métricas, clientes e
// certificações ficam fora até validação comercial.

export const brand = {
  name: "JS Montagem e Manutenção",
  suffix: "On-Offshore",
  preview: "Concept Preview 2027",
  signature: "JS × AERA",
};

export const hero = {
  headline: ["Construímos estruturas.", "Sustentamos operações."],
  support:
    "Fabricação, montagem e manutenção para os setores naval, industrial e civil.",
  poster: "/img/hero-poster.webp",
  posterMobile: "/img/hero-poster-mobile.webp",
  posterImage: images.hero,
  // Filme de 12 a 15 s, sem áudio. Coloque os arquivos em /public/hero e
  // preencha os caminhos. Com tudo null, a hero usa só o pôster.
  video: {
    mp4: null as string | null, // ex.: "/hero/hero-desktop.mp4"
    webm: null as string | null, // ex.: "/hero/hero-desktop.webm"
    mobileMp4: null as string | null, // ex.: "/hero/hero-mobile.mp4"
    conceptual: true, // o filme usa KVs gerados: exibe o aviso de ilustrativo
  },
};

export type Segment = {
  id: string;
  title: string;
  text: string;
  image: SiteImage;
};

export const segments: Segment[] = [
  {
    id: "naval",
    title: "Naval & Offshore",
    text: "Manutenção e reparo em embarcações e unidades offshore: tubulações, estruturas, olhais de içamento e dutos de HVAC.",
    image: images.naval,
  },
  {
    id: "industrial",
    title: "Industrial",
    text: "Fabricação e montagem de linhas, spools, skids, tanques e vasos de pressão, com isolamento térmico e inspeção de solda.",
    image: images.industrial,
  },
  {
    id: "civil",
    title: "Civil",
    text: "Estruturas metálicas para galpões, pontes, passarelas, escadas e mezaninos.",
    image: images.civil,
  },
];

export const capabilities = {
  title: "Estrutura para grandes desafios.",
  intro:
    "Fabricação, montagem e manutenção reunidas em uma mesma operação.",
  image: images.inspecao,
  columns: [
    {
      title: "Fabricação",
      items: [
        "Caldeiraria",
        "Spools e tubulações de baixa e alta pressão",
        "Tanques, silos e vasos de pressão",
        "Skids, cestas e caixas metálicas",
        "Dispositivos de içamento",
      ],
    },
    {
      title: "Montagem",
      items: [
        "Redes, linhas e válvulas",
        "Estruturas, pontes e passarelas",
        "Dutos de HVAC em inox e galvanizado",
        "Isolamento térmico e proteção mecânica",
        "Esteiras transportadoras",
      ],
    },
    {
      title: "Manutenção",
      items: [
        "Reparos em estruturas navais",
        "Substituição de válvulas e olhais",
        "Reparo e limpeza de âncoras",
        "Escadas e acessos",
        "Esteiras transportadoras",
      ],
    },
  ],
  support: ["Solda", "Pintura", "Inspeção de solda", "Usinagem em parceria"],
  // Números de infraestrutura: PDF e site divergem. Manter desligado até
  // validação comercial. Preencher `items` e ligar `enabled` na V02.
  metrics: {
    enabled: false,
    items: [] as { value: string; label: string }[],
  },
};

export type RecordGroup = {
  id: string;
  title: string;
  text: string;
  images: SiteImage[];
};

export const records = {
  title: "Registros de serviços",
  notice: "Imagens do material institucional. Contexto a confirmar.",
  groups: [
    {
      id: "tubulacoes",
      title: "Tubulações e spools",
      text: "Montagem de redes, linhas e spools, com isolamento térmico e proteção mecânica.",
      images: [images.redeTubulacoes, images.inspecaoTubulacao, images.isolamento],
    },
    {
      id: "naval",
      title: "Manutenção naval",
      text: "Reparos e substituições em estruturas de embarcações.",
      images: [images.manutencaoEstrutura, images.componente],
    },
    {
      id: "estruturas",
      title: "Estruturas metálicas",
      text: "Estruturas pesadas, vigas e chapas para obras industriais e civis.",
      images: [images.viga, images.chapas],
    },
  ] as RecordGroup[],
};

export const closing = {
  headline: "Uma nova perspectiva para a força da JS.",
  credit: "AERA®",
  creditLine: "Creative Strategy & Digital Experiences",
  disclaimer:
    "Demonstração conceitual. Conteúdo sujeito a validação. Não destinado à publicação comercial.",
};
