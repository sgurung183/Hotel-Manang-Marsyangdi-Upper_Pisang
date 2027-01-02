"use client";

import { useState } from "react";
import { contactChannels, hotel } from "@/content/site";
import { PinIcon } from "@/components/icons";

/** Embeds Google Maps without an API key. Uses confirmed coordinates when available, otherwise a search for the village only (a hotel-name search matched a wrong place).
 * The map loads only after a tap, so Google's scripts do not slow the page down on weak mobile connections. */
export function GoogleMap({ className }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);
  const coords = contactChannels.coordinates;
  const query = coords
    ? `${coords.latitude},${coords.longitude}`
    : `${hotel.village}, ${hotel.district}, ${hotel.country}`;
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=${coords ? 16 : 14}&output=embed`;

  return (
    <div className={`map-embed ${className ?? ""}`}>
      {loaded ? (
        <iframe
          src={src}
          title={`Map showing ${hotel.name} in ${hotel.village}, ${hotel.district}`}
          referrerPolicy="strict-origin-when-cross-origin"
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          allowFullScreen
        />
      ) : (
        <button type="button" className="map-load" onClick={() => setLoaded(true)}>
          <PinIcon />
          <strong>Show the map</strong>
          <span>
            {hotel.village}, {hotel.district}
          </span>
        </button>
      )}
    </div>
  );
}