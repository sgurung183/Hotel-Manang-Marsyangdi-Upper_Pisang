import Image from "next/image";
import { PlaceholderImage } from "@/components/placeholder-image";

export function PageHero({
  kicker,
  title,
  lede,
  imageLabel,
  image,
  imageAlt,
}: {
  kicker: string;
  title: string;
  lede: string;
  imageLabel: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-copy">
        <p className="section-kicker">{kicker}</p>
        <h1>{title}</h1>
        <p>{lede}</p>
      </div>
      {image ? (
        <div className="page-hero-art placeholder-frame">
          <Image src={image} alt={imageAlt ?? ""} fill priority sizes="(max-width: 900px) 100vw, 50vw" className="photo" />
        </div>
      ) : (
        <PlaceholderImage label={imageLabel} className="page-hero-art">
          <div className="hero-sun" />
          <div className="mountain mountain-back" />
          <div className="mountain mountain-mid" />
          <div className="mountain mountain-front" />
        </PlaceholderImage>
      )}
    </section>
  );
}
