import manifest from "@/content/image-manifest.json";

/**
 * Static-export image loader. Next's runtime optimizer is unavailable on static hosting, so
 * responsive WebP variants are precompressed by scripts/build-images.py, which also writes
 * the manifest of widths that exist for each image (variants are never upscaled).
 */
const widthsBySlug: Record<string, number[]> = manifest;

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const match = /^\/images\/(.+)\.webp$/.exec(src);
  const widths = match ? widthsBySlug[match[1]] : undefined;
  if (!match || !widths) {
    return src;
  }
  const target = widths.find((candidate) => candidate >= width) ?? widths[widths.length - 1];
  return `/images/${match[1]}-${target}.webp`;
}
