import { imgSrc, imgSrcSet, type SiteImage } from "@/data/images";

type Props = {
  image: SiteImage;
  sizes: string;
  className?: string;
  eager?: boolean;
};

/* Imagem que cobre o contêiner pai (que deve ser relative e recortar).
   Imagens conceituais recebem o aviso de ilustrativa. */
export function Photo({ image, sizes, className = "", eager }: Props) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imgSrc(image)}
        srcSet={imgSrcSet(image)}
        sizes={sizes}
        alt={image.alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        style={image.focus ? { objectPosition: image.focus } : undefined}
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
      />
      {image.kind === "conceitual" ? (
        <span className="label absolute bottom-3 left-3 bg-white/90 px-2 py-1 text-[11px] text-foreground">
          Imagem ilustrativa
        </span>
      ) : null}
    </>
  );
}
