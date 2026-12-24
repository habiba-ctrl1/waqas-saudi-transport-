import Link from "next/link";
import type { Metadata } from "next";
import { requireAdmin } from "@/server/auth/session";
import { smartInbox } from "@/server/services/leads";
import { BUCKETS, BUCKET_INFO, type Bucket } from "@/lib/lead-triage";
import { Icon } from "../../_ui/icons";
import { Hero } from "../../_ui/parts";
import { LeadList, type LeadCard } from "./list";

export const metadata: Metadata = { title: "Smart inbox" };

export default async function Leads({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requireAdmin();
  const [sp, box] = await Promise.all([searchParams, smartInbox()]);
  const c = box.counts;
  // Without a choice, open the first section that has work in it.
  const tab: Bucket = (BUCKETS as readonly string[]).includes(sp.tab ?? "") ? (sp.tab as Bucket) : c.price ? "price" : c.follow ? "follow" : c.past_price ? "past_price" : c.past_silent ? "past_silent" : "price";
  const cards: LeadCard[] = box.leads.filter((l) => l.bucket === tab).map((l) => ({
    id: l.id, reference: l.reference, name: l.name, phone: l.phone, email: l.email, pickup: l.pickup, dropoff: l.dropoff, pickupDate: l.pickupDate, pickupTime: l.pickupTime,
    tripType: l.tripType, returnDate: l.returnDate, returnTime: l.returnTime, adults: l.adults, children: l.children, largeBags: l.largeBags, smallBags: l.smallBags, vehiclePref: l.vehiclePref, locale: l.locale,
    heat: l.heat, score: l.score, reasons: l.reasons, next: l.next, canClose: l.canClose, daysToTrip: l.daysToTrip,
    sorry: l.sorry,
    priceSentAt: l.priceSentAt?.toISOString() ?? null, amount: l.priceSentAmount ?? l.quoted, lastContactAt: l.lastContactAt?.toISOString() ?? null, contactCount: l.contactCount,
  }));
  const tabLink = (b: Bucket) => (
    <Link key={b} href={`/admin/leads/?tab=${b}`} aria-current={tab === b ? "page" : undefined} className={`lane-tab ${b}`}>
      <span>{BUCKET_INFO[b].label}</span><b>{c[b]}</b>
    </Link>
  );
  return (
    <>
      <Hero image="/images/services/airport-pickup-luggage-loading.webp" title="Smart inbox" sub={`${c.price + c.follow} to do now${box.hot ? `, ${box.hot} hot` : ""}. ${c.past_price + c.past_silent} with a travel date that has passed.`} />
      <div className="lane-tabs">
        <section><h2><Icon.spark />New customers <small>travel date ahead</small></h2><div>{tabLink("price")}{tabLink("follow")}{tabLink("waiting")}</div></section>
        <section><h2><Icon.clock />Old customers <small>travel date passed</small></h2><div>{tabLink("past_price")}{tabLink("past_silent")}</div></section>
      </div>
      <p className="muted" style={{ marginBottom: 12 }}>{BUCKET_INFO[tab].hint}</p>
      <LeadList key={tab} tab={tab} cards={cards} />
    </>
  );
}
