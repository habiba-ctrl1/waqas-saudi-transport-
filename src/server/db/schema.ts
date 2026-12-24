import { sql } from "drizzle-orm";
import {
  boolean, check, index, integer, jsonb, numeric, pgEnum, pgTable, text, timestamp, uniqueIndex, uuid,
} from "drizzle-orm/pg-core";

/**
 * Phase 2 core schema (see docs/DATABASE_SCHEMA.md). Every table has RLS enabled and NO policies:
 * only the server (DATABASE_URL role) can read/write. Browsers never touch these tables.
 */

export const adminRole = pgEnum("admin_role", ["owner", "admin", "staff"]);
export const contactMethod = pgEnum("contact_method", ["whatsapp", "phone", "email"]);
export const inquirySource = pgEnum("inquiry_source", ["website", "whatsapp_ai", "manual", "email", "phone"]);
export const inquiryStatus = pgEnum("inquiry_status", [
  "new", "contacted", "waiting_for_details", "checking_availability", "preparing_quotation",
  "quotation_sent", "follow_up_required", "accepted", "booked", "driver_assigned", "lost", "cancelled", "completed",
]);
export const tripType = pgEnum("trip_type", ["one_way", "round_trip", "multi_stop"]);
export const messageChannel = pgEnum("message_channel", ["web", "whatsapp", "email", "note"]);
export const messageDirection = pgEnum("message_direction", ["in", "out", "internal"]);
export const emailStatus = pgEnum("email_status", [
  "queued", "accepted", "delivered", "delayed", "bounced", "complained", "failed",
]);

const id = () => uuid("id").primaryKey().defaultRandom();
const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
const updatedAt = () => timestamp("updated_at", { withTimezone: true }).notNull().defaultNow();

