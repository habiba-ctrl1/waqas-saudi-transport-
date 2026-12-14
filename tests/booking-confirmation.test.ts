import { describe, expect, it } from "vitest";
import { bookingConfirmationEmail, quotationEmail } from "@/server/email/templates";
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
  it("names the PDF by document type", () => {
    expect(quotationFilename("QT-1")).toBe("RideSaudi-Quotation-QT-1.pdf");
    expect(quotationFilename("QT-1", true)).toBe("RideSaudi-Booking-Confirmation-QT-1.pdf");
  });
});
