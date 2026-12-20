import { contactChannels, hotel } from "@/content/site";

/** Embeds Google Maps without an API key. Uses confirmed coordinates when available, otherwise a place search. */
export function GoogleMap({ className }: { className?: string }) {
  const coords = contactChannels.coordinates;
  const query = coords
    ? `${coords.latitude},${coords.longitude}`
    : `${hotel.name}, ${hotel.village}, ${hotel.district}, ${hotel.country}`;
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed`;

  return (
    <div className={`map-embed ${className ?? ""}`}>
      <iframe
        src={src}
        title={`Map showing ${hotel.name} in ${hotel.village}, ${hotel.district}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