export const adminUsers = pgTable("admin_users", {
  id: id(),
  email: text("email").notNull(),
  name: text("name").notNull(),
  role: adminRole("role").notNull().default("staff"),
  active: boolean("active").notNull().default(true),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [uniqueIndex("admin_users_email_uq").on(sql`lower(${t.email})`)]).enableRLS();

export const customers = pgTable("customers", {
  id: id(),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  countryCode: text("country_code"),
  preferredContact: contactMethod("preferred_contact"),
  notesInternal: text("notes_internal"),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
}, (t) => [
  uniqueIndex("customers_email_uq").on(sql`lower(${t.email})`).where(sql`${t.email} is not null and ${t.deletedAt} is null`),
  index("customers_phone_idx").on(t.phone),
]).enableRLS();

/** Drivers the team works with (2026-12-24). A booking keeps its own copy of the details, so later edits never rewrite history. */
export const drivers = pgTable("drivers", {
  id: id(),
  name: text("name").notNull(),
  phone: text("phone"),
  vehicleModel: text("vehicle_model"),
  vehiclePlate: text("vehicle_plate"),
  notes: text("notes"),
  /** Where the driver works: keys from src/lib/places.ts ("jeddah", "makkah", "cross_border", "kuwait"...). */
  areas: jsonb("areas").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  active: boolean("active").notNull().default(true),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [index("drivers_active_name_idx").on(t.active, t.name)]).enableRLS();

export const inquiries = pgTable("inquiries", {
  id: id(),
  reference: text("reference").notNull(),
  customerId: uuid("customer_id").notNull().references(() => customers.id, { onDelete: "restrict" }),
  source: inquirySource("source").notNull().default("website"),
  locale: text("locale"),
  status: inquiryStatus("status").notNull().default("new"),
  assignedTo: uuid("assigned_to").references(() => adminUsers.id, { onDelete: "set null" }),
  serviceKey: text("service_key"),
  tripType: tripType("trip_type").notNull().default("one_way"),
  pickup: text("pickup").notNull(),
  dropoff: text("dropoff").notNull(),
  stops: jsonb("stops").$type<string[]>(),
  pickupDate: text("pickup_date").notNull(),   // YYYY-MM-DD as entered (local Saudi date)
  pickupTime: text("pickup_time").notNull(),   // HH:MM
  returnDate: text("return_date"),
  returnTime: text("return_time"),
  adults: integer("adults").notNull().default(1),
  children: integer("children").notNull().default(0),
  infants: integer("infants").notNull().default(0),
  largeBags: integer("large_bags").notNull().default(0),
  smallBags: integer("small_bags").notNull().default(0),
  vehiclePref: text("vehicle_pref"),
  childSeat: boolean("child_seat").notNull().default(false),
  flightNo: text("flight_no"),
  hotelAddress: text("hotel_address"),
  specialRequirements: text("special_requirements"),
  customerNotes: text("customer_notes"),
  /** CRM Pro (2026-12-09): follow-up reminder, assigned driver / vehicle (for the driver message), completion time. */
  followUpAt: text("follow_up_at"),             // YYYY-MM-DD (Saudi date)
  driverId: uuid("driver_id").references(() => drivers.id, { onDelete: "set null" }),
  driverName: text("driver_name"),
  driverPhone: text("driver_phone"),
  vehicleModel: text("vehicle_model"),
  vehiclePlate: text("vehicle_plate"),
  /** What the driver is paid for this ride (SAR). Internal and optional: profit = client price - driver price, never stored. */
  driverCost: numeric("driver_cost", { precision: 12, scale: 2 }),
  /** When the customer got a price on any channel (email or WhatsApp), and the amount told on WhatsApp if there is no quotation yet. */
  priceSentAt: timestamp("price_sent_at", { withTimezone: true }),
  priceSentAmount: numeric("price_sent_amount", { precision: 12, scale: 2 }),
  /** Last message the team sent (WhatsApp opened from the CRM, or a quotation email) and how many there were. */
  lastContactAt: timestamp("last_contact_at", { withTimezone: true }),
  contactCount: integer("contact_count").notNull().default(0),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  sourcePage: text("source_page"),
  idempotencyKey: text("idempotency_key"),
  dedupeHash: text("dedupe_hash"),
  ipHash: text("ip_hash"),
  archivedAt: timestamp("archived_at", { withTimezone: true }),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [
  uniqueIndex("inquiries_reference_uq").on(t.reference),
  uniqueIndex("inquiries_idem_uq").on(t.idempotencyKey).where(sql`${t.idempotencyKey} is not null`),
  index("inquiries_status_created_idx").on(t.status, t.createdAt.desc()),
  index("inquiries_customer_idx").on(t.customerId),
  index("inquiries_dedupe_idx").on(t.dedupeHash, t.createdAt),
  index("inquiries_pickup_date_idx").on(t.pickupDate),
  check("inquiries_driver_cost_chk", sql`${t.driverCost} is null or ${t.driverCost} >= 0`),
  check("inquiries_pax_chk", sql`${t.adults} >= 1 and ${t.children} >= 0 and ${t.infants} >= 0 and ${t.largeBags} >= 0 and ${t.smallBags} >= 0`),
]).enableRLS();

export const inquiryMessages = pgTable("inquiry_messages", {
  id: id(),
  inquiryId: uuid("inquiry_id").notNull().references(() => inquiries.id, { onDelete: "restrict" }),
  direction: messageDirection("direction").notNull(),
  channel: messageChannel("channel").notNull(),
  body: text("body").notNull(),
  authorId: uuid("author_id").references(() => adminUsers.id, { onDelete: "set null" }),
  createdAt: createdAt(),
}, (t) => [index("inquiry_messages_inquiry_idx").on(t.inquiryId, t.createdAt)]).enableRLS();

export const inquiryActivities = pgTable("inquiry_activities", {
  id: id(),
  inquiryId: uuid("inquiry_id").notNull().references(() => inquiries.id, { onDelete: "restrict" }),
  actorId: uuid("actor_id").references(() => adminUsers.id, { onDelete: "set null" }),
  type: text("type").notNull(),
  summary: text("summary").notNull(),
  meta: jsonb("meta"),
  createdAt: createdAt(),
}, (t) => [index("inquiry_activities_inquiry_idx").on(t.inquiryId, t.createdAt)]).enableRLS();

export const emailLogs = pgTable("email_logs", {
  id: id(),
  template: text("template").notNull(),
  toEmail: text("to_email").notNull(),
  fromEmail: text("from_email").notNull(),
  subject: text("subject").notNull(),
  relatedType: text("related_type"),
  relatedId: uuid("related_id"),
  provider: text("provider").notNull(),
  providerMessageId: text("provider_message_id"),
  status: emailStatus("status").notNull().default("queued"),
  error: text("error"),
  attempt: integer("attempt").notNull().default(1),
  idempotencyKey: text("idempotency_key"),
  sentAt: timestamp("sent_at", { withTimezone: true }),
  deliveredAt: timestamp("delivered_at", { withTimezone: true }),
  events: jsonb("events").$type<unknown[]>().notNull().default(sql`'[]'::jsonb`),
  createdAt: createdAt(),
}, (t) => [
  uniqueIndex("email_logs_idem_uq").on(t.idempotencyKey).where(sql`${t.idempotencyKey} is not null`),
  index("email_logs_related_idx").on(t.relatedType, t.relatedId),
  index("email_logs_provider_msg_idx").on(t.providerMessageId),
]).enableRLS();

export const auditLogs = pgTable("audit_logs", {
  id: id(),
  actorId: uuid("actor_id"),
  actorEmail: text("actor_email"),
  action: text("action").notNull(),
  entity: text("entity"),
  entityId: text("entity_id"),
  before: jsonb("before"),
  after: jsonb("after"),
  ip: text("ip"),
  createdAt: createdAt(),
}, (t) => [index("audit_logs_entity_idx").on(t.entity, t.entityId), index("audit_logs_created_idx").on(t.createdAt.desc())]).enableRLS();

export const systemSettings = pgTable("system_settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
  updatedAt: updatedAt(),
}).enableRLS();

export const counters = pgTable("counters", {
  name: text("name").primaryKey(),
  value: integer("value").notNull().default(0),
}).enableRLS();

export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),   // `${scope}:${subject}:${windowStart}`
  count: integer("count").notNull().default(0),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
}, (t) => [index("rate_limits_expires_idx").on(t.expiresAt)]).enableRLS();

