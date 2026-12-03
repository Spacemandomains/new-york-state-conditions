// Per-location reference data for New York State: coordinates, the NDBC buoy
// that best represents the region's swell window, NPS units, and a
// representative lifeguarded beach. Every paid tool takes a location
// argument (the `island` field, kept for schema compatibility with the
// New York State Conditions codebase this service was replicated from).

export const ISLANDS = ["new-york-city", "long-island", "hudson-valley", "catskills", "adirondacks", "capital-district", "finger-lakes", "buffalo-niagara"] as const;
export type Island = (typeof ISLANDS)[number];

export function normalizeIsland(value: unknown): Island {
  const raw = String(value ?? "new-york-city").toLowerCase().trim().replace(/[\s_]+/g, "-");
  const alias: Record<string, Island> = {
    nyc: "new-york-city",
    "new-york": "new-york-city",
    manhattan: "new-york-city",
    brooklyn: "new-york-city",
    albany: "capital-district",
    buffalo: "buffalo-niagara",
    niagara: "buffalo-niagara",
    "lake-placid": "adirondacks",
    ithaca: "finger-lakes",
  };
  const candidate = alias[raw] ?? raw;
  return (ISLANDS as readonly string[]).includes(candidate) ? (candidate as Island) : "new-york-city";
}

export interface IslandProfile {
  label: string;
  lat: number;
  lon: number;
  buoy: { id: string; name: string };
  marine: { lat: number; lon: number };
  parkCodes: string[];
  beach: string;
  alertMatch: RegExp;
}

export const ISLAND_PROFILES: Record<Island, IslandProfile> = {
  "new-york-city": {
    label: "New York City",
    lat: 40.7128,
    lon: -74.006,
    buoy: { id: "44065", name: "New York Harbor Entrance" },
    marine: { lat: 40.55, lon: -73.95 },
    parkCodes: ["gate"],
    beach: "Rockaway Beach",
    alertMatch: /new york|manhattan|brooklyn|queens|bronx|staten island|kings/i,
  },
  "long-island": {
    label: "Long Island",
    lat: 40.7891,
    lon: -73.135,
    buoy: { id: "44025", name: "Long Island" },
    marine: { lat: 40.55, lon: -73.2 },
    parkCodes: [],
    beach: "Jones Beach",
    alertMatch: /suffolk|nassau|long island|hamptons|montauk|fire island/i,
  },
  "hudson-valley": {
    label: "Hudson Valley",
    lat: 41.7001,
    lon: -73.9301,
    buoy: { id: "44065", name: "New York Harbor Entrance (nearest reporting)" },
    marine: { lat: 40.55, lon: -73.95 },
    parkCodes: ["vama", "elro", "hofr"],
    beach: "Rockaway Beach (nearest ocean beach)",
    alertMatch: /hudson valley|dutchess|orange|ulster|westchester|rockland|putnam|poughkeepsie|newburgh|kingston/i,
  },
  catskills: {
    label: "Catskills",
    lat: 42.0953,
    lon: -74.1345,
    buoy: { id: "44065", name: "New York Harbor Entrance (nearest reporting)" },
    marine: { lat: 40.55, lon: -73.95 },
    parkCodes: ["upde"],
    beach: "Belleayre Beach (Pine Hill Lake)",
    alertMatch: /catskill|delaware|greene|sullivan|ulster|monticello/i,
  },
  adirondacks: {
    label: "Adirondacks",
    lat: 44.2795,
    lon: -74.0063,
    buoy: { id: "45012", name: "Lake Ontario (nearest reporting)" },
    marine: { lat: 43.6, lon: -76.5 },
    parkCodes: [],
    beach: "Lake Placid Public Beach",
    alertMatch: /adirondack|essex|franklin|hamilton|clinton|lake placid|saranac|north country/i,
  },
  "capital-district": {
    label: "Capital District",
    lat: 42.6526,
    lon: -73.7562,
    buoy: { id: "44065", name: "New York Harbor Entrance (nearest reporting)" },
    marine: { lat: 40.55, lon: -73.95 },
    parkCodes: ["sara"],
    beach: "Grafton Lakes State Park Beach",
    alertMatch: /capital|albany|saratoga|schenectady|troy|rensselaer/i,
  },
  "finger-lakes": {
    label: "Finger Lakes",
    lat: 42.6184,
    lon: -76.8716,
    buoy: { id: "45012", name: "Lake Ontario" },
    marine: { lat: 43.4, lon: -76.9 },
    parkCodes: [],
    beach: "Sandy Island Beach (Lake Ontario)",
    alertMatch: /finger lakes|seneca|cayuga|tompkins|ithaca|geneva|watkins glen|ontario/i,
  },
  "buffalo-niagara": {
    label: "Buffalo Niagara",
    lat: 42.8864,
    lon: -78.8784,
    buoy: { id: "45005", name: "West Lake Erie" },
    marine: { lat: 42.7, lon: -79.3 },
    parkCodes: [],
    beach: "Woodlawn Beach (Lake Erie)",
    alertMatch: /buffalo|erie|niagara|lake erie|western new york/i,
  },
};

export function profileFor(island: Island): IslandProfile {
  return ISLAND_PROFILES[island];
}
