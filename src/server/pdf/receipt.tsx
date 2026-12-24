import "server-only";
import { renderToBuffer, Text, View } from "@react-pdf/renderer";
import { bookingRef } from "@/lib/messages";
import { money, paymentReceiptLabel } from "@/lib/quotation";
import { lines, registerFonts } from "./base";
import { Section, Ticket, TONE } from "./ticket";
import type { ReceiptBundle } from "../services/bookings";

/**
 * Receipt PDF (A4, English) with a green PAID stamp. Same look as the quotation so customers see one brand.
 * Only created for money that was really received (staff record the payment first), so the stamp is always true.
 */
export type ReceiptPdfData = {
  receipt: { reference: string; amount: string; currency: string; method: string; paidAt: Date; note?: string | null; quotationRef?: string | null };
  inquiry: {
    reference: string; pickup: string; dropoff: string; pickupDate: string; pickupTime: string; tripType: string;
    returnDate?: string | null; returnTime?: string | null; adults: number; children: number; infants: number;
    largeBags: number; smallBags: number; flightNo?: string | null;
  };
  customer: { name: string; email?: string | null; phone?: string | null };
  vehicle?: string | null;
};

export function ReceiptDoc({ d }: { d: ReceiptPdfData }) {
  const { receipt: r, inquiry: i, customer: c } = d;
  return (
    <Ticket
      pdfTitle={`RideSaudi receipt ${r.reference}`} title="Receipt" status="Payment received" tone={TONE.green}
      reference={bookingRef(r.quotationRef, i.reference)} dateLabel="Receipt number" date={r.reference}
      trip={i} customer={c} vehicle={d.vehicle} payment={paymentReceiptLabel(r.method)}
      totalLabel="Amount paid" amount={money(r.amount, r.currency)}
      amountNote={`Paid on ${r.paidAt.toLocaleDateString("en-GB", { timeZone: "Asia/Riyadh", day: "numeric", month: "long", year: "numeric" })}. Thank you for travelling with RideSaudi.`}
      stamp="PAID"
    >
      {lines(r.note).length ? <View style={{ marginTop: 14 }} wrap={false}><Section t="Notes" />{lines(r.note).map((x, k) => <Text key={k} style={{ marginBottom: 3 }}>{x}</Text>)}</View> : null}
    </Ticket>
  );
}

export async function renderReceiptPdf(d: ReceiptPdfData): Promise<Buffer> {
  registerFonts();
  return renderToBuffer(<ReceiptDoc d={d} />);
}

export const receiptFilename = (ref: string) => `RideSaudi-Receipt-${ref}.pdf`;

/** Maps a receipt row (joined with its booking and customer) to what the PDF needs. */
export function receiptPdfData(b: ReceiptBundle): ReceiptPdfData {
  const { receipt: r, inquiry: i, customer: c } = b;
  return {
    receipt: { reference: r.reference, amount: r.amount, currency: r.currency, method: r.method, paidAt: r.paidAt, note: r.note, quotationRef: b.quotationRef },
    inquiry: i, customer: c, vehicle: b.quotationVehicle ?? i.vehiclePref,
  };
}
