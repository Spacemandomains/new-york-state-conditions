import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_trail_status",
 amountCents: 5,
  description: "New York State trail and park status. Cost: $0.05 per call.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_trail_status,
});
