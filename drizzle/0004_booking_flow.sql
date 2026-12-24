ALTER TYPE "public"."inquiry_status" ADD VALUE 'driver_assigned' BEFORE 'lost';--> statement-breakpoint
CREATE TABLE "drivers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"phone" text,
	"vehicle_model" text,
	"vehicle_plate" text,
	"notes" text,
	"active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "drivers" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "ride_reminders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"inquiry_id" uuid NOT NULL,
	"leg" text NOT NULL,
	"kind" text NOT NULL,
	"pickup_at" timestamp with time zone NOT NULL,
	"status" text DEFAULT 'sending' NOT NULL,
	"attempts" integer DEFAULT 1 NOT NULL,
	"sent_to" text,
	"error" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "ride_reminders_status_chk" CHECK ("ride_reminders"."status" in ('sending','sent','failed'))
);
--> statement-breakpoint
ALTER TABLE "ride_reminders" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "inquiries" ADD COLUMN "driver_id" uuid;--> statement-breakpoint
ALTER TABLE "ride_reminders" ADD CONSTRAINT "ride_reminders_inquiry_id_inquiries_id_fk" FOREIGN KEY ("inquiry_id") REFERENCES "public"."inquiries"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "drivers_active_name_idx" ON "drivers" USING btree ("active","name");--> statement-breakpoint
CREATE UNIQUE INDEX "ride_reminders_uq" ON "ride_reminders" USING btree ("inquiry_id","leg","kind","pickup_at");--> statement-breakpoint
CREATE INDEX "ride_reminders_created_idx" ON "ride_reminders" USING btree ("created_at" DESC NULLS LAST);--> statement-breakpoint
ALTER TABLE "inquiries" ADD CONSTRAINT "inquiries_driver_id_drivers_id_fk" FOREIGN KEY ("driver_id") REFERENCES "public"."drivers"("id") ON DELETE set null ON UPDATE no action;