import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_restaurant_details",
  amountCents: 2,
  description: "New York restaurant details today: look up one restaurant by place_id from restaurant search and get name, cuisine, address, phone, website, hours, rating, review_count, price_range and a reservations flag. For confirming hours and contact details before going. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_restaurant_details,
});
