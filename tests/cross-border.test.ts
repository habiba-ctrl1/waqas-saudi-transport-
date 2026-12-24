import { afterAll, describe, expect, it } from "vitest";
import { pages } from "@/content/registry";
import { pageGroup } from "@/lib/analytics";
import { formServiceKeys } from "@/lib/site";
import { validateEnquiry, emptyEnquiry } from "@/lib/enquiry";
import { CROSS_BORDER_ROUTES } from "@/content/cross-border";

const X = "services/cross-border-transfers";

describe("cross-border content", () => {
  it("every cluster page exists, uses the crossborder service and has EN + AR", () => {
    for (const path of [X, `${X}/uae`, `${X}/qatar`, `${X}/bahrain`, `${X}/kuwait`, ...CROSS_BORDER_ROUTES]) {
      const p = pages.find((x) => x.path === path);
      expect(p, path).toBeDefined();
      expect(p!.service, path).toBe("crossborder");
      expect(p!.copy.en.h1.length).toBeGreaterThan(10);
      expect(p!.copy.ar.h1.length).toBeGreaterThan(10);
    }
  });
  it("no cross-border page still says a distance is unpublished or unchecked", () => {
    for (const p of pages.filter((x) => x.service === "crossborder"))
      for (const l of ["en", "ar"] as const) {
        const c = p.copy[l];
        const text = [c.answer, ...c.sections.flatMap((s) => s.p), ...c.faqs.map((f) => f.a)].join(" ");
        expect(text, `${p.path}/${l}`).not.toMatch(/no authoritative figure|We do not publish a distance|لم نتحقق من رقم موثوق|news reports|تقارير إخبارية/);
      }
  });
  it("crossborder is a valid form service", () => {
    expect(formServiceKeys).toContain("crossborder");
    const d = { ...emptyEnquiry(), service: "crossborder", pickup: "Hofuf", dropoff: "Doha", date: "2030-01-01", time: "08:00", passengers: "2", name: "T", phone: "+966500000000", email: "t@example.com", consent: true };
    expect(validateEnquiry(d)).toEqual({});
  });
  it("pageGroup classifies cross-border and domestic pages", () => {
    expect(pageGroup("/en/services/cross-border-transfers/qatar/")).toBe("cross_border");
    expect(pageGroup("/ar/services/intercity-transfers/al-ahsa-to-doha/")).toBe("cross_border");
    expect(pageGroup("/en/services/intercity-transfers/riyadh-to-jeddah/")).toBe("route");
    expect(pageGroup("/en/services/airport-transfers/jeddah-airport/")).toBe("airport");
    expect(pageGroup("/en/")).toBe("home");
  });
});

