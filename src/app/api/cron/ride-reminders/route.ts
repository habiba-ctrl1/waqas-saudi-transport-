import { NextResponse } from "next/server";
import { cronAuthorised, runRideReminders } from "@/server/services/reminders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const PRIVATE = { "cache-control": "private, no-store", "x-robots-tag": "noindex, nofollow" };

/** Called every 10 minutes by the database scheduler (scripts/setup-ride-reminders.mjs). Returns counts only, no customer data. */
export async function POST(request: Request) {
  try {
    if (!(await cronAuthorised(request.headers.get("authorization")))) return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: PRIVATE });
    return NextResponse.json(await runRideReminders(), { headers: PRIVATE });
  } catch (e) {
    console.error("[ride-reminders]", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "failed" }, { status: 500, headers: PRIVATE });
  }
}
