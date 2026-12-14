import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_trail_status",
 amountCents: 5,
  description: "New York State trail conditions today: national-park closures and alerts only — status, parks covered, and closures/alerts with title, category, description, url and updated time. Covered regions are New York City, Hudson Valley, Catskills and Capital District; Long Island, Adirondacks, Finger Lakes and Buffalo Niagara return no covered units, and state trails are not included. For checking park closures before a hike. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_trail_status,
});
