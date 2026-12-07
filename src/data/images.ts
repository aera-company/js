// Manifesto de imagens da landing.
// kind "documental": registro extraído do PDF institucional, contexto a confirmar.
// kind "conceitual": imagem gerada, apenas ilustrativa (nenhuma na V01).
// Os arquivos em /public/img são derivados de 03_ASSETS/Preprocessed.
// Para a V02, troque `file` pela versão aprovada em 03_ASSETS/Final_Selected.

export type ImageKind = "documental" | "conceitual";

export type SiteImage = {
  file: string; // base do nome em /public/img, sem sufixo de largura
  alt: string;
  kind: ImageKind;
  pdfPage?: number;
  ratio: number; // largura / altura do arquivo derivado
};

const doc = (
  file: string,
  pdfPage: number,
  ratio: number,
  alt: string,
): SiteImage => ({ file, alt, kind: "documental", pdfPage, ratio });

export const images = {
  hero: doc("p24_estruturas_fabricadas", 24, 1652 / 828, "Estruturas metálicas pintadas, alinhadas em um galpão de fabricação"),
  naval: doc("p17_manutencao_naval", 17, 4 / 3, "Profissional com EPI trabalhando em abertura no casco de uma embarcação"),
  industrial: doc("p12_spool_fabricado", 12, 1657 / 970, "Spool de tubulação com flanges sobre cavaletes em oficina"),
  civil: doc("p25_estrutura_galpao", 25, 1650 / 932, "Treliças metálicas de cobertura vistas de baixo"),
  inspecao: doc("p30_inspecao_soldagem", 30, 1920 / 1279, "Inspeção de solda em tubo com equipamento de medição"),
  redeTubulacoes: doc("p10_rede_tubulacoes", 10, 1920 / 935, "Rede de tubulações isoladas instalada junto ao teto"),
  inspecaoTubulacao: doc("p30_inspecao_tubulacao", 30, 1920 / 1463, "Spool com flanges durante ensaio com líquido penetrante"),
  isolamento: doc("p09_isolamento_termico", 9, 1440 / 1920, "Curva de tubulação com isolamento térmico e proteção metálica"),
  manutencaoEstrutura: doc("p17_manutencao_estrutura", 17, 1655 / 924, "Equipe em manutenção de estrutura de convés"),
  componente: doc("p28_componente_metalico", 28, 1920 / 1594, "Componente metálico de grande porte em fabricação"),
  viga: doc("p23_viga_metalica", 23, 1920 / 1235, "Viga metálica de grande comprimento em galpão"),
  chapas: doc("p23_chapas_aco", 23, 1646 / 1098, "Chapas de aço cortadas e empilhadas"),
} satisfies Record<string, SiteImage>;

export const imgSrc = (img: SiteImage, w: 800 | 1600 = 1600) =>
  `/img/${img.file}-${w}.webp`;

export const imgSrcSet = (img: SiteImage) =>
  `${imgSrc(img, 800)} 800w, ${imgSrc(img, 1600)} 1600w`;

export const imageNote = (img: SiteImage) =>
  img.kind === "conceitual"
    ? "Imagem conceitual, ilustrativa"
    : `Material institucional${img.pdfPage ? ` · p. ${img.pdfPage}` : ""}`;