/**
 * Quotations (booking system, 2026-11-27). Prices are only ever entered by staff after checking availability and
 * supplier cost: nothing on the public site reads this table. One inquiry can have several quotations (revisions);
 * the reference is RS-BK-NNNN (revisions -R2, -R3) from `counters`.
 */
export const quotationStatus = pgEnum("quotation_status", ["draft", "sent", "accepted", "declined", "expired", "cancelled"]);

export const quotations = pgTable("quotations", {
  id: id(),
  reference: text("reference").notNull(),
  inquiryId: uuid("inquiry_id").notNull().references(() => inquiries.id, { onDelete: "restrict" }),
  status: quotationStatus("status").notNull().default("draft"),
  vehicle: text("vehicle").notNull(),
  amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
  currency: text("currency").notNull().default("SAR"),
  inclusions: text("inclusions"),
  exclusions: text("exclusions"),
  notes: text("notes"),
  validUntil: text("valid_until").notNull(),   // YYYY-MM-DD (Saudi date)
  /** cash | link | stc_pay | bank | crypto: shown in the PDF terms. */
  paymentMethod: text("payment_method").notNull().default("cash"),
  createdBy: uuid("created_by").references(() => adminUsers.id, { onDelete: "set null" }),
  sentAt: timestamp("sent_at", { withTimezone: true }),
  sentTo: text("sent_to"),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [
  uniqueIndex("quotations_reference_uq").on(t.reference),
  index("quotations_inquiry_idx").on(t.inquiryId, t.createdAt),
  check("quotations_amount_chk", sql`${t.amount} > 0`),
]).enableRLS();

/**
 * Receipts (CRM Pro, 2026-12-09): one row per payment received for a booking, RC-YYMM-NNNN from `counters`.
 * Created when staff mark a trip completed (or record a payment); the PAID receipt PDF + thank-you email follow.
 */
export const receipts = pgTable("receipts", {
  id: id(),
  reference: text("reference").notNull(),
  inquiryId: uuid("inquiry_id").notNull().references(() => inquiries.id, { onDelete: "restrict" }),
  quotationId: uuid("quotation_id").references(() => quotations.id, { onDelete: "set null" }),
  amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
  currency: text("currency").notNull().default("SAR"),
  method: text("method").notNull().default("cash"),
  paidAt: timestamp("paid_at", { withTimezone: true }).notNull().defaultNow(),
  note: text("note"),
  voidedAt: timestamp("voided_at", { withTimezone: true }),
  createdBy: uuid("created_by").references(() => adminUsers.id, { onDelete: "set null" }),
  sentAt: timestamp("sent_at", { withTimezone: true }),
  sentTo: text("sent_to"),
  createdAt: createdAt(),
}, (t) => [
  uniqueIndex("receipts_reference_uq").on(t.reference),
  index("receipts_inquiry_idx").on(t.inquiryId, t.createdAt),
  index("receipts_paid_idx").on(t.paidAt.desc()),
  check("receipts_amount_chk", sql`${t.amount} > 0`),
]).enableRLS();

/**
 * Ride reminders sent to the team (2026-12-24). One row per booking, leg, kind and pickup moment: moving the ride to
 * another time gives it fresh reminders, and a cron overlap can never send the same one twice.
 */
export const rideReminders = pgTable("ride_reminders", {
  id: id(),
  inquiryId: uuid("inquiry_id").notNull().references(() => inquiries.id, { onDelete: "cascade" }),
  leg: text("leg").notNull(),
  kind: text("kind").notNull(),
  pickupAt: timestamp("pickup_at", { withTimezone: true }).notNull(),
  status: text("status").notNull().default("sending"),   // sending | sent | failed
  attempts: integer("attempts").notNull().default(1),
  sentTo: text("sent_to"),
  error: text("error"),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [
  uniqueIndex("ride_reminders_uq").on(t.inquiryId, t.leg, t.kind, t.pickupAt),
  index("ride_reminders_created_idx").on(t.createdAt.desc()),
  check("ride_reminders_status_chk", sql`${t.status} in ('sending','sent','failed')`),
]).enableRLS();

/** Partner network tables live in their own file (see partner-schema.ts). */
export * from "./partner-schema";
