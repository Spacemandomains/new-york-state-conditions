import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "search_restaurants",
  amountCents: 5,
  description: "Restaurants in New York State today: search by location, with optional cuisine, price ($ to $$$$) and open_now filters, returning up to 10 restaurants with place_id, name, cuisine, area/address, rating, review_count, price_range and open_now. Works for places like Lake Placid, Ithaca and Saratoga Springs, with the search scoped to New York. For picking where to eat near a hike, beach or hotel. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.search_restaurants,
});
