import { z } from "zod";
import { addDays } from "./quotation";

/**
 * Ride money. Client price = what the customer pays, driver price = what the driver gets, profit = the difference.
 * Only the driver price is stored; profit is always worked out, so the two can never disagree. Internal only: none of
 * this may appear in a customer or driver message, email or PDF.
 */
const r2 = (n: number) => Math.round(n * 100) / 100;

/** Completed rides count what was really received; before that the quoted price is the client price. */
export function clientPrice(r: { status: string; paid: number; quoted: number | null }): number | null {
  if (r.status === "completed" && r.paid > 0) return r.paid;
  return r.quoted ?? (r.paid > 0 ? r.paid : null);
}
export const profitOf = (client: number | null, driver: number | null) => (client === null || driver === null ? null : r2(client - driver));

/** One payment, with the driver price of its ride (null = not filled in yet). */
export type MoneyRow = {
  day: string; amount: number; inquiryId: string; status: string; ridePaid: number; quoted: number | null; driverCost: number | null;
  driverName: string | null; pickup: string; dropoff: string;
};
export type MoneySplit = { revenue: number; driver: number; profit: number; unknown: number };
const empty = (): MoneySplit => ({ revenue: 0, driver: 0, profit: 0, unknown: 0 });

/**
 * Splits one payment into driver price and profit. A deposit carries only its share of the driver price, so a ride paid
 * in two parts never shows a false loss in the first month. Without a driver price the money is "unknown", not profit.
 */
export function splitPayment(r: MoneyRow): MoneySplit {
  if (r.driverCost === null) return { revenue: r.amount, driver: 0, profit: 0, unknown: r.amount };
  const whole = r.status === "completed" ? r.ridePaid : Math.max(r.ridePaid, r.quoted ?? 0);
  const driver = r2(whole > 0 ? (r.driverCost * r.amount) / whole : 0);
  return { revenue: r.amount, driver, profit: r2(r.amount - driver), unknown: 0 };
}
export function sumMoney(rows: MoneyRow[]): MoneySplit {
  const t = rows.map(splitPayment).reduce((a, s) => ({ revenue: a.revenue + s.revenue, driver: a.driver + s.driver, profit: a.profit + s.profit, unknown: a.unknown + s.unknown }), empty());
  return { revenue: r2(t.revenue), driver: r2(t.driver), profit: r2(t.profit), unknown: r2(t.unknown) };
}

export type Period = "days" | "weeks" | "months";
export type Bucket = MoneySplit & { key: string; label: string; from: string; to: string };
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dm = (d: string) => `${Number(d.slice(8))} ${MONTHS[Number(d.slice(5, 7)) - 1]}`;

/** Empty periods stay in the chart, so a quiet week is visible as a gap. */
export function bucketMoney(rows: MoneyRow[], period: Period, today: string): Bucket[] {
  const spans: { key: string; label: string; from: string; to: string }[] = [];
  if (period === "days") for (let i = 13; i >= 0; i--) { const d = addDays(today, -i); spans.push({ key: d, label: dm(d), from: d, to: d }); }
  else if (period === "weeks") {
    // Weeks start on Sunday (Saudi working week).
    const start = addDays(today, -new Date(`${today}T00:00:00Z`).getUTCDay());
    for (let i = 11; i >= 0; i--) { const from = addDays(start, -7 * i); spans.push({ key: from, label: dm(from), from, to: addDays(from, 6) }); }
  } else {
    const y = Number(today.slice(0, 4)), m = Number(today.slice(5, 7)) - 1;
    for (let i = 11; i >= 0; i--) {
      const first = new Date(Date.UTC(y, m - i, 1)), last = new Date(Date.UTC(y, m - i + 1, 0));
      const from = first.toISOString().slice(0, 10);
      spans.push({ key: from.slice(0, 7), label: `${MONTHS[first.getUTCMonth()]} ${from.slice(2, 4)}`, from, to: last.toISOString().slice(0, 10) });
    }
  }
  return spans.map((s) => ({ ...s, ...sumMoney(rows.filter((r) => r.day >= s.from && r.day <= s.to)) }));
}

export type Ranked = MoneySplit & { name: string; rides: number };
/** Totals per driver or per route, highest profit first. */
export function rankMoney(rows: MoneyRow[], nameOf: (r: MoneyRow) => string): Ranked[] {
  const groups = new Map<string, MoneyRow[]>();
  for (const r of rows) { const k = nameOf(r); groups.set(k, [...(groups.get(k) ?? []), r]); }
  return [...groups].map(([name, g]) => ({ name, rides: new Set(g.map((r) => r.inquiryId)).size, ...sumMoney(g) }))
    .sort((a, b) => b.profit - a.profit || b.revenue - a.revenue);
}

/** Driver price as typed: empty is allowed because it is never required. */
export const driverCostInput = z.string().trim().refine((v) => v === "" || /^\d{1,9}(\.\d{1,2})?$/.test(v), "Enter the driver price like 2800");
