import { describe, expect, it } from "vitest";
import { businessHref, safeNext } from "@/lib/wa-business";
import { leadMessage, waLink } from "@/lib/messages";
import { alertContent } from "@/lib/deliver";

const ANDROID = "Mozilla/5.0 (Linux; Android 15; K) AppleWebKit/537.36 Chrome/140.0 Mobile Safari/537.36";
const b = { reference: "RS-1", pickup: "Riyadh", dropoff: "Dubai", pickupDate: "2030-01-02", pickupTime: "09:00", tripType: "one_way", adults: 2, children: 0, largeBags: 1, smallBags: 0, locale: "en" };

describe("WhatsApp Business links", () => {
  it("names the Business app on Android and keeps the whole message", () => {
    const text = "Hello A & B; price: SAR 900 #1\nمرحبًا";
    const href = waLink("0501234567", text)!;
    const out = businessHref(href, ANDROID);
    expect(out).toMatch(/^intent:\/\/send\?phone=966501234567&text=/);
    expect(out).toContain(";package=com.whatsapp.w4b;");
    expect(out.split("#")).toHaveLength(2);
    expect(new URLSearchParams(out.split("?")[1].split("#")[0]).get("text")).toBe(text);
    expect(decodeURIComponent(/browser_fallback_url=([^;]+);end$/.exec(out)![1])).toBe(href);
  });
  it("leaves iPhone, computers and other links alone", () => {
    const href = waLink("0501234567", "x")!;
    expect(businessHref(href, "Mozilla/5.0 (iPhone; CPU iPhone OS 19_0)")).toBe(href);
    expect(businessHref(href, "Mozilla/5.0 (Windows NT 10.0)")).toBe(href);
    expect(businessHref("mailto:a@example.com", ANDROID)).toBe("mailto:a@example.com");
  });
  it("sign-in only continues to CRM pages", () => {
    expect(safeNext("/admin/send/11111111-1111-1111-1111-111111111111/?to=driver")).toBeTruthy();
    for (const bad of ["https://evil.example/", "//evil.example", "/admin/login/", "/admin//evil", "/admin/../x", "/en/", null]) expect(safeNext(bad)).toBeNull();
  });
  it("the greeting carries the route in both languages", () => {
    expect(leadMessage("hello", b, { name: "Sara" })).toContain("Riyadh to Dubai");
    expect(leadMessage("hello", { ...b, locale: "ar" }, { name: "Sara" })).toContain("Riyadh إلى Dubai");
  });
  it("the alert email opens the send page, or WhatsApp directly when the lead was not saved", () => {
    const lead = { service: "airport", name: "A", phone: "+966501234567", pickup: "Riyadh", dropoff: "Doha", date: "2030-01-02", time: "09:00", receivedAt: "2030-01-01T00:00:00Z" } as never;
    const id = "11111111-1111-1111-1111-111111111111";
    expect(alertContent(lead, undefined, { reference: "RS-1", inquiryId: id }).html).toContain(`/admin/send/${id}/`);
    expect(alertContent(lead).html).toContain("https://wa.me/966501234567");
  });
});
