// Shared x402 discovery catalog — used by both the /api/x402 resource
// endpoint and the /.well-known/x402 discovery manifest, so agent crawlers
// (e.g. AgentCash, x402scan, the Coinbase x402 Bazaar) see identical data at
// either conventional path.

import { SERVICE_NAME, TOOL_TAGS } from "./discovery";
import { TOOL_PRICES } from "./payment-challenge";
import { TOOL_GPT_ENDPOINTS, bazaarOutputSchemaFor, bazaarSchemaFor } from "./tool-schemas";
import { X402_ENABLED, buildX402Challenge, facilitatorInfo, type X402Challenge } from "./x402";

const SERVER_URL = (process.env.SERVER_URL ?? "https://new-york-state-conditions.vercel.app").replace(/\/+$/, "");

export const TOOL_DESCRIPTIONS: Record<string, string> = {
  get_weather: "New York weather forecast today: current temperature_f, conditions, wind_mph and direction, humidity_pct, uv_index, sunrise and sunset, plus a 5-day forecast with daily conditions, high/low temperatures, max UV and precipitation probability. Covers 8 regions: New York City, Long Island, Hudson Valley, Catskills, Adirondacks, Capital District, Finger Lakes and Buffalo Niagara. For planning hikes, beach days and itineraries. Pay per call in USDC on Base — no API key, no account.",
  get_surf_conditions: "New York surf conditions today: wave_height_ft range, swell_period_s, swell direction, water_temp_f, wind speed/direction, surf rating, station and observed_at, plus a 3-day forecast of max wave height and swell period. Takes any of 8 regions, from New York City and Long Island to the Adirondacks, Finger Lakes and Buffalo Niagara; inland regions use the nearest reporting buoy or model point. For deciding whether to surf or swim. Pay per call in USDC on Base — no API key, no account.",
  get_trail_status: "New York State trail conditions today: national-park closures and alerts only — status, parks covered, and closures/alerts with title, category, description, url and updated time. Covered regions are New York City, Hudson Valley, Catskills and Capital District; Long Island, Adirondacks, Finger Lakes and Buffalo Niagara return no covered units, and state trails are not included. For checking park closures before a hike. Pay per call in USDC on Base — no API key, no account.",
  get_ocean_safety: "New York beach and ocean safety today: hazard_level, hazard_basis, derived advisory_flag_equivalent, rip_current_risk, swimming_conditions, beach_reference, active_alerts with event, severity, urgency, headline, areas and expiry, plus measured wave height, period, direction and water temperature. Covers 8 regions including New York City, Long Island, Finger Lakes and Buffalo Niagara. For deciding whether it is safe to swim. Pay per call in USDC on Base — no API key, no account.",
  get_full_briefing: "New York State conditions briefing today: summary plus weather, surf, ocean_safety and sun sections, with complete flag and unavailable list naming any failed section. Includes temperature, conditions and wind; wave-height range, swell period and rating; hazard level and active alerts; sunrise, sunset and day length. Covers 8 regions, from New York City and Long Island to the Adirondacks and Buffalo Niagara. For a one-call trip check. Pay per call in USDC on Base — no API key, no account.",
  search_restaurants: "Restaurants in New York State today: search by location, with optional cuisine, price ($ to $$$$) and open_now filters, returning up to 10 restaurants with place_id, name, cuisine, area/address, rating, review_count, price_range and open_now. Works for places like Lake Placid, Ithaca and Saratoga Springs, with the search scoped to New York. For picking where to eat near a hike, beach or hotel. Pay per call in USDC on Base — no API key, no account.",
  get_restaurant_details: "New York restaurant details today: look up one restaurant by place_id from restaurant search and get name, cuisine, address, phone, website, hours, rating, review_count, price_range and a reservations flag. For confirming hours and contact details before going. Pay per call in USDC on Base — no API key, no account.",
};

// Canonical payable resource for a tool: its live /gpt/* endpoint, which
// serves real data and settles X-PAYMENT directly. Tools without a public
// endpoint fall back to the /api/x402?tool= payable route.
export function x402ResourceUrl(tool: string): string {
  const gptPath = TOOL_GPT_ENDPOINTS[tool];
  return gptPath ? `${SERVER_URL}${gptPath}` : `${SERVER_URL}/api/x402?tool=${tool}`;
}

// Full x402 v2 challenge (accepts + resource + bazaar extension parts) for a
// tool — the single source of truth consumed by every 402-issuing route.
// `method` must match the HTTP method of the request being challenged (the
// static discovery catalog has no request to match, so it defaults to GET —
// the canonical shape for /gpt/* resources).
export function x402ChallengeFor(tool: string, resourceUrl?: string, method: "GET" | "POST" = "GET"): X402Challenge {
  return buildX402Challenge({
    priceUsd: TOOL_PRICES[tool],
    resource: resourceUrl ?? x402ResourceUrl(tool),
    serviceName: SERVICE_NAME,
    tags: TOOL_TAGS[tool] ?? [],
    description: TOOL_DESCRIPTIONS[tool] ?? `New York State Conditions tool: ${tool}.`,
    bazaarInfo: bazaarOutputSchemaFor(tool, method),
    bazaarSchema: bazaarSchemaFor(tool, method),
  });
}

export function buildX402Catalog() {
  const paidTools = Object.keys(TOOL_PRICES);
  return {
    x402Version: 2,
    // x402scan's /.well-known/x402 compatibility shape: `version` + a
    // `resources` array of plain endpoint URLs. Richer per-tool metadata
    // (prices, accepts, schemas) lives under `tools` below.
    version: 2,
    service: SERVICE_NAME,
    mcp_endpoint: `${SERVER_URL}/api/mcp`,
    x402: facilitatorInfo(),
    enabled: X402_ENABLED,
    resources: paidTools.map((t) => x402ResourceUrl(t)),
    tools: paidTools.map((t) => {
      const challenge = X402_ENABLED ? x402ChallengeFor(t) : null;
      return {
        tool: t,
        endpoint: x402ResourceUrl(t),
        priceUsd: TOOL_PRICES[t],
        description: TOOL_DESCRIPTIONS[t] ?? null,
        serviceName: SERVICE_NAME,
        tags: TOOL_TAGS[t] ?? [],
        accepts: challenge ? challenge.accepts : [],
        ...(challenge ? { resource: challenge.resource } : {}),
      };
    }),
    ...(X402_ENABLED
      ? {}
      : { notice: "x402 is not yet configured. Set X402_PAY_TO (recipient wallet) to enable on-chain payments." }),
  };
}
