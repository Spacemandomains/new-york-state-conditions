import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_surf_conditions",
  amountCents: 1,
  description: "New York surf conditions today: wave_height_ft range, swell_period_s, swell direction, water_temp_f, wind speed/direction, surf rating, station and observed_at, plus a 3-day forecast of max wave height and swell period. Takes any of 8 regions, from New York City and Long Island to the Adirondacks, Finger Lakes and Buffalo Niagara; inland regions use the nearest reporting buoy or model point. For deciding whether to surf or swim. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_surf_conditions,
});
