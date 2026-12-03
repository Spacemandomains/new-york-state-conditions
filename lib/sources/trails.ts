// Trail and park status from the National Park Service API.
// Requires NPS_API_KEY (free: nps.gov/subjects/developer/get-started.htm).
//
// NPS publishes alerts and closures per park unit, which is the authoritative
// source for trail closures inside national parks. State trails have no
// comparable public API, so those are not claimed here.

import { UpstreamError, cached, fetchJson } from "./fetch";
import type { IslandProfile } from "./islands";

const SOURCE = "NPS";
const TTL_SECONDS = 900;

interface NpsAlertsResponse {
  data?: Array<{
    title: string;
    description: string;
    category: string; // Danger | Closure | Caution | Information
    url?: string;
    parkCode: string;
    lastIndexedDate?: string;
  }>;
}

export interface TrailAlert {
  park_code: string;
  title: string;
  category: string;
  description: string;
  url: string | null;
  updated: string | null;
}

export interface TrailStatus {
  island: string;
  parks: string[];
  status: string;
  closures: TrailAlert[];
  alerts: TrailAlert[];
  source: string;
  updated_at: string;
  note?: string;
}

export function npsConfigured(): boolean {
  return (process.env.NPS_API_KEY ?? "").length > 0;
}

export async function getTrailStatus(island: string, profile: IslandProfile): Promise<TrailStatus> {
  const key = process.env.NPS_API_KEY ?? "";
  if (!key) throw new UpstreamError(SOURCE, "NPS_API_KEY is not configured");

  const now = new Date().toISOString();

  // Islands with no NPS unit (Kauaʻi, Lānaʻi) are reported honestly rather than
  // borrowing another island's alerts.
  if (profile.parkCodes.length === 0) {
    return {
      island,
      parks: [],
      status: "no_nps_units",
      closures: [],
      alerts: [],
      source: SOURCE,
      updated_at: now,
      note: "No National Park Service units on this island. State and county trail systems are not covered by the NPS feed.",
    };
  }

  const codes = profile.parkCodes.join(",");
  const url = `https://developer.nps.gov/api/v1/alerts?parkCode=${codes}&limit=50`;
  const data = await cached(`nps:${codes}`, TTL_SECONDS, () => fetchJson<NpsAlertsResponse>(SOURCE, url, { "X-Api-Key": key }));

  const all: TrailAlert[] = (data.data ?? []).map((a) => ({
    park_code: a.parkCode,
    title: a.title,
    category: a.category,
    description: a.description,
    url: a.url ?? null,
    updated: a.lastIndexedDate ?? null,
  }));

  const closures = all.filter((a) => /closure/i.test(a.category));
  const alerts = all.filter((a) => !/closure/i.test(a.category));

  return {
    island,
    parks: profile.parkCodes,
    status: closures.length > 0 ? "closures_in_effect" : "open",
    closures,
    alerts,
    source: SOURCE,
    updated_at: now,
    note: "Covers National Park Service units only; state (DLNR) and county trails are not included.",
  };
}
