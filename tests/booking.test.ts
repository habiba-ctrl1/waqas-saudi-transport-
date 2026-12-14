import { describe, expect, it } from "vitest";
import {
  bookingToEnquiry, buildBookingMessage, normalizePhone, riyadhToday, sanitizeBooking, validateBooking, vehicleFromFleetValue,
  type BookingInput,
} from "@/lib/booking";
import { suggestPlaces } from "@/components/booking/places";

const TODAY = "2026-12-14";
const base = (x: Partial<BookingInput> = {}): BookingInput => ({
  pickup: "Jeddah Airport (JED)", dropoff: "Makkah", date: "2026-12-20", passengers: 3, luggage: 2, vehicle: "suv",
  tripType: "one_way", returnDate: "", name: "Aisha Khan", phone: "0551234567", hours: "", service: "airport",
  locale: "en", source: "/en/", attribution: {}, website: "", startedAt: 1, ...x,
});

describe("validateBooking", () => {
  it("accepts a complete one-way booking", () => {
    expect(validateBooking(base(), TODAY)).toEqual({});
  });
  it("requires every field", () => {
    const e = validateBooking(base({ pickup: "", dropoff: "", date: "", name: "", phone: "", vehicle: "" as never, tripType: "" as never }), TODAY);
    expect(e).toMatchObject({ pickup: "required", dropoff: "required", date: "required", name: "required", phone: "required", vehicle: "required", tripType: "required" });
  });
  it("rejects past travel dates (one day of grace for clock skew) and impossible dates", () => {
    expect(validateBooking(base({ date: "2026-12-12" }), TODAY).date).toBe("pastDate");
    expect(validateBooking(base({ date: "2026-12-13" }), TODAY).date).toBeUndefined();
    expect(validateBooking(base({ date: "2026-02-30" }), TODAY).date).toBe("badDate");
    expect(validateBooking(base({ date: "20/12/2026" }), TODAY).date).toBe("badDate");
  });
  it("asks for a return date only on round trips, and never before the travel date", () => {
    expect(validateBooking(base({ tripType: "one_way", returnDate: "" }), TODAY).returnDate).toBeUndefined();
    expect(validateBooking(base({ tripType: "round_trip", returnDate: "" }), TODAY).returnDate).toBe("required");
    expect(validateBooking(base({ tripType: "round_trip", returnDate: "2026-12-19" }), TODAY).returnDate).toBe("returnBefore");
    expect(validateBooking(base({ tripType: "round_trip", returnDate: "2026-12-20" }), TODAY)).toEqual({});
  });
  it("checks passenger and luggage ranges", () => {
    expect(validateBooking(base({ passengers: 0 }), TODAY).passengers).toBe("range");
    expect(validateBooking(base({ passengers: 51 }), TODAY).passengers).toBe("range");
    expect(validateBooking(base({ passengers: NaN }), TODAY).passengers).toBe("range");
    expect(validateBooking(base({ luggage: 0 }), TODAY).luggage).toBeUndefined();
    expect(validateBooking(base({ luggage: -1 }), TODAY).luggage).toBe("range");
  });
  it("validates WhatsApp numbers", () => {
    for (const ok of ["+966 55 123 4567", "0551234567", "551234567", "00966551234567", "٠٥٥١٢٣٤٥٦٧", "+44 7700 900123"]) {
      expect(validateBooking(base({ phone: ok }), TODAY).phone, ok).toBeUndefined();
    }
    for (const bad of ["12345", "abc", "+966 12 345 6789", "+9665512345", "05512345678901234"]) {
      expect(validateBooking(base({ phone: bad }), TODAY).phone, bad).toBe("phone");
    }
  });
  it("rejects identical pickup and destination, but not on itinerary (duration) services", () => {
    expect(validateBooking(base({ dropoff: "jeddah airport (jed)" }), TODAY).dropoff).toBe("same");
    expect(validateBooking(base({ service: "chauffeur", pickup: "Riyadh", dropoff: "Riyadh" }), TODAY).dropoff).toBeUndefined();
  });
  it("requires a duration on the hourly service only", () => {
    expect(validateBooking(base({ service: "hourly", hours: "" }), TODAY).hours).toBe("required");
    expect(validateBooking(base({ service: "chauffeur", hours: "" }), TODAY).hours).toBeUndefined();
  });
  it("uses Riyadh's calendar date", () => {
    expect(riyadhToday(new Date("2026-12-14T21:30:00Z"))).toBe("2026-12-15");
    expect(riyadhToday(new Date("2026-12-14T20:59:00Z"))).toBe("2026-12-14");
  });
});

describe("normalizePhone", () => {
  it("normalises Saudi local numbers and Arabic digits to +966", () => {
    expect(normalizePhone("055 123 4567")).toBe("+966551234567");
    expect(normalizePhone("٠٥٥١٢٣٤٥٦٧")).toBe("+966551234567");
    expect(normalizePhone("00966 55 123 4567")).toBe("+966551234567");
    expect(normalizePhone("966551234567")).toBe("+966551234567");
    expect(normalizePhone("+44 7700 900123")).toBe("+447700900123");
  });
});

