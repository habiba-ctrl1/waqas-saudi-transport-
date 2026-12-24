import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Font } from "@react-pdf/renderer";

/**
 * Fonts, logo and small formatters shared by the customer PDFs. Customer-entered text may be Arabic, so every text run
 * falls back to Tajawal (its letters carry their dots, which react-pdf misplaces in Noto Sans Arabic). Fonts ship in the repo (SIL OFL, see fonts/OFL-LICENSE.txt) and are traced into the
 * server bundle through next.config.ts outputFileTracingIncludes.
 */
const FONT_DIR = join(process.cwd(), "src", "server", "pdf", "fonts");
let registered = false;
let logo: Buffer | null | undefined;
export const logoData = () => {
  if (logo === undefined) { try { logo = readFileSync(join(process.cwd(), "public", "logo.png")); } catch { logo = null; } }
  return logo;
};
export function registerFonts() {
  if (registered) return;
  Font.register({ family: "Noto", fonts: [
    { src: join(FONT_DIR, "noto-sans-latin-400-normal.woff"), fontWeight: 400 },
    { src: join(FONT_DIR, "noto-sans-latin-700-normal.woff"), fontWeight: 700 },
  ] });
  Font.register({ family: "Arabic", fonts: [
    { src: join(FONT_DIR, "tajawal-arabic-400-normal.woff"), fontWeight: 400 },
    { src: join(FONT_DIR, "tajawal-arabic-700-normal.woff"), fontWeight: 700 },
  ] });
  // Never hyphenate names or addresses.
  Font.registerHyphenationCallback((w) => [w]);
  registered = true;
}

export const lines = (t?: string | null) => (t ?? "").split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
export const fmtDate = (ymd?: string | null) => {
  if (!ymd) return "";
  const d = new Date(`${ymd}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? ymd : d.toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "long", year: "numeric" });
};

/** "2 bags" when only one kind was given, "1 large, 2 small" when both. */
export function bagText(large?: number | null, small?: number | null) {
  const l = large ?? 0, sm = small ?? 0;
  if (l && sm) return `${l} large, ${sm} small`;
  if (l) return `${l} bag${l === 1 ? "" : "s"}`;
  if (sm) return `${sm} small bag${sm === 1 ? "" : "s"}`;
  return "";
}
