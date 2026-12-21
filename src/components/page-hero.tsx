import Image from "next/image";
import { PlaceholderImage } from "@/components/placeholder-image";

export function PageHero({
  kicker,
  title,
  lede,
  children,
  imageLabel,
  image,
  imageAlt,
  imagePosition,
  fitViewport,
}: {
  kicker: string;
  title: string;
  /** One paragraph, or several. */
  lede: string | string[];
  /** Optional extra content under the lede, e.g. a feature list. */
  children?: React.ReactNode;
  imageLabel: string;
  image?: string;
  imageAlt?: string;
  /** CSS object-position, for portrait photos that need a specific crop. */
  imagePosition?: string;
  /** On desktop, size the whole hero to the viewport below the header so all of it is visible. */
  fitViewport?: boolean;
}) {
  return (
    <section className={`page-hero ${fitViewport ? "page-hero-fit" : ""}`}>
      <div className="page-hero-copy">
        <p className="section-kicker">{kicker}</p>
        <h1>{title}</h1>
        {(Array.isArray(lede) ? lede : [lede]).map((paragraph) => (
          <p key={paragraph} className="page-hero-lede">
            {paragraph}
          </p>
        ))}
        {children}
      </div>
      {image ? (
        <div className="page-hero-art placeholder-frame">
          <Image src={image} alt={imageAlt ?? ""} fill priority sizes="(max-width: 900px) 100vw, 50vw" className="photo" style={imagePosition ? { objectPosition: imagePosition } : undefined} />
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
