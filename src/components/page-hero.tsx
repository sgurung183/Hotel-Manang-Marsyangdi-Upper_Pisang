import Image from "next/image";
import type { Photo } from "@/content/photos";

export function PageHero({
  kicker,
  title,
  lede,
  children,
  photo,
  imagePosition,
  fitViewport,
}: {
  kicker: string;
  title: string;
  /** One paragraph, or several. */
  lede: string | string[];
  /** Optional extra content under the lede, e.g. a feature list. */
  children?: React.ReactNode;
  photo: Photo;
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
      <div className="page-hero-art placeholder-frame">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          preload
          sizes="(max-width: 900px) 100vw, 50vw"
          className="photo"
          style={{ objectPosition: imagePosition ?? photo.position }}
        />
      </div>
    </section>
  );
}
