/**
 * Typed catalogue of every published photograph. Files are generated from the masters in
 * images-webp/ by scripts/build-images.py; `src` is the base path and src/lib/image-loader.ts
 * picks the responsive variant. Alt text describes only what is visible: no facilities,
 * room features, prices or mountain names are inferred.
 *
 * `hotel-garden-portrait-with-manager.webp` is deliberately absent: it shows a person, and it
 * stays unpublished until the hotel confirms permission.
 */
export const galleryCategories = [
  "Rooms & Cottages",
  "Dining & Food",
  "Hotel & Gardens",
  "Mountain Views",
  "Winter",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type Photo = {
  /** Base path; the image loader appends the width. */
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Short caption shown in the lightbox. */
  caption: string;
  categories: GalleryCategory[];
  /** CSS object-position when the photo is shown in a fixed-shape frame. */
  position?: string;
};

function photo(
  slug: string,
  width: number,
  height: number,
  caption: string,
  alt: string,
  categories: GalleryCategory[],
  position?: string,
): Photo {
  return { src: `/images/${slug}.webp`, width, height, caption, alt, categories, position };
}

export const photos = {
  gardenPrayerFlags: photo(
    "garden-prayer-flags", 1448, 1086,
    "Garden flowers, prayer flags and snow-capped peaks",
    "Yellow and pink flowers in the hotel garden in front of a colourful wooden building, prayer flags and a snow-covered Himalayan peak.",
    ["Hotel & Gardens", "Mountain Views"],
    "40% 30%",
  ),
  goldenPeaks: photo(
    "golden-peaks-stone-lodge", 1448, 1086,
    "Golden light on snow-capped peaks above the stone lodge",
    "Golden light on snow-capped peaks above the stone lodge.",
    ["Mountain Views", "Winter"],
  ),
  alpineValley: photo(
    "alpine-valley-glacial-peaks", 1448, 1086,
    "Snowy valley beneath glacial peaks",
    "Snow-covered ground and a stone lodge below forested slopes and glacial mountains, with a moon in the sky.",
    ["Mountain Views", "Winter"],
  ),
  prayerFlagsSnowy: photo(
    "prayer-flags-snowy-peaks", 1448, 1086,
    "Prayer flags and snow-capped peaks",
    "Colourful traditional buildings and prayer flags below snow-capped peaks in Upper Pisang.",
    ["Mountain Views", "Winter"],
  ),
  snowyGuesthouse: photo(
    "snowy-guesthouse-panorama", 1448, 1086,
    "Snowy terrace with a view of the mountains",
    "Himalayan mountains overlooking the snow-covered terrace of the hotel, with prayer flags and colourful wooden railings.",
    ["Mountain Views", "Winter", "Hotel & Gardens"],
  ),
  snowyHillside: photo(
    "snowy-hillside-village", 1448, 1086,
    "Upper Pisang village and colourful cabins under light snow",
    "Upper Pisang village and colourful cabins on the hillside under light snow.",
    ["Winter", "Hotel & Gardens"],
  ),
  snowyCabins: photo(
    "snowy-village-cabins", 1086, 1448,
    "Colourful cabins in the snow",
    "Colourful wooden cabins in Upper Pisang covered in snow.",
    ["Winter", "Rooms & Cottages"],
  ),
  chrysanthemums: photo(
    "chrysanthemums-snowy-peaks", 1448, 1086,
    "Yellow chrysanthemums below snowy peaks",
    "Bright yellow chrysanthemums in the hotel garden with snow-covered mountains behind.",
    ["Hotel & Gardens", "Mountain Views"],
  ),
  yellowBlooms: photo(
    "yellow-blooms-lodge", 1448, 1086,
    "Sunlit yellow blooms and the mountain lodge",
    "Sunlit yellow flowers beside the mountain lodge at Hotel Manang Marshyangdi.",
    ["Hotel & Gardens"],
  ),
  alpineVillage: photo(
    "alpine-village-snowy-peaks", 941, 1670,
    "A snow-capped peak above the guesthouse and garden",
    "A snow-capped peak above the colourful guesthouse and garden in Upper Pisang.",
    ["Hotel & Gardens", "Mountain Views"],
  ),
  cottagesAndGarden: photo(
    "cottages-and-garden", 1448, 1086,
    "Colourful cottages and garden",
    "Colourful guest cottages surrounded by a garden at Hotel Manang Marshyangdi in Upper Pisang.",
    ["Rooms & Cottages", "Hotel & Gardens"],
  ),
  cottagesBeneathSlope: photo(
    "cottages-beneath-mountain-slope", 1448, 1086,
    "Cottages beneath the mountain slope",
    "A row of colourful cottages below the hillside at Hotel Manang Marshyangdi.",
    ["Rooms & Cottages", "Hotel & Gardens"],
  ),
  roomTwoBeds: photo(
    "room-two-beds", 1448, 1086,
    "Wooden room with two beds",
    "Traditional wooden twin-bed guest room at Hotel Manang Marshyangdi.",
    ["Rooms & Cottages"],
  ),
  cabinBedroom: photo(
    "cabin-bedroom", 941, 1672,
    "Cabin bedroom with wooden beams",
    "Traditional guest room with wooden ceiling beams, simple wooden beds, folded blankets and natural window light.",
    ["Rooms & Cottages"],
  ),
  lodgeGateway: photo(
    "lodge-gateway", 1088, 1445,
    "The lodge's ornate gateway and sign",
    "The orange hotel entrance with carved decoration and the weathered hotel sign.",
    ["Hotel & Gardens"],
    "center 30%",
  ),
  hillsideEntrance: photo(
    "hillside-village-entrance", 1448, 1086,
    "The property and village on the hillside",
    "The hotel, its stone retaining wall and entrance stairs on the hillside of Upper Pisang.",
    ["Hotel & Gardens"],
  ),
  aerialCompound: photo(
    "aerial-view-compound", 1672, 941,
    "Aerial view of the hotel compound",
    "Aerial view of the hotel compound in Upper Pisang, Manang, with its buildings and surrounding terrain.",
    ["Hotel & Gardens"],
  ),
  diningWoodstove: photo(
    "dining-lodge-woodstove", 1448, 1086,
    "The dining room and its wood-burning stove",
    "Traditional lodge dining room with wooden seating, copper utensils, large windows and a central wood-burning stove.",
    ["Dining & Food"],
  ),
  diningRoomStove: photo(
    "dining-room-stove", 1448, 1086,
    "The dining room",
    "Dining room with a central stove and windows facing the valley.",
    ["Dining & Food"],
  ),
  diningCopperware: photo(
    "dining-room-copperware", 1448, 1086,
    "Copperware and mountain views",
    "Dining room with copperware, cushioned benches, wooden furniture and mountain views.",
    ["Dining & Food"],
  ),
  diningFloral: photo(
    "dining-floral-textiles", 1448, 1086,
    "Window tables with floral place mats",
    "Wooden seating and dining tables with colourful floral textiles beside the windows.",
    ["Dining & Food"],
  ),
  nepaliMeal: photo(
    "nepali-meal-floral-plates", 1448, 1086,
    "A traditional Nepali meal",
    "Nepali meal of several dishes served on floral tableware at the hotel dining room.",
    ["Dining & Food"],
  ),
  platedMeal: photo(
    "plated-meal-soup", 1087, 1447,
    "A plated meal with soup and greens",
    "A plated meal with a bowl of soup and greens.",
    ["Dining & Food"],
    "center 55%",
  ),
  hearthKitchen: photo(
    "hearth-kitchen", 1086, 1448,
    "Cooked over a wood fire",
    "A meal cooking in a wok over the wood-fired hearth in the hotel kitchen.",
    ["Dining & Food"],
    "center 62%",
  ),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Order of the complete gallery: varied subjects and shapes so similar photos are not adjacent. */
export const galleryOrder: PhotoKey[] = [
  "gardenPrayerFlags",
  "lodgeGateway",
  "diningWoodstove",
  "snowyGuesthouse",
  "cottagesAndGarden",
  "nepaliMeal",
  "alpineVillage",
  "goldenPeaks",
  "cabinBedroom",
  "aerialCompound",
  "hearthKitchen",
  "chrysanthemums",
  "roomTwoBeds",
  "snowyCabins",
  "diningCopperware",
  "alpineValley",
  "hillsideEntrance",
  "platedMeal",
  "yellowBlooms",
  "prayerFlagsSnowy",
  "cottagesBeneathSlope",
  "diningFloral",
  "snowyHillside",
  "diningRoomStove",
];

/** Homepage gallery: a curated eight, mixing portrait and landscape. */
export const homePreview: PhotoKey[] = [
  "lodgeGateway",
  "aerialCompound",
  "hearthKitchen",
  "alpineVillage",
  "snowyHillside",
  "diningCopperware",
  "snowyCabins",
  "prayerFlagsSnowy",
];

export type PhotoSlide = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** CSS object-position for portrait photos shown in a wide frame. */
  position?: string;
};

function slide(key: PhotoKey): PhotoSlide {
  const { src, alt, caption, width, height, position } = photos[key];
  return { src, alt, caption, width, height, position };
}

/** Dining page, first slideshow: the wood-fire kitchen and the food. */
export const foodSlides: PhotoSlide[] = (["hearthKitchen", "nepaliMeal", "platedMeal"] as const).map(slide);

/** Dining page, second slideshow: the eating space only. */
export const diningRoomSlides: PhotoSlide[] = (
  ["diningWoodstove", "diningRoomStove", "diningCopperware", "diningFloral"] as const
).map(slide);

export type GalleryItem = Photo & { id: string };

export const galleryItems: GalleryItem[] = galleryOrder.map((key) => ({ id: key, ...photos[key] }));
