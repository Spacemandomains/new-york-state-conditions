import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_weather",
  amountCents: 1,
  description: "New York weather forecast today: current temperature_f, conditions, wind_mph and direction, humidity_pct, uv_index, sunrise and sunset, plus a 5-day forecast with daily conditions, high/low temperatures, max UV and precipitation probability. Covers 8 regions: New York City, Long Island, Hudson Valley, Catskills, Adirondacks, Capital District, Finger Lakes and Buffalo Niagara. For planning hikes, beach days and itineraries. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_weather,
});
