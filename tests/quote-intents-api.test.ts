import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/enquiry/route";

// Validation runs before any database call, so these checks need no database.
let n = 0;
const call = (body: Record<string, unknown>) =>
  POST(new Request("https://www.ridesaudi.com/api/enquiry/", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": `10.7.${Date.now() % 250}.${++n}` },
    body: JSON.stringify(body),
  }));
const base = { quick: true, locale: "en", source: "/en/", website: "", startedAt: Date.now() - 10_000 };

describe("POST /api/enquiry with an intent form", () => {
  it("rejects an empty airport form with per-field errors (422)", async () => {
    const res = await call({ ...base, intent: "airport", fields: {} });
    expect(res.status).toBe(422);
    const j = await res.json();
    expect(Object.keys(j.fields).sort()).toEqual(["date", "from", "passengers", "phone", "time", "to"]);
  });

  it("rejects a bad phone and a past date on the route form (422)", async () => {
    const res = await call({ ...base, intent: "route", fields: { from: "Riyadh", to: "Doha", date: "2020-01-01", passengers: "2", phone: "12" } });
    expect(res.status).toBe(422);
    const j = await res.json();
    expect(j.fields).toMatchObject({ phone: "phone", date: "date" });
  });

  it("still rejects honeypot and instant submissions (400)", async () => {
    const f = { from: "Riyadh", to: "Doha", date: "2099-01-01", passengers: "2", phone: "+966501234567" };
    expect((await call({ ...base, intent: "route", fields: f, website: "http://spam" })).status).toBe(400);
    expect((await call({ ...base, intent: "route", fields: f, startedAt: Date.now() })).status).toBe(400);
  });
});
