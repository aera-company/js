// Manifesto de imagens. Controle interno: nada daqui aparece na interface,
// exceto o aviso "Imagem ilustrativa" das imagens de kind "conceitual".
// Situação de cada asset: ver ASSET_STATUS.md na raiz do projeto.
//
// Para trocar um asset provisório pelo final, gere os dois arquivos
// /public/img/<file>-800.webp e <file>-1600.webp com o mesmo nome, ou
// aponte `file` para o novo nome. O layout não precisa mudar.

export type ImageKind = "documental" | "conceitual";

export type SiteImage = {
  file: string; // base do nome em /public/img, sem sufixo de largura
  alt: string;
  kind: ImageKind;
  source: string; // origem, só para controle interno
  focus?: string; // object-position do recorte
};

const doc = (file: string, source: string, alt: string, focus?: string): SiteImage => ({
  file,
  alt,
  kind: "documental",
  source,
  focus,
});

export const images = {
  hero: doc("p24_estruturas_fabricadas", "PDF p. 24, restaurada no Magnific (Precision 4x)", "Estruturas metálicas pintadas, alinhadas em um galpão de fabricação", "50% 60%"),
  about: doc("p28_fabricacao_metalica", "PDF p. 28", "Calandra conformando chapa de aço em oficina"),
  naval: doc("p17_manutencao_naval", "PDF p. 17", "Profissional com EPI trabalhando em abertura no casco de uma embarcação"),
  industrial: doc("p12_spool_fabricado", "PDF p. 12, restaurada no Magnific (Precision 2x)", "Spool de tubulação com flanges sobre cavaletes em oficina"),
  civil: doc("p25_estrutura_galpao", "PDF p. 25", "Treliças metálicas de cobertura vistas de baixo"),
  capabilities: doc("p30_inspecao_soldagem", "PDF p. 30", "Inspeção de solda em tubo com equipamento de medição"),
  infrastructure: doc("p23_viga_metalica", "PDF p. 23", "Viga metálica de grande comprimento em galpão de fabricação", "50% 55%"),
  projectTubulacoes: doc("p10_rede_tubulacoes", "PDF p. 10", "Rede de tubulações isoladas instalada junto ao teto"),
  projectSpool: doc("p30_inspecao_tubulacao", "PDF p. 30", "Spool com flanges durante ensaio com líquido penetrante"),
  projectNaval: doc("p17_manutencao_estrutura", "PDF p. 17", "Equipe em manutenção de estrutura de convés"),
  projectEstrutura: doc("p16_remocao_estrutura", "PDF p. 16", "Estrutura metálica treliçada sendo movimentada sobre a água com guindaste"),
} satisfies Record<string, SiteImage>;

export const imgSrc = (img: SiteImage, w: 800 | 1600 = 1600) =>
  `/img/${img.file}-${w}.webp`;

export const imgSrcSet = (img: SiteImage) =>
  `${imgSrc(img, 800)} 800w, ${imgSrc(img, 1600)} 1600w`;
