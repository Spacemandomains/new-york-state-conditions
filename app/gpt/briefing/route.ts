import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_full_briefing",
  amountCents: 10,
  description: "New York State conditions briefing today: summary plus weather, surf, ocean_safety and sun sections, with complete flag and unavailable list naming any failed section. Includes temperature, conditions and wind; wave-height range, swell period and rating; hazard level and active alerts; sunrise, sunset and day length. Covers 8 regions, from New York City and Long Island to the Adirondacks and Buffalo Niagara. For a one-call trip check. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_full_briefing,
});
