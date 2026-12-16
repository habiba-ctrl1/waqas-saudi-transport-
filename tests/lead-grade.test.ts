import { describe, expect, it } from "vitest";
import { checkLead, gradeLead, leadGradeLine, normaliseForMatch } from "@/lib/lead-quality";
import { emptyEnquiry } from "@/lib/enquiry";

const full = {
  ...emptyEnquiry(), service: "intercity", name: "Sara", phone: "+966500000000", pickup: "Jeddah Airport", dropoff: "Makkah hotel",
  date: "2030-01-02", time: "09:00", passengers: "4", luggage: "4",
};
const grade = (over: Partial<typeof full>) => { const d = { ...full, ...over }; return gradeLead(d, checkLead(d)); };

describe("gradeLead (buying intent A-D)", () => {
  it("A: complete private request", () => {
    expect(grade({}).grade).toBe("A");
  });

  it("B: private request with details missing", () => {
    expect(grade({ date: "", passengers: "" }).grade).toBe("B");
  });

  it("C: shared seats, per-person fares and cheapest-ride asks, English and Arabic", () => {
    for (const notes of [
      "Is this a shared ride?", "Price per person please", "I need one seat only", "carpool to Riyadh", "what is your cheapest option",
      "أبغى مقعد واحد", "كم السعر للنفر", "توصيل مشترك من جدة", "أرخص سعر لو سمحت", "سيارة مشتركة",
    ]) expect(grade({ notes }).grade, notes).toBe("C");
  });

  it("does not flag child seats, baby seats or a private hire as shared", () => {
    for (const notes of ["Need 2 child seats", "baby seat for a 1 year old", "car seat please", "We are hiring a GMC for the family", "كرسي أطفال"]) {
      expect(grade({ notes }).grade, notes).toBe("A");
    }
  });

  it("D: job seekers, driver recruitment and link sellers", () => {
    for (const notes of ["I am looking for a job as driver", "Driver vacancy?", "We sell backlinks and guest post", "ابحث عن وظيفة سائق", "توظيف سائقين"]) {
      expect(grade({ notes }).grade, notes).toBe("D");
    }
  });

  it("D: pickup and destination identical for a transfer, but not for hourly chauffeur hire", () => {
    expect(grade({ pickup: "Riyadh", dropoff: "riyadh" }).grade).toBe("D");
    expect(grade({ service: "hourly", pickup: "Riyadh", dropoff: "Riyadh" }).grade).toBe("A");
  });

  it("an invalid message outranks a shared-ride phrase", () => {
    expect(grade({ notes: "looking for a job, shared taxi also ok" }).grade).toBe("D");
  });

  it("normalises Arabic letter variants and the staff line reads plainly", () => {
    expect(normaliseForMatch("أرخص  إلى مكّة")).toBe("ارخص الي مكه");
    expect(leadGradeLine(grade({}))).toBe("Lead grade: A (complete details for a private vehicle).");
  });
});

describe("alert email uses the grade and check stored with the inquiry", () => {
  it("a booking-form lead (pickup time TBC by design) is not called incomplete, and shows grade A", async () => {
    const { alertContent } = await import("@/lib/deliver");
    const lead = { ...full, time: "TBC", receivedAt: "2030-01-01T00:00:00Z" };
    const check = checkLead(lead, { optional: ["time"] });
    const g = gradeLead(lead, check);
    const msg = alertContent(lead, undefined, { reference: "RS-3001-0001", check, grade: g });
    expect(msg.subject).toBe("NEW BOOKING REQUEST – Jeddah Airport to Makkah hotel – RS-3001-0001");
    expect(msg.html).toContain("GRADE A");
    expect(msg.text).toContain("Lead grade: A - complete details for a private vehicle");
  });

  it("puts a low-intent grade in the subject", async () => {
    const { alertContent } = await import("@/lib/deliver");
    const lead = { ...full, notes: "price per person, shared taxi", receivedAt: "2030-01-01T00:00:00Z" };
    const msg = alertContent(lead, undefined, { reference: "RS-3001-0002" });
    expect(msg.subject).toContain("(grade C: asks for a shared seat, per-person fare or the cheapest ride)");
  });
});
