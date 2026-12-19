import aliasesData from "../data/tfl-canonical-station-aliases.json";

const RAIL_MODES = new Set([
  "tube",
  "elizabeth-line",
  "dlr",
  "overground",
  "national-rail",
  "tram",
]);

const DUPLICATE_SUFFIX_PATTERNS = [
  /-(ub|gf|dn|nd|fo|ix)[a-z0-9]{2,4}$/i,
  /-padom$/i,
  /-1$/,
  /^london-(victoria|waterloo|euston|liverpool-street|king-s-cross|paddington|blackfriars|charing-cross|marylebone|st-pancras-international-padom)$/i,
  /-(underground|rail|dlr|elizabeth-line)-station$/i,
];

const ALIAS_MAP: Record<string, string> = aliasesData.aliases;

/**
 * Resolve a raw TfL/NaPTAN station slug (e.g. "euston-ubeus", "victoria-ubvic")
 * to its clean canonical station slug ("euston", "victoria").
 */
export function normalizeTflStationSlug(rawSlug: string): string {
  const normalized = rawSlug.toLowerCase().trim();
  if (ALIAS_MAP[normalized]) {
    return ALIAS_MAP[normalized];
  }

  const stripped = normalized
    .replace(/-(underground|rail|dlr|elizabeth-line)-station$/i, "")
    .replace(/-station$/i, "");

  return ALIAS_MAP[stripped] ?? normalized;
}

/** Check whether a slug is a known TfL NaPTAN/HUB duplicate variant. */
export function isDuplicateStationSlug(slug: string): boolean {
  const normalized = slug.toLowerCase().trim();
  if (ALIAS_MAP[normalized]) return true;
  return DUPLICATE_SUFFIX_PATTERNS.some((pattern) => pattern.test(normalized));
}

/** Identify street bus-pole StopPoints (490... IDs or pole codes) vs rail hubs. */
export function isTflBusPoleStop(stop: {
  id?: string;
  slug?: string;
  modes?: string[];
}): boolean {
  const id = stop.id || "";
  const slug = stop.slug || "";
  const isRailId = /^(940|910|HUB)/i.test(id);
  const hasRailMode = (stop.modes || []).some((m) => RAIL_MODES.has(m));
  const hasPoleSuffix = /-\d{3,4}[a-z0-9]{0,2}$/i.test(slug);

  return id.startsWith("490") || hasPoleSuffix || (!isRailId && !hasRailMode);
}

/** Filter coordinates to the Greater London / TfL commuter network bounding box. */
export function isWithinLondonNetworkBounds(
  lat?: number | null,
  lon?: number | null
): boolean {
  if (
    typeof lat !== "number" ||
    typeof lon !== "number" ||
    Number.isNaN(lat) ||
    Number.isNaN(lon)
  ) {
    return false;
  }
  return lat >= 51.2 && lat <= 51.78 && lon >= -0.98 && lon <= 0.5;
}
