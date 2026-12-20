import { describe, expect, it } from "vitest";
import { pendingStages, stagesFor } from "@/lib/lead-stages";
import { gaClientId } from "@/lib/attribution";
import { sanitizeAttribution } from "@/lib/enquiry";

describe("CRM lead stages for GA4", () => {
  it("early and lost statuses create no stage", () => {
    for (const s of ["new", "contacted", "waiting_for_details", "follow_up_required", "lost", "cancelled"] as const) {
      expect(stagesFor(s), s).toEqual([]);
    }
  });

  it("stages are cumulative in funnel order", () => {
    expect(stagesFor("checking_availability")).toEqual(["qualified_lead"]);
    expect(stagesFor("preparing_quotation")).toEqual(["qualified_lead"]);
    expect(stagesFor("quotation_sent")).toEqual(["qualified_lead", "quotation_sent"]);
    expect(stagesFor("accepted")).toEqual(["qualified_lead", "quotation_sent", "booking_confirmed"]);
    expect(stagesFor("booked")).toEqual(["qualified_lead", "quotation_sent", "booking_confirmed"]);
    expect(stagesFor("completed")).toEqual(["qualified_lead", "quotation_sent", "booking_confirmed", "ride_completed"]);
  });

  it("never sends a stage twice", () => {
    expect(pendingStages("booked", ["qualified_lead", "quotation_sent"])).toEqual(["booking_confirmed"]);
    expect(pendingStages("quotation_sent", ["qualified_lead", "quotation_sent", "booking_confirmed"])).toEqual([]);
  });
});

describe("GA4 client id from the _ga cookie", () => {
  it("reads the id", () => {
    expect(gaClientId("foo=1; _ga=GA1.1.123456789.1700000000; _ga_ABC=GS2.1.s1")).toBe("123456789.1700000000");
    expect(gaClientId("_ga=GA1.2.987654.1690000000")).toBe("987654.1690000000");
  });

  it("is empty without a valid cookie or on a test visit", () => {
    expect(gaClientId("")).toBe("");
    expect(gaClientId("_ga=junk")).toBe("");
    expect(gaClientId("_gax=GA1.1.123456789.1700000000")).toBe("");
    expect(gaClientId("_ga=GA1.1.123456789.1700000000", "?rs_test=1")).toBe("");
  });

  it("survives server-side sanitising", () => {
    expect(sanitizeAttribution({ ga_cid: "123456789.1700000000", other: "x" })).toEqual({ ga_cid: "123456789.1700000000" });
  });
});
