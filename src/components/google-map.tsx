import { contactChannels, hotel } from "@/content/site";

/** Embeds Google Maps without an API key. Uses confirmed coordinates when available, otherwise a search for the village only (a hotel-name search matched a wrong place). */
export function GoogleMap({ className }: { className?: string }) {
  const coords = contactChannels.coordinates;
  const query = coords
    ? `${coords.latitude},${coords.longitude}`
    : `${hotel.village}, ${hotel.district}, ${hotel.country}`;
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=${coords ? 16 : 14}&output=embed`;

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
