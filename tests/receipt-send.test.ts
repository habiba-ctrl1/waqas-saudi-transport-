import { beforeEach, describe, expect, it, vi } from "vitest";

// The CRM buttons that send the receipt: a customer without an email must never be completed "silently" again.
const IID = "11111111-1111-4111-8111-111111111111", RID = "22222222-2222-4222-8222-222222222222";
const st = vi.hoisted(() => ({ email: null as string | null, receipts: [] as { voidedAt: Date | null }[], taken: false }));
const m = vi.hoisted(() => ({ send: vi.fn(), sent: vi.fn(), complete: vi.fn(), status: vi.fn() }));
const row = () => ({ inquiry: { id: IID }, customer: { id: "c1", name: "Test", email: st.email } });

vi.mock("next/cache", () => ({ revalidatePath: () => {} }));
vi.mock("@/server/auth/session", () => ({ requireAdmin: async () => ({ id: "a", email: "a@example.com", role: "owner" }) }));
vi.mock("@/server/services/crm", async (orig) => ({
  ...(await orig<object>()), setInquiryStatus: m.status,
  getInquiry: async () => ({ ...row(), receipts: st.receipts, quotes: [] }),
  setCustomerEmail: async (_c: string, _i: string, e: string) => { if (st.taken) throw new Error("duplicate"); st.email = e.toLowerCase(); },
}));
vi.mock("@/server/services/bookings", async (orig) => ({
  ...(await orig<object>()), completeTrip: m.complete, markReceiptSent: m.sent,
  getReceipt: async () => ({ ...row(), receipt: { id: RID, reference: "RC-1", voidedAt: null } }),
}));
vi.mock("@/server/email/crm-emails", () => ({ sendReceiptEmail: m.send, sendThankYouEmail: vi.fn() }));

import { changeStatus, completeBooking, resendReceipt } from "@/app/admin/(app)/inquiries/[id]/actions";

const form = (o: Record<string, string>) => { const f = new FormData(); for (const [k, v] of Object.entries(o)) f.set(k, v); return f; };
const pay = { id: IID, amount: "800", method: "cash", paidOn: "2026-12-26", sendReceipt: "1" };

beforeEach(() => {
  vi.clearAllMocks();
  Object.assign(st, { email: null, receipts: [], taken: false });
  m.send.mockResolvedValue({ status: "accepted", logId: "" });
  m.complete.mockResolvedValue({ id: RID, reference: "RC-1" });
});

describe("receipt and review link by email", () => {
  it("sends an existing receipt to an email typed next to the button", async () => {
    const r = await resendReceipt({}, form({ receiptId: RID, email: "New@Example.com" }));
    expect(r.ok).toContain("new@example.com");
    expect(m.send.mock.calls[0][0].customer.email).toBe("new@example.com");
    expect(m.sent).toHaveBeenCalledWith(RID, "new@example.com", expect.anything());
  });
  it("asks for the email when there is none", async () => {
    expect((await resendReceipt({}, form({ receiptId: RID }))).error).toContain("email");
    expect(m.send).not.toHaveBeenCalled();
  });
  it("Mark completed records the payment and sends to the typed email", async () => {
    const r = await completeBooking({}, form({ ...pay, email: "a@b.com" }));
    expect(r.ok).toContain("a@b.com");
    expect(m.complete).toHaveBeenCalledOnce();
    expect(m.send).toHaveBeenCalledOnce();
  });
  it("records no payment when the typed email is wrong or taken", async () => {
    expect((await completeBooking({}, form({ ...pay, email: "nope" }))).error).toBeTruthy();
    st.taken = true;
    expect((await completeBooking({}, form({ ...pay, email: "a@b.com" }))).error).toContain("Another customer");
    expect(m.complete).not.toHaveBeenCalled();
  });
  it("keeps an email that is already saved", async () => {
    st.email = "old@example.com";
    await resendReceipt({}, form({ receiptId: RID, email: "other@example.com" }));
    expect(m.send.mock.calls[0][0].customer.email).toBe("old@example.com");
  });
  it("the status menu cannot complete a trip without a receipt", async () => {
    expect((await changeStatus({}, form({ id: IID, status: "completed" }))).error).toContain("Mark completed & send receipt");
    expect(m.status).not.toHaveBeenCalled();
    st.receipts = [{ voidedAt: null }];
    expect((await changeStatus({}, form({ id: IID, status: "completed" }))).ok).toBeTruthy();
  });
});
