import "server-only";
import { renderToBuffer, Text, View } from "@react-pdf/renderer";
import { money, paymentLabel } from "@/lib/quotation";
import type { QuotationBundle } from "../services/crm";
import { fmtDate, lines, registerFonts } from "./base";
import { Section, Ticket, TONE } from "./ticket";

const TextBlock = ({ t, v, bullets }: { t: string; v?: string | null; bullets?: boolean }) => lines(v).length ? (
  <View style={{ marginTop: 16 }} wrap={false}><Section t={t} />{lines(v).map((x, i) => <Text key={i} style={{ marginBottom: 3 }}>{bullets ? "•  " : ""}{x}</Text>)}</View>
) : null;

/** Quotation PDF (A4, English). An accepted quotation is the booking confirmation: same document, new heading. */
export function QuotationDoc({ b, issued }: { b: QuotationBundle; issued: Date }) {
  const { quote: q, inquiry: i, customer: c } = b;
  const confirmed = q.status === "accepted";
  return (
    <Ticket
      pdfTitle={`RideSaudi ${confirmed ? "booking confirmation" : "quotation"} ${q.reference}`}
      title={confirmed ? "Booking Confirmation" : "Quotation"} status={confirmed ? "Booking confirmed" : "Awaiting your confirmation"} tone={confirmed ? TONE.green : TONE.blue}
      reference={q.reference} dateLabel="Issued" date={issued.toLocaleDateString("en-GB", { timeZone: "Asia/Riyadh", day: "numeric", month: "long", year: "numeric" })}
      trip={i} customer={c} vehicle={q.vehicle} payment={paymentLabel(q.paymentMethod)}
      totalLabel={i.tripType === "round_trip" ? "Total for both journeys" : "Total price"} amount={money(q.amount, q.currency)}
      amountNote={confirmed ? undefined : `Valid until ${fmtDate(q.validUntil)}, subject to vehicle availability when you confirm.`}
    >
      <TextBlock t="Included" v={q.inclusions} bullets /><TextBlock t="Not included" v={q.exclusions} bullets /><TextBlock t="Notes" v={q.notes} />
    </Ticket>
  );
}

export async function renderQuotationPdf(b: QuotationBundle, issued = b.quote.sentAt ?? b.quote.createdAt): Promise<Buffer> {
  registerFonts();
  return renderToBuffer(<QuotationDoc b={b} issued={issued} />);
}

export const quotationFilename = (ref: string, confirmed = false) => `RideSaudi-${confirmed ? "Booking-Confirmation" : "Quotation"}-${ref}.pdf`;
