/**
 * Turns on the ride-reminder schedule inside Supabase: every 10 minutes the database calls
 * POST /api/cron/ride-reminders/ with a private token kept in system_settings (key "cron").
 * Hosting needs no cron job and no extra environment variable. Safe to run again: it keeps the token and replaces the job.
 *
 *   node scripts/setup-ride-reminders.mjs            install or refresh
 *   node scripts/setup-ride-reminders.mjs --status   show the job, the last runs and the last HTTP answers
 *   node scripts/setup-ride-reminders.mjs --remove   stop the schedule
 */
import { randomBytes } from "node:crypto";
import { config } from "dotenv";
import postgres from "postgres";

config({ path: process.env.ENV_FILE || ".env.local", quiet: true });
const URL_ = "https://www.ridesaudi.com/api/cron/ride-reminders/";
const JOB = "ride-reminders";
const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false, max: 1 });
const mode = process.argv[2];
try {
  if (mode === "--status") {
    console.table(await sql`select jobname, schedule, active from cron.job where jobname = ${JOB}`);
    console.table(await sql`select d.status, d.start_time from cron.job_run_details d join cron.job j using (jobid) where j.jobname = ${JOB} order by d.start_time desc limit 5`);
    console.table(await sql`select status_code, left(content, 80) as answer, error_msg, created from net._http_response order by created desc limit 5`);
  } else if (mode === "--remove") {
    await sql`select cron.unschedule(${JOB})`;
    console.log("Schedule removed.");
  } else {
    await sql`create extension if not exists pg_net`;
    await sql`create extension if not exists pg_cron`;
    await sql`insert into system_settings (key, value) values ('cron', ${sql.json({ token: randomBytes(32).toString("hex") })}) on conflict (key) do nothing`;
    // The token is read from the table at run time, so it never appears in the job definition.
    const command = `select net.http_post(url := '${URL_}', headers := jsonb_build_object('content-type', 'application/json', 'authorization', 'Bearer ' || (select value->>'token' from public.system_settings where key = 'cron')), body := '{}'::jsonb, timeout_milliseconds := 30000)`;
    await sql`select cron.schedule(${JOB}, '*/10 * * * *', ${command})`;
    console.log("Ride reminders are scheduled every 10 minutes.");
  }
} finally { await sql.end(); }
