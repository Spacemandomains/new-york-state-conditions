// Bazaar discovery metadata — serviceName + search tags declared on every
// x402 challenge's `resource` object. Leaders on the Coinbase Bazaar
// declare these in their route config; without them the resource is
// indexed (if at all) with no service identity and no query phrases for
// buyer search to match, so it stays invisible. CDP truncates tags to 5,
// so each list is capped at 5 query phrases buyers actually search.

export const SERVICE_NAME = "New York State Conditions";

export const TOOL_TAGS: Record<string, string[]> = {
  get_weather: ["new york weather", "new york state weather forecast", "adirondacks weather", "finger lakes weather", "buffalo weather"],
  get_surf_conditions: ["new york surf conditions", "long island surf", "new york surf report", "wave height new york"],
  get_trail_status: ["new york trail conditions", "new york state park closures", "catskills trail conditions", "hudson valley hiking", "national park alerts new york"],
  get_ocean_safety: ["new york ocean safety", "long island beach safety", "rip current new york", "swimming conditions new york"],
  get_full_briefing: ["new york state conditions", "new york conditions briefing", "new york travel conditions"],
  search_restaurants: ["restaurants in new york state", "new york restaurants", "lake placid restaurants", "ithaca restaurants"],
  get_restaurant_details: ["new york restaurant details", "restaurant hours new york"],
};
