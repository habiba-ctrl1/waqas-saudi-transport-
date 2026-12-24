/**
 * One-time data for the smart CRM (2026-12-24), as the owner asked: the first three drivers and the driver price of the
 * completed 3000 SAR ride. Safe to run twice. Needs migration 0005.
 *   ENV_FILE=<.env.local> node scripts/crm-smart-setup.mjs          shows what would change
 *   ENV_FILE=<.env.local> node scripts/crm-smart-setup.mjs --apply  saves it
 */
import { config } from "dotenv";
import postgres from "postgres";
config({ path: process.env.ENV_FILE || ".env.local", quiet: true });
const apply = process.argv.includes("--apply");
const s = postgres(process.env.DATABASE_URL, { ssl: process.env.DATABASE_SSL === "disable" ? false : "require", prepare: false, max: 1 });
const DRIVERS = [
  { name: "Shiraz", areas: ["jeddah", "makkah", "madinah"], vehicle: null, notes: "Jeddah, Makkah and Madinah rides" },
  { name: "Ajmal", areas: ["cross_border", "uae", "riyadh"], vehicle: "GMC", notes: "Cross-border, for example Riyadh to Dubai" },
  { name: "Ahmed", areas: ["kuwait"], vehicle: null, notes: "Kuwait transfers" },
];
try {
  await s.begin(async (tx) => {
    for (const d of DRIVERS) {
      const [old] = await tx`select id from drivers where lower(name) = ${d.name.toLowerCase()} limit 1`;
      if (old) { console.log(`${d.name}: already in the list, left as it is`); continue; }
      console.log(`${d.name}: add (${d.areas.join(", ")})`);
      if (apply) await tx`insert into drivers (name, areas, vehicle_model, notes) values (${d.name}, ${tx.json(d.areas)}, ${d.vehicle}, ${d.notes})`;
    }
    const rides = await tx`select i.id, i.reference from inquiries i where i.reference = 'RS-2612-0025' and i.status = 'completed' and i.driver_cost is null
      and (select sum(amount) from receipts r where r.inquiry_id = i.id and r.voided_at is null) = 3000 for update`;
    if (!rides.length) console.log("RS-2612-0025: nothing to change");
    for (const r of rides) {
      console.log(`${r.reference}: client 3000, driver 2800, profit 200`);
      if (!apply) continue;
      await tx`update inquiries set driver_cost = 2800, updated_at = now() where id = ${r.id}`;
      await tx`insert into inquiry_activities (inquiry_id, type, summary) values (${r.id}, 'driver_cost', 'Driver price: SAR 2800 (profit SAR 200)')`;
    }
  });
  console.log(apply ? "Saved." : "Nothing saved. Add --apply to save.");
} finally { await s.end(); }
