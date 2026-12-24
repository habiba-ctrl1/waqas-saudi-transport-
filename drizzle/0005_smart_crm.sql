ALTER TABLE "drivers" ADD COLUMN "areas" jsonb DEFAULT '[]'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "inquiries" ADD COLUMN "driver_cost" numeric(12, 2);--> statement-breakpoint
ALTER TABLE "inquiries" ADD COLUMN "price_sent_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "inquiries" ADD COLUMN "price_sent_amount" numeric(12, 2);--> statement-breakpoint
ALTER TABLE "inquiries" ADD COLUMN "last_contact_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "inquiries" ADD COLUMN "contact_count" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
CREATE INDEX "inquiries_pickup_date_idx" ON "inquiries" USING btree ("pickup_date");--> statement-breakpoint
ALTER TABLE "inquiries" ADD CONSTRAINT "inquiries_driver_cost_chk" CHECK ("inquiries"."driver_cost" is null or "inquiries"."driver_cost" >= 0);--> statement-breakpoint
UPDATE "inquiries" i SET "price_sent_at" = q.s, "last_contact_at" = q.s, "contact_count" = 1 FROM (SELECT inquiry_id, max(sent_at) s FROM "quotations" WHERE sent_at IS NOT NULL GROUP BY 1) q WHERE q.inquiry_id = i.id;
