import { describe, expect, it } from "vitest";
import { INTENTS, INTENT_FIELDS, intentForPage, validateIntent, pickIntentValues } from "../src/lib/quote-intents";
import { quickToEnquiry, sanitizeQuick } from "../src/lib/quick-quote";
import messagesEn from "../messages/en.json";
import messagesAr from "../messages/ar.json";

const today = new Date("2026-12-11T10:00:00");
const phone = "+966538547672";

describe("intent quote forms", () => {
  it("every form has at most 6 fields and a WhatsApp number", () => {
    for (const i of INTENTS) {
      expect(INTENT_FIELDS[i].length, i).toBeLessThanOrEqual(6);
      expect(INTENT_FIELDS[i].some((f) => f.key === "phone" && f.required), i).toBe(true);
    }
  });

  it("field sets match the brief", () => {
    const keys = (i: (typeof INTENTS)[number]) => INTENT_FIELDS[i].map((f) => f.key);
    expect(keys("airport")).toEqual(["from", "to", "date", "time", "passengers", "phone"]);
    expect(keys("route")).toEqual(["from", "to", "date", "passengers", "vehicle", "phone"]);
    expect(keys("chauffeur")).toEqual(["from", "date", "duration", "passengers", "vehicle", "phone"]);
    expect(keys("corporate")).toEqual(["company", "contact", "serviceType", "passengers", "email", "phone"]);
    expect(keys("event")).toEqual(["eventName", "venue", "date", "guests", "phone"]);
    expect(keys("umrah")).toEqual(["from", "to", "date", "passengers", "vehicle", "phone"]);
  });

  it("validates required fields, phone, date and numbers", () => {
    expect(Object.keys(validateIntent("route", {}, today)).sort()).toEqual(["date", "from", "passengers", "phone", "to"]);
    const ok = { from: "Riyadh", to: "Doha", date: "2026-12-20", passengers: "3", phone };
    expect(validateIntent("route", ok, today)).toEqual({});
    expect(validateIntent("route", { ...ok, phone: "123" }, today).phone).toBe("phone");
    expect(validateIntent("route", { ...ok, date: "2026-11-01" }, today).date).toBe("date");
    expect(validateIntent("route", { ...ok, passengers: "0" }, today).passengers).toBe("number");
  });

  it("vehicle is optional, limited to the fleet classes and stored as the CRM vehicle preference", () => {
    const ok = { from: "Riyadh", to: "Dammam", date: "2026-12-20", passengers: "3", phone };
    expect(validateIntent("route", ok, today)).toEqual({});
    expect(validateIntent("route", { ...ok, vehicle: "suv" }, today)).toEqual({});
    expect(validateIntent("route", { ...ok, vehicle: "limo" }, today).vehicle).toBe("required");
    const q = sanitizeQuick({ quick: true, intent: "route", fields: { ...ok, vehicle: "suv" }, locale: "en", startedAt: 1 });
    expect(q).not.toBeNull();
    const e = quickToEnquiry(q!);
    expect(e.vehicle).toBe("GMC Yukon");
    expect(e.notes).toContain("Preferred vehicle: GMC Yukon.");
    const none = quickToEnquiry(sanitizeQuick({ quick: true, intent: "route", fields: ok, locale: "en", startedAt: 1 })!);
    expect(none.vehicle).toBe("");
    expect(none.notes).not.toContain("Preferred vehicle");
  });

  it("corporate email is optional but must be valid when typed", () => {
    const ok = { company: "Acme", contact: "Sara", serviceType: "airport", passengers: "4", phone };
    expect(validateIntent("corporate", ok, today)).toEqual({});
    expect(validateIntent("corporate", { ...ok, email: "nope" }, today).email).toBe("email");
    expect(validateIntent("corporate", { ...ok, serviceType: "x" }, today).serviceType).toBe("required");
  });

  it("route pages get the route form with from/to, airports the airport form, and so on", () => {
    expect(intentForPage("services/intercity-transfers/riyadh-to-doha")).toBe("route");
    expect(intentForPage("services/cross-border-transfers/qatar", "crossborder")).toBe("route");
    expect(intentForPage("services/airport-transfers/jeddah-airport")).toBe("airport");
    expect(intentForPage("services/chauffeur-services/hourly-chauffeur")).toBe("chauffeur");
    expect(intentForPage("services/chauffeur-services/business-chauffeur")).toBe("corporate");
    expect(intentForPage("services/event-transportation/wedding-transport")).toBe("event");
    expect(intentForPage("services/umrah-transport/jeddah-to-makkah")).toBe("umrah");
  });

  it("drops fields the intent does not use and strips control characters", () => {
    const v = pickIntentValues("route", { from: "Riyadh\u0000", to: "Doha", company: "should go", phone });
    expect(v.company).toBeUndefined();
    expect(v.from).toBe("Riyadh");
  });

  it("maps a route form onto the enquiry row with passengers, and keeps the generated summary in the notes", () => {
    const q = sanitizeQuick({ quick: true, intent: "route", service: "crossborder", fields: { from: "Riyadh", to: "Doha", date: "2026-12-20", passengers: "3", phone }, locale: "en", startedAt: 1 })!;
    expect(q.intent).toBe("route");
    const e = quickToEnquiry(q);
    expect(e.service).toBe("crossborder");
    expect(e.pickup).toBe("Riyadh");
    expect(e.dropoff).toBe("Doha");
    expect(e.passengers).toBe("3");
    expect(e.phone).toBe(phone);
    expect(e.notes).toContain("Private transfer from Riyadh to Doha on 2026-12-20 for 3 passengers");
  });

  it("maps chauffeur duration, corporate company and event venue", () => {
    const c = quickToEnquiry(sanitizeQuick({ quick: true, intent: "chauffeur", fields: { from: "Hotel", date: "2026-12-20", duration: "8", passengers: "2", phone }, startedAt: 1 })!);
    expect(c.hours).toBe("8");
    const b = quickToEnquiry(sanitizeQuick({ quick: true, intent: "corporate", fields: { company: "Acme", contact: "Sara", serviceType: "airport", passengers: "4", email: "s@acme.com", phone }, startedAt: 1 })!);
    expect(b.company).toBe("Acme");
    expect(b.name).toBe("Sara");
    expect(b.email).toBe("s@acme.com");
    const ev = quickToEnquiry(sanitizeQuick({ quick: true, intent: "event", fields: { eventName: "Summit", venue: "Hilton", date: "2026-12-20", guests: "120", phone }, startedAt: 1 })!);
    expect(ev.service).toBe("event");
    expect(ev.pickup).toBe("Hilton");
    expect(ev.passengers).toBe("120");
  });

  it("the legacy 3-field payload still works", () => {
    const q = sanitizeQuick({ quick: true, route: "Riyadh to Dammam", date: "2026-12-20", phone, startedAt: 1 })!;
    expect(q.intent).toBeUndefined();
    expect(quickToEnquiry(q).pickup).toBe("Riyadh to Dammam");
  });

  it("English and Arabic copy exist for every label, CTA, placeholder and message", () => {
    for (const m of [messagesEn, messagesAr]) {
      const qf = m.qf as unknown as Record<string, Record<string, unknown>>;
      for (const i of INTENTS) {
        expect(qf.title[i], `title ${i}`).toBeTruthy();
        expect(qf.cta[i], `cta ${i}`).toBeTruthy();
        expect(qf.message[i], `message ${i}`).toBeTruthy();
        for (const f of INTENT_FIELDS[i]) expect((qf.labels[i] as Record<string, string>)[f.key], `label ${i}.${f.key}`).toBeTruthy();
      }
    }
    expect(messagesEn.qf.cta).toMatchObject({ airport: "Get Instant Quote", route: "Request Quote", chauffeur: "Check Availability", corporate: "Get Business Quote", event: "Request Event Quote", umrah: "Request Transfer Quote" });
  });
});
