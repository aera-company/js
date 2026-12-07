import { imageNote, imgSrc, imgSrcSet, type SiteImage } from "@/data/images";

type Props = {
  image: SiteImage;
  sizes: string;
  className?: string; // define proporção e raio no contêiner
  note?: boolean; // mostra a origem da imagem sobre a foto
  eager?: boolean;
};

/* Foto com origem identificada. O contêiner recorta; a imagem cobre. */
export function Photo({ image, sizes, className = "", note = true, eager }: Props) {
  return (
    <figure className={`relative overflow-hidden bg-steel/40 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imgSrc(image)}
        srcSet={imgSrcSet(image)}
        sizes={sizes}
        alt={image.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {note ? (
        <figcaption className="label absolute bottom-3 left-3 rounded-full bg-navy/70 px-3 py-1.5 text-[11px] text-white backdrop-blur-sm">
          {imageNote(image)}
        </figcaption>
      ) : null}
    </figure>
  );
}
