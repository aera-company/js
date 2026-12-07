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
  xl?: boolean; // tem também a versão de 2400 px, para fotos de largura total
};

const doc = (file: string, source: string, alt: string, focus?: string): SiteImage => ({
  file,
  alt,
  kind: "documental",
  source,
  focus,
});

const concept = (file: string, source: string, alt: string, focus?: string): SiteImage => ({
  file,
  alt,
  kind: "conceitual",
  source,
  focus,
});

export const images = {
  hero: doc("p24_estruturas_fabricadas", "PDF p. 24, restaurada no Magnific (Precision 4x)", "Estruturas metálicas pintadas, alinhadas em um galpão de fabricação", "50% 60%"),
  about: doc("p28_fabricacao_metalica", "PDF p. 28", "Calandra conformando chapa de aço em oficina"),
  naval: doc("p17_manutencao_naval", "PDF p. 17, restaurada no Magnific (Precision 2x)", "Profissional com EPI trabalhando em abertura no casco de uma embarcação"),
  industrial: doc("p12_spool_fabricado", "PDF p. 12, restaurada no Magnific (Precision 2x)", "Spool de tubulação com flanges sobre cavaletes em oficina"),
  civil: doc("p25_estrutura_galpao", "PDF p. 25, restaurada no Magnific (Precision 4x)", "Treliças metálicas de cobertura vistas de baixo"),
  infrastructure: { ...doc("p23_viga_metalica", "PDF p. 23, restaurada no Magnific (Precision 4x)", "Viga metálica de grande comprimento em galpão de fabricação", "50% 55%"), xl: true },
  projectTubulacoes: doc("p10_rede_tubulacoes", "PDF p. 10, restaurada no Magnific (Precision 2x)", "Rede de tubulações isoladas instalada junto ao teto"),
  projectSpool: doc("p30_inspecao_tubulacao", "PDF p. 30, restaurada no Magnific (Precision 4x)", "Spool com flanges durante ensaio com líquido penetrante"),
  projectNaval: doc("p17_manutencao_naval", "PDF p. 17, restaurada no Magnific (Precision 2x)", "Profissional com EPI trabalhando em abertura no casco de uma embarcação"),
  projectEstrutura: doc("p16_remocao_estrutura", "PDF p. 16, restaurada no Magnific (Precision 2x)", "Estrutura metálica treliçada sendo movimentada sobre a água com guindaste"),
  // Conceituais (03_ASSETS/AI_Conceptual). Representam segmentos, nunca
  // operação real da JS. Recebem o aviso "Imagem ilustrativa".
  kvHero: concept("kv01_hero", "Magnific, KV01 Human & Industry", "Profissional com EPI no convés de uma embarcação de apoio, olhando uma plataforma offshore no horizonte"),
  kvOffshore: concept("kv05_offshore_context", "Magnific, KV05 Offshore Context", "Embarcação de apoio próxima a uma plataforma offshore em mar calmo"),
  kvWelding: concept("kv03_technical_precision", "Magnific, KV03 Technical Precision", "Soldador com máscara e luvas executando solda TIG em tubo de aço inox"),
} satisfies Record<string, SiteImage>;

export const imgSrc = (img: SiteImage, w: 800 | 1600 | 2400 = 1600) =>
  `/img/${img.file}-${w}.webp`;

export const imgSrcSet = (img: SiteImage) =>
  `${imgSrc(img, 800)} 800w, ${imgSrc(img, 1600)} 1600w${img.xl ? `, ${imgSrc(img, 2400)} 2400w` : ""}`;
