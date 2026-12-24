import "server-only";
import { Circle, Document, Image, Line, Page, Path, Svg, Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";
import { CONTACT } from "@/config/contact";
import { prettyTime } from "@/lib/messages";
import { bagText, fmtDate, logoData } from "./base";

/**
 * Shared look of every customer document (quotation, booking confirmation, receipt): brand header, route card with a
 * tear line, passenger and trip details, price table. Approved by the owner on 2026-12-23: passenger details and
 * pricing only, no "before your trip" or cancellation sections.
 */
const NAVY = "#0B1F3A", BLUE = "#1F6FC0", SKY = "#5CC3F5", MUTED = "#56657a", PALE = "#EFF6FC", LINE = "#d7e1ec";
export const TONE = { green: "#12805C", blue: "#1F6FC0" };

export type TicketTrip = {
  pickup: string; dropoff: string; pickupDate: string; pickupTime: string; tripType: string; returnDate?: string | null; returnTime?: string | null;
  adults: number; children: number; infants: number; largeBags: number; smallBags: number; flightNo?: string | null;
};
export type TicketProps = {
  pdfTitle: string; title: string; status: string; tone: string;
  reference: string; dateLabel: string; date: string;
  trip: TicketTrip; customer: { name: string; phone?: string | null; email?: string | null };
  vehicle?: string | null; payment: string;
  totalLabel: string; amount: string; amountNote?: string;
  stamp?: string; children?: ReactNode;
};

const Label = ({ t, c = MUTED }: { t: string; c?: string }) => <Text style={{ fontSize: 7, letterSpacing: 1, color: c, marginBottom: 3 }}>{t.toUpperCase()}</Text>;
export const Section = ({ t }: { t: string }) => <Text style={{ fontSize: 11.5, fontWeight: 700, color: BLUE, marginBottom: 4 }}>{t}</Text>;
const Info = ({ k, v }: { k: string; v?: string | null }) => v ? (
  <View style={{ flexDirection: "row", paddingVertical: 5.5, borderBottomWidth: 0.7, borderBottomColor: LINE }} wrap={false}>
    <Text style={{ width: 74, color: MUTED }}>{k}</Text><Text style={{ flex: 1, fontWeight: 700 }}>{v}</Text>
  </View>
) : null;

/** City names print large; full street addresses step down so they always fit the card. */
const placeSize = (s: string) => (s.length <= 10 ? 24 : s.length <= 17 ? 17 : s.length <= 45 ? 12 : 9.5);
const Place = ({ k, v, right }: { k: string; v: string; right?: boolean }) => (
  <View style={{ width: 176, alignItems: right ? "flex-end" : "flex-start" }}>
    <Label t={k} c={SKY} /><Text style={{ color: "#fff", fontSize: placeSize(v), fontWeight: 700, textAlign: right ? "right" : "left" }}>{v}</Text>
  </View>
);
const Cell = ({ k, v }: { k: string; v: string }) => <View style={{ flex: 1, paddingRight: 8 }}><Label t={k} c={SKY} /><Text style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>{v}</Text></View>;

const Route = () => (
  <Svg width={128} height={34} viewBox="0 0 170 40">
    <Line x1={8} y1={33} x2={162} y2={33} stroke={SKY} strokeWidth={1.5} strokeDasharray="5 4" />
    <Circle cx={5} cy={33} r={4} fill={SKY} /><Circle cx={165} cy={33} r={4} fill="#fff" />
    <Path d="M58 28v-7q0-3 4-4l9-2 9-7q2-1 5-1h11q4 0 6 2l7 6 7 2q3 1 3 4v7z" fill="#fff" />
    <Path d="M76 15l7-5h6v5zM92 10h5q2 0 3 1l5 4H92z" fill={NAVY} />
    <Circle cx={72} cy={28} r={5.5} fill={NAVY} stroke="#fff" strokeWidth={2} /><Circle cx={106} cy={28} r={5.5} fill={NAVY} stroke="#fff" strokeWidth={2} />
  </Svg>
);
const Notch = ({ side }: { side: "left" | "right" }) => <View style={{ position: "absolute", top: -8, [side]: -8, width: 16, height: 16, borderRadius: 8, backgroundColor: "#fff" }} />;

export function Ticket(p: TicketProps) {
  const { trip: t, customer: c } = p;
  const round = t.tripType === "round_trip";
  const n = (k: number, one: string, many: string) => (k ? `${k} ${k === 1 ? one : many}` : "");
  const pax = [n(t.adults, "adult", "adults"), n(t.children, "child", "children"), n(t.infants, "infant", "infants")].filter(Boolean).join(", ");
  return (
    <Document title={p.pdfTitle} author="RideSaudi">
      <Page size="A4" style={{ fontFamily: ["Noto", "Arabic"] as unknown as string, fontSize: 9.5, color: NAVY, paddingBottom: 84 }}>
        <View style={{ height: 6, backgroundColor: BLUE }} fixed />
        <View style={{ paddingHorizontal: 36, paddingTop: 22 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image has no alt */}
            {logoData() ? <Image src={{ data: logoData()!, format: "png" }} style={{ width: 130, height: 58, objectFit: "contain", objectPosition: "left" }} /> : <Text style={{ fontSize: 20, fontWeight: 700 }}>RideSaudi</Text>}
            <View style={{ alignItems: "flex-end" }}>
              <Text style={{ fontSize: 21, fontWeight: 700 }}>{p.title}</Text>
              <View style={{ backgroundColor: p.tone, borderRadius: 10, paddingVertical: 4, paddingHorizontal: 11, marginTop: 5 }}>
                <Text style={{ color: "#fff", fontWeight: 700, fontSize: 8, letterSpacing: 0.8 }}>{p.status.toUpperCase()}</Text>
              </View>
            </View>
          </View>

          <View style={{ backgroundColor: NAVY, borderTopLeftRadius: 10, borderTopRightRadius: 10, padding: 20, paddingBottom: 22 }} wrap={false}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <Place k="From" v={t.pickup} /><Route /><Place k="To" v={t.dropoff} right />
            </View>
            <View style={{ flexDirection: "row", marginTop: 20 }}>
              <Cell k="Travel date" v={fmtDate(t.pickupDate)} /><Cell k="Pickup time" v={prettyTime(t.pickupTime)} /><Cell k="Trip type" v={round ? "Round trip" : "One way"} />
            </View>
            {round && t.returnDate ? <View style={{ flexDirection: "row", marginTop: 12 }}><Cell k="Return date" v={fmtDate(t.returnDate)} /><Cell k="Return time" v={prettyTime(t.returnTime)} /><View style={{ flex: 1 }} /></View> : null}
          </View>
          <View style={{ backgroundColor: PALE, borderBottomLeftRadius: 10, borderBottomRightRadius: 10, paddingVertical: 15, paddingHorizontal: 20, flexDirection: "row", justifyContent: "space-between" }} wrap={false}>
            <Notch side="left" /><Notch side="right" />
            <View><Label t="Booking reference" /><Text style={{ fontSize: 14, fontWeight: 700 }}>{p.reference}</Text></View>
            <View style={{ alignItems: "flex-end" }}><Label t={p.dateLabel} /><Text style={{ fontSize: 14, fontWeight: 700 }}>{p.date}</Text></View>
          </View>

          <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 24 }}>
            <View style={{ width: "48%" }}><Section t="Passenger details" /><Info k="Name" v={c.name} /><Info k="Mobile" v={c.phone} /><Info k="Email" v={c.email} /></View>
            <View style={{ width: "48%" }}><Section t="Trip details" /><Info k="Vehicle" v={p.vehicle} /><Info k="Passengers" v={pax} /><Info k="Luggage" v={bagText(t.largeBags, t.smallBags)} /><Info k="Flight" v={t.flightNo} /><Info k="Payment" v={p.payment} /></View>
          </View>

          <View style={{ marginTop: 24 }} wrap={false}>
            <Section t="Pricing" />
            <View style={{ borderWidth: 1, borderColor: LINE, borderRadius: 8 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", backgroundColor: PALE, paddingVertical: 7, paddingHorizontal: 14, borderTopLeftRadius: 7, borderTopRightRadius: 7 }}><Text style={{ color: MUTED, fontSize: 8.5 }}>Description</Text><Text style={{ color: MUTED, fontSize: 8.5 }}>Amount</Text></View>
              <View style={{ flexDirection: "row", justifyContent: "space-between", paddingVertical: 11, paddingHorizontal: 14 }}>
                <View style={{ width: "70%" }}>
                  <Text style={{ fontWeight: 700 }}>{t.pickup} to {t.dropoff}</Text>
                  <Text style={{ color: MUTED, fontSize: 8.5, marginTop: 2 }}>{round ? "Round trip" : "One way"}, private {p.vehicle ? "ride" : "vehicle"} with driver{p.vehicle ? `, ${p.vehicle}` : ""}</Text>
                </View>
                <Text style={{ fontWeight: 700 }}>{p.amount}</Text>
              </View>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: NAVY, paddingVertical: 11, paddingHorizontal: 14, borderBottomLeftRadius: 7, borderBottomRightRadius: 7 }}>
                <Text style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>{p.totalLabel}</Text><Text style={{ color: "#fff", fontSize: 20, fontWeight: 700 }}>{p.amount}</Text>
              </View>
            </View>
            {p.amountNote ? <Text style={{ color: MUTED, fontSize: 8.5, marginTop: 6 }}>{p.amountNote}</Text> : null}
          </View>
          {p.stamp ? (
            <View wrap={false} style={{ alignSelf: "flex-end", marginTop: 24, marginRight: 20, transform: "rotate(-8deg)", borderWidth: 3.5, borderColor: TONE.green, borderRadius: 8, paddingHorizontal: 22, paddingVertical: 4 }}>
              <Text style={{ color: TONE.green, fontSize: 30, fontWeight: 700, letterSpacing: 4 }}>{p.stamp}</Text>
            </View>
          ) : null}
          {p.children}
        </View>
        <View fixed style={{ position: "absolute", left: 0, right: 0, bottom: 0, backgroundColor: NAVY, paddingVertical: 14, paddingHorizontal: 36, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <View><Label t="WhatsApp" c={SKY} /><Text style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>+{CONTACT.whatsapp}</Text></View>
          <View style={{ alignItems: "flex-end" }}><Text style={{ color: "#fff" }}>{CONTACT.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}</Text><Text style={{ color: "#c4d3e4", marginTop: 2 }}>{CONTACT.email}</Text></View>
        </View>
      </Page>
    </Document>
  );
}