describe("sanitizeBooking", () => {
  it("ignores payloads that are not booking-form payloads", () => {
    expect(sanitizeBooking({ pickup: "x" })).toBeNull();
    expect(sanitizeBooking(null)).toBeNull();
  });
  it("coerces types, caps lengths, drops unknown enums and a return date on one-way trips", () => {
    const b = sanitizeBooking({
      booking: true, pickup: " A ".padEnd(400, "x"), dropoff: "B", date: "2026-12-20", passengers: "3", luggage: 2,
      vehicle: "tank", tripType: "one_way", returnDate: "2026-12-25", name: "N", phone: "0551234567", service: "nope",
      hours: "4", locale: "fr", startedAt: 5, attribution: { utm_source: "g", evil: "x" },
    })!;
    expect(b.pickup.length).toBe(160);
    expect(b.passengers).toBe(3);
    expect(b.vehicle).toBe("");
    expect(b.returnDate).toBe("");
    expect(b.service).toBe("intercity");
    expect(b.hours).toBe("");
    expect(b.locale).toBe("en");
    expect(b.attribution).toEqual({ utm_source: "g" });
  });
});

describe("bookingToEnquiry", () => {
  it("maps every field onto the existing enquiry columns (pickup time TBC, phone normalised)", () => {
    const e = bookingToEnquiry(base({ tripType: "round_trip", returnDate: "2026-12-24", vehicle: "staria", locale: "ar" }));
    expect(e).toMatchObject({
      service: "airport", pickup: "Jeddah Airport (JED)", dropoff: "Makkah", date: "2026-12-20", time: "TBC",
      passengers: "3", luggage: "2", tripType: "round_trip", returnDate: "2026-12-24", vehicle: "Hyundai Staria",
      name: "Aisha Khan", phone: "+966551234567", locale: "ar", consent: true,
    });
    expect(bookingToEnquiry(base({ vehicle: "not_sure" })).vehicle).toBe("");
    expect(bookingToEnquiry(base({ vehicle: "suv" })).vehicle).toBe("SUV / GMC");
  });
});

describe("buildBookingMessage", () => {
  it("follows the owner's English structure exactly", () => {
    expect(buildBookingMessage(base({ tripType: "round_trip", returnDate: "2026-12-24" }), "en")).toBe(
      [
        "Hello RideSaudi.com! I'd like to request a quote for a private transfer.",
        "",
        "Booking Details:",
        "• Pickup: Jeddah Airport (JED)",
        "• Destination: Makkah",
        "• Travel Date: Sun, 20 Dec 2026",
        "• Passengers: 3",
        "• Luggage: 2",
        "• Vehicle: SUV / GMC",
        "• Trip Type: Round Trip",
        "• Return Date: Thu, 24 Dec 2026",
        "",
        "Please share the availability and quotation.",
      ].join("\n"),
    );
  });
  it("leaves the return line out of one-way trips", () => {
    expect(buildBookingMessage(base(), "en")).not.toContain("Return Date");
  });
  it("writes a natural Arabic message with a Gregorian date and no English labels", () => {
    const m = buildBookingMessage(base({ pickup: "مطار جدة (JED)", dropoff: "مكة المكرمة", vehicle: "not_sure" }), "ar");
    expect(m).toContain("مرحباً RideSaudi.com");
    expect(m).toContain("• مكان الانطلاق: مطار جدة (JED)");
    expect(m).toContain("• نوع السيارة: غير متأكد (أرجو الترشيح)");
    expect(m).toContain("• نوع الرحلة: ذهاب فقط");
    expect(m).toMatch(/• تاريخ السفر: .*20.*2026/);
    expect(m).not.toMatch(/Pickup|Destination|Passengers|Vehicle/);
  });
  it("uses the brand name it is given", () => {
    expect(buildBookingMessage(base(), "en", "Taxi Saudi Arabia")).toMatch(/^Hello Taxi Saudi Arabia!/);
  });
});

describe("vehicleFromFleetValue / suggestPlaces", () => {
  it("maps vehicle-page models onto the four cards", () => {
    expect(vehicleFromFleetValue("Chevrolet Suburban")).toBe("suv");
    expect(vehicleFromFleetValue("Toyota Camry")).toBe("sedan");
    expect(vehicleFromFleetValue("Hyundai Staria")).toBe("staria");
    expect(vehicleFromFleetValue(undefined)).toBe("not_sure");
  });
  it("suggests places across languages and spellings", () => {
    expect(suggestPlaces("jed", "en")[0]).toBe("Jeddah Airport (JED)");
    expect(suggestPlaces("مكه", "ar")).toContain("مكة المكرمة");
    expect(suggestPlaces("makkah", "ar")).toContain("مكة المكرمة");
    expect(suggestPlaces("", "en")).toEqual([]);
  });
});
