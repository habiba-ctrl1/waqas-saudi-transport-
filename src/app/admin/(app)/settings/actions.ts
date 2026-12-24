"use server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/server/auth/session";
import { crmSettingsInput } from "@/lib/crm-settings";
import { saveSettings } from "@/server/services/settings";

export type SettingsState = { ok?: string; error?: string; fields?: Record<string, string>; at?: number };

export async function saveCrmSettings(_: SettingsState, form: FormData): Promise<SettingsState> {
  const me = await requireAdmin("admin");
  const p = crmSettingsInput.safeParse({
    thankYouLinkUrl: form.get("thankYouLinkUrl") ?? "", thankYouLinkLabel: form.get("thankYouLinkLabel") ?? "", thankYouNote: form.get("thankYouNote") ?? "",
    reviewUrl: form.get("reviewUrl") ?? "", bccEmails: form.get("bccEmails") ?? "", trustpilotInvite: form.get("trustpilotInvite") ?? "", defaultValidDays: form.get("defaultValidDays") ?? 2,
    defaultPayment: form.get("defaultPayment") ?? "cash", remindersOn: form.get("remindersOn") === "1", reminderEmails: form.get("reminderEmails") ?? "", reminderHours: form.get("reminderHours") ?? 3, autoSendOnComplete: form.get("autoSendOnComplete") === "1",
  });
  if (!p.success) {
    const fields: Record<string, string> = {};
    for (const i of p.error.issues) fields[String(i.path[0])] ??= i.message;
    return { error: "Please fix the highlighted fields.", fields, at: Date.now() };
  }
  await saveSettings(p.data, me);
  revalidatePath("/admin/settings/");
  return { ok: "Settings saved.", at: Date.now() };
}
