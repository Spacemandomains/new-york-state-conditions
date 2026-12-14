import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_ocean_safety",
  amountCents: 5,
  description: "New York beach and ocean safety today: hazard_level, hazard_basis, derived advisory_flag_equivalent, rip_current_risk, swimming_conditions, beach_reference, active_alerts with event, severity, urgency, headline, areas and expiry, plus measured wave height, period, direction and water temperature. Covers 8 regions including New York City, Long Island, Finger Lakes and Buffalo Niagara. For deciding whether it is safe to swim. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_ocean_safety,
});
