import { describe, expect, it } from "vitest";
import { bookingConfirmationEmail, quotationEmail } from "@/server/email/templates";
import { tripExtras } from "@/server/email/quotation-email";
import { emailTime } from "@/lib/messages";
import { crmPickupTime } from "@/lib/quotation";
import { quotationFilename } from "@/server/pdf/quotation";

const d = { quoteRef: "QT-2612-0001", inquiryRef: "RS-2612-0030", name: "Ahmed", pickup: "Riyadh", dropoff: "Madinah", date: "2026-12-20", time: "09:00", vehicle: "GMC Yukon", price: "SAR 1,800", validUntil: "2026-12-27" };

describe("booking confirmation", () => {
  it("is a confirmation, not a quotation (EN)", () => {
    const m = bookingConfirmationEmail(d);
    expect(m.subject).toContain("Booking confirmed");
    expect(m.html).toContain("your booking is confirmed");
    expect(m.text).toContain("SAR 1,800");
    expect(quotationEmail(d).subject).toContain("quotation");
  });
  it("has native Arabic with RTL", () => {
    const m = bookingConfirmationEmail({ ...d, locale: "ar" });
    expect(m.subject).toContain("تأكيد الحجز");
    expect(m.html).toContain('dir="rtl"');
  });
  it("shows passengers, luggage and payment, and leaves out empty rows", () => {
    const trip = { locale: "en", adults: 5, children: 1, infants: 0, largeBags: 5, smallBags: 0, returnDate: null, returnTime: null } as Parameters<typeof tripExtras>[0];
    const m = bookingConfirmationEmail({ ...d, ...tripExtras(trip, "cash") });
    for (const x of ["5 adults, 1 child", "5 bags", "Cash on pickup", "SAR 1,800"]) { expect(m.html).toContain(x); expect(m.text).toContain(x); }
    expect(m.html).not.toContain("Return");
    expect(m.text).not.toContain("Return");
    const ar = bookingConfirmationEmail({ ...d, locale: "ar", ...tripExtras({ ...trip, locale: "ar" }, "cash") });
    expect(ar.html).toContain("البالغون: 5، الأطفال: 1");
    expect(ar.html).not.toContain("Cash on pickup");
  });
  it("never asks the customer to confirm on WhatsApp", () => {
    for (const locale of ["en", "ar"]) for (const m of [bookingConfirmationEmail({ ...d, locale }), quotationEmail({ ...d, locale })]) {
      expect(m.html).not.toMatch(/on WhatsApp|عبر واتساب|على واتساب|wa\.me\/\d+\?text/);
      expect(m.text).not.toMatch(/WhatsApp|واتساب/);
    }
    expect(bookingConfirmationEmail(d).text).toContain("nothing more you need to do");
  });
  it("accepts a booking without an agreed pickup time and says so to the customer", () => {
    expect(crmPickupTime.parse("")).toBe("TBC");
    expect(crmPickupTime.parse("TBC")).toBe("TBC");
    expect(crmPickupTime.parse("09:30")).toBe("09:30");
    expect(crmPickupTime.safeParse("morning").success).toBe(false);
    expect([emailTime("13:30", false), emailTime("13:30", true)]).toEqual(["1:30 PM", "13:30"]);
    expect(emailTime("TBC", false)).toContain("to be confirmed");
    expect(emailTime("TBC", true)).not.toContain("TBC");
  });
  it("names the PDF by document type", () => {
    expect(quotationFilename("QT-1")).toBe("RideSaudi-Quotation-QT-1.pdf");
    expect(quotationFilename("QT-1", true)).toBe("RideSaudi-Booking-Confirmation-QT-1.pdf");
  });
});
