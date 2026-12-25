import { describe, expect, it } from "vitest";
import { bookingConfirmationEmail, quotationEmail } from "@/server/email/templates";
import { tripExtras } from "@/server/email/quotation-email";
import { quotationFilename } from "@/server/pdf/quotation";

const d = { quoteRef: "QT-2612-0001", inquiryRef: "RS-2612-0030", name: "Ahmed", pickup: "Riyadh", dropoff: "Madinah", date: "2026-12-20", time: "09:00", vehicle: "GMC Yukon", price: "SAR 1,800", validUntil: "2026-12-27", whatsapp: "+966 53 854 7672" };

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
  it("names the PDF by document type", () => {
    expect(quotationFilename("QT-1")).toBe("RideSaudi-Quotation-QT-1.pdf");
    expect(quotationFilename("QT-1", true)).toBe("RideSaudi-Booking-Confirmation-QT-1.pdf");
  });
});