/** Runs only against an isolated test database (DATABASE_URL); never point this at production. */
describe.skipIf(!process.env.DATABASE_URL)("cross-border lead pipeline (isolated DB)", async () => {
  const { POST } = await import("@/app/api/enquiry/route");
  const { sqlClient } = await import("@/server/db/client");
  const TAG = "vitest-xb-" + Date.now();
  let n = 0;
  const call = (body: Record<string, unknown>) => POST(new Request("https://www.ridesaudi.com/api/enquiry/", {
    method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": `10.9.${Date.now() % 250}.${++n}` }, body: JSON.stringify(body),
  }));
  const lead = (extra = {}) => ({
    service: "crossborder", pickup: "Al Ahsa (Hofuf) " + TAG, dropoff: "Doha, Qatar", date: "2030-05-10", time: "07:00",
    passengers: "4", luggage: "5", smallBags: "2", vehicle: "GMC Yukon", flight: "", name: "XB Test", phone: "+966 50 000 0031",
    email: `${TAG}@example.com`, notes: "Nationalities: Saudi x2, Indian x2 " + TAG, consent: true, locale: "en",
    source: "/en/services/intercity-transfers/al-ahsa-to-doha/", website: "", tripType: "round_trip", returnDate: "2030-05-12", returnTime: "18:00",
    startedAt: Date.now() - 20_000, ...extra,
  });

  afterAll(async () => {
    const s = sqlClient();
    await s`delete from inquiry_activities where inquiry_id in (select id from inquiries where pickup like ${"%" + TAG + "%"})`;
    await s`delete from inquiries where pickup like ${"%" + TAG + "%"}`;
    await s`delete from customers where email like ${TAG + "%"}`;
  });

  it("stores an English cross-border enquiry with service_key crossborder and the source page", async () => {
    const res = await call(lead());
    expect(res.status).toBe(200);
    const j = await res.json();
    expect(j.reference).toMatch(/^RS-\d{4}-\d{4}$/);
    const [row] = await sqlClient()`select service_key, source_page, trip_type, locale, status from inquiries where reference = ${j.reference}`;
    expect(row).toMatchObject({ service_key: "crossborder", source_page: "/en/services/intercity-transfers/al-ahsa-to-doha/", trip_type: "round_trip", status: "new" });
  });
  it("stores an Arabic cross-border enquiry", async () => {
    const res = await call(lead({ locale: "ar", pickup: "الدمام " + TAG, dropoff: "مدينة الكويت", email: `${TAG}-ar@example.com`, phone: "+966 50 000 0032", tripType: "one_way", returnDate: "", returnTime: "", source: "/ar/services/intercity-transfers/dammam-to-kuwait-city/" }));
    expect(res.status).toBe(200);
    const j = await res.json();
    const [row] = await sqlClient()`select service_key, locale from inquiries where reference = ${j.reference}`;
    expect(row).toMatchObject({ service_key: "crossborder", locale: "ar" });
  });
  it("a double submit returns the same reference, not a second row", async () => {
    const body = lead({ email: `${TAG}-dup@example.com`, phone: "+966 50 000 0033" });
    const a = await (await call(body)).json();
    const b = await (await call(body)).json();
    expect(b.reference).toBe(a.reference);
    expect(b.duplicate).toBe(true);
  });
  it("a three-field quick quote from a cross-border page is stored as crossborder", async () => {
    const res = await call({ quick: true, route: "Riyadh to Doha " + TAG, date: "2030-06-01", phone: "+966 50 000 0034", service: "crossborder", locale: "en", source: "/en/services/intercity-transfers/riyadh-to-doha/", website: "", startedAt: Date.now() - 10_000 });
    expect(res.status).toBe(200);
    const j = await res.json();
    const [row] = await sqlClient()`select service_key from inquiries where reference = ${j.reference}`;
    expect(row.service_key).toBe("crossborder");
  });
  it("rejects an unknown service and a missing pickup with 422", async () => {
    const res = await call(lead({ service: "teleport", pickup: "", email: `${TAG}-bad@example.com` }));
    expect(res.status).toBe(422);
    const j = await res.json();
    expect(Object.keys(j.fields)).toEqual(expect.arrayContaining(["service", "pickup"]));
  });
  it("domestic intercity enquiries still work", async () => {
    const res = await call(lead({ service: "intercity", pickup: "Riyadh " + TAG, dropoff: "Jeddah", email: `${TAG}-dom@example.com`, phone: "+966 50 000 0035", tripType: "one_way", returnDate: "", returnTime: "" }));
    expect(res.status).toBe(200);
    const j = await res.json();
    const [row] = await sqlClient()`select service_key from inquiries where reference = ${j.reference}`;
    expect(row.service_key).toBe("intercity");
  });
});

describe("inbound cross-border pages", () => {
  it("exist with EN + AR, crossborder service and links back from the outbound pages", () => {
    const inbound = ["bahrain-to-dammam", "bahrain-to-riyadh", "doha-to-riyadh", "kuwait-to-dammam", "kuwait-to-riyadh", "dubai-to-riyadh", "doha-to-dammam"].map((s) => `services/intercity-transfers/${s}`);
    for (const path of inbound) {
      const p = pages.find((x) => x.path === path);
      expect(p, path).toBeDefined();
      expect(p!.service).toBe("crossborder");
      const linkedFrom = pages.filter((x) => x.path !== path && x.copy.en.sections.some((s) => [...s.p, ...(s.list ?? [])].some((t) => t.includes(`](${path})`))));
      expect(linkedFrom.length, `${path} inline links`).toBeGreaterThanOrEqual(3);
    }
  });
  it("email is optional but must be valid when given", () => {
    const d = { ...emptyEnquiry(), service: "crossborder", pickup: "Manama", dropoff: "Riyadh", date: "2030-01-01", time: "08:00", passengers: "2", name: "T", phone: "+97330000000", consent: true };
    expect(validateEnquiry({ ...d, email: "" })).toEqual({});
    expect(validateEnquiry({ ...d, email: "bad" })).toEqual({ email: "email" });
  });
});
