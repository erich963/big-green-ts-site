import { NextResponse } from "next/server";

/** SmrtStack CRM ingest URL. "" turns CRM sending off. */
const CRM_ENDPOINT =
  "https://crm.smrtstack.io/api/ingest/ec3e8727267ecbcb1790a52c050f98af";

const MAX_BODY_BYTES = 20_000;

// Relays a lead from the site's forms (lib/crm.ts) to the CRM. Always answers
// 204 so a CRM problem never shows up for the visitor.
export async function POST(request: Request) {
  if (!CRM_ENDPOINT) return new NextResponse(null, { status: 204 });
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return new NextResponse(null, { status: 204 });
    const lead = JSON.parse(raw);
    if (!lead || typeof lead !== "object" || Array.isArray(lead)) {
      return new NextResponse(null, { status: 204 });
    }
    const res = await fetch(CRM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("CRM ingest failed", res.status);
  } catch (err) {
    console.error("CRM ingest error", err);
  }
  return new NextResponse(null, { status: 204 });
}
