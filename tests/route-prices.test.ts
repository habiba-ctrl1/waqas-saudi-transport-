import { describe, expect, it } from "vitest";
import { getPage } from "@/content/registry";
import { PRICE_FROM } from "@/content/prices";
import en from "../messages/en.json";
import ar from "../messages/ar.json";

const RD = "services/intercity-transfers/riyadh-to-dammam";

describe("owner starting prices, 19 Dec 2026", () => {
  it("uses only the figures the owner gave, on the Riyadh and Dammam route both ways", () => {
    const priced = Object.entries(PRICE_FROM).filter(([, r]) => r.sedan !== null || r.gmc !== null || r.staria !== null).map(([p]) => p).sort();
    expect(priced).toEqual([RD, "services/intercity-transfers/dammam-to-riyadh"].sort());
    for (const p of priced) expect(PRICE_FROM[p]).toEqual({ sedan: 650, gmc: 1000, staria: 900 });
  });

  it("rewrites the summary table's price row on the priced page only", () => {
    const en1 = getPage(RD)!.copy.en.table!.rows.find((r) => r[0] === "Price")![1];
    const ar1 = getPage(RD)!.copy.ar.table!.rows.find((r) => r[0] === "السعر")![1];
    expect(en1).toBe("From SAR: sedan 650, GMC Yukon 1,000, Staria 900, one way; final price confirmed on WhatsApp");
    expect(ar1).toContain("ريال");
    expect(en1).not.toMatch(/no fixed fare/);
    const other = getPage("services/intercity-transfers/riyadh-to-jeddah")!.copy.en.table?.rows.find((r) => r[0] === "Price");
    if (other) expect(other[1]).toMatch(/no fixed fare/);
  });

  it("has every price-card string in both languages", () => {
    for (const k of ["titleAsk", "noteAsk", "ask", "book", "quote", "waPriced", "waAsk"]) {
      expect((en.prices as Record<string, unknown>)[k], `en ${k}`).toBeTruthy();
      expect((ar.prices as Record<string, unknown>)[k], `ar ${k}`).toBeTruthy();
    }
    expect(en.prices.waPriced).toContain("{amount}");
    expect(ar.prices.waAsk).toContain("{route}");
  });
});
