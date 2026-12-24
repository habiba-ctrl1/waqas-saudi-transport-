import "server-only";
import { asc, desc, eq, sql } from "drizzle-orm";
import { db, schema } from "../db/client";

/** The team's driver list. Callers must have passed requireAdmin() first. */
type Actor = { id: string; email: string };
export type DriverInput = { name: string; phone: string | null; vehicleModel: string | null; vehiclePlate: string | null; notes: string | null; areas?: string[] };

export async function listDrivers(opts: { activeOnly?: boolean } = {}) {
  return db().select({
    id: schema.drivers.id, name: schema.drivers.name, phone: schema.drivers.phone, vehicleModel: schema.drivers.vehicleModel, vehiclePlate: schema.drivers.vehiclePlate,
    notes: schema.drivers.notes, areas: schema.drivers.areas, active: schema.drivers.active,
    upcoming: sql<number>`(select count(*)::int from inquiries i where i.driver_id = drivers.id and i.deleted_at is null and i.status::text in ('accepted','booked','driver_assigned'))`,
    completed: sql<number>`(select count(*)::int from inquiries i where i.driver_id = drivers.id and i.deleted_at is null and i.status = 'completed')`,
    paid: sql<string>`coalesce((select sum(i.driver_cost) from inquiries i where i.driver_id = drivers.id and i.deleted_at is null and i.status = 'completed'), 0)::text`,
    nextRide: sql<string | null>`(select i.pickup_date || ' · ' || i.pickup || ' → ' || i.dropoff from inquiries i where i.driver_id = drivers.id and i.deleted_at is null and i.status::text in ('accepted','booked','driver_assigned') order by i.pickup_date limit 1)`,
  }).from(schema.drivers).where(opts.activeOnly ? eq(schema.drivers.active, true) : undefined)
    .orderBy(desc(schema.drivers.active), asc(schema.drivers.name)).limit(300);
}
export type DriverRow = Awaited<ReturnType<typeof listDrivers>>[number];

export async function saveDriverRecord(id: string | null, d: DriverInput, actor: Actor): Promise<string> {
  return db().transaction(async (tx) => {
    const [row] = id
      ? await tx.update(schema.drivers).set({ ...d, updatedAt: new Date() }).where(eq(schema.drivers.id, id)).returning({ id: schema.drivers.id })
      : await tx.insert(schema.drivers).values(d).returning({ id: schema.drivers.id });
    if (!row) throw new Error("not_found");
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: id ? "driver.update" : "driver.create", entity: "driver", entityId: row.id, after: d });
    return row.id;
  });
}

/** Drivers are hidden, not deleted, so past rides keep their history. */
export async function setDriverActive(id: string, active: boolean, actor: Actor) {
  await db().transaction(async (tx) => {
    await tx.update(schema.drivers).set({ active, updatedAt: new Date() }).where(eq(schema.drivers.id, id));
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: active ? "driver.activate" : "driver.deactivate", entity: "driver", entityId: id });
  });
}
