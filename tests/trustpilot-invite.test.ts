import { beforeEach, describe, expect, it, vi } from "vitest";
import { crmSettingsInput, DEFAULT_SETTINGS } from "@/lib/crm-settings";

const INVITE = "example.com+0123456789@invite.trustpilot.com";
const m = vi.hoisted(() => ({ send: vi.fn(), earlier: [] as { id: string }[], invite: "" }));
vi.mock("@/server/services/settings", async () => {
  const { DEFAULT_SETTINGS: d } = await import("@/lib/crm-settings");
  return { getSettings: async () => ({ ...d, trustpilotInvite: m.invite }) };
});
vi.mock("@/server/email/send", () => ({
  emailConfig: () => ({ provider: "resend", from: "a@example.com", adminTo: ["staff@example.com"] }),
  sendEmail: m.send,
}));
vi.mock("@/server/pdf/receipt", () => ({ receiptFilename: () => "r.pdf", receiptPdfData: () => ({}), renderReceiptPdf: async () => Buffer.from("x") }));
vi.mock("@/server/db/client", async (orig) => ({
  ...(await orig<object>()),
  db: () => ({ select: () => ({ from: () => ({ innerJoin: () => ({ where: () => ({ limit: async () => m.earlier }) }) }) }) }),
}));

import { sendReceiptEmail, sendThankYouEmail } from "@/server/email/crm-emails";

const customer = { name: "Sara", email: "sara@example.com" };
const thanks = () => sendThankYouEmail({ inquiry: { id: "i1", reference: "RS-1", locale: "en" }, customer }, { attemptKey: "1" });
const receipt = () => sendReceiptEmail({
  receipt: { id: "r1", reference: "RC-1", amount: "100", currency: "SAR", method: "cash" },
  inquiry: { id: "i1", reference: "RS-1", pickup: "A", dropoff: "B", locale: "en" }, customer, quotationRef: null,
} as unknown as Parameters<typeof sendReceiptEmail>[0], { attemptKey: "1" });
const bcc = () => m.send.mock.calls[0][0].bcc;

describe("Trustpilot invitation copy", () => {
  beforeEach(() => { m.send.mockReset().mockResolvedValue({ status: "accepted", logId: "l" }); m.earlier = []; m.invite = INVITE; });

  it("goes on the first receipt email, next to the staff copy", async () => {
    await receipt();
    expect(m.send.mock.calls[0][0].to).toBe(customer.email);
    expect(bcc()).toEqual(["staff@example.com", INVITE]);
  });
  it("is left off when a receipt email was already accepted for the booking", async () => {
    m.earlier = [{ id: "old" }];
    await receipt();
    expect(bcc()).toEqual(["staff@example.com"]);
  });
  it("is left off when no address is set", async () => {
    m.invite = "";
    await receipt();
    expect(bcc()).toEqual(["staff@example.com"]);
  });
  it("never goes on the thank-you email too", async () => {
    await thanks();
    expect(bcc()).toEqual(["staff@example.com"]);
  });
  it("settings accept it only in its own box", () => {
    const ok = (v: object) => crmSettingsInput.safeParse({ ...DEFAULT_SETTINGS, ...v }).success;
    expect(ok({ trustpilotInvite: INVITE })).toBe(true);
    expect(ok({ trustpilotInvite: "me@gmail.com" })).toBe(false);
    expect(ok({ bccEmails: INVITE })).toBe(false);
  });
});
