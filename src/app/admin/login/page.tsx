import { redirect } from "next/navigation";
import { getAdmin } from "@/server/auth/session";
import { authConfigured } from "@/server/auth/supabase";
import { safeNext } from "@/lib/wa-business";
import { LoginForm } from "./form";

export const dynamic = "force-dynamic";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);
  if (await getAdmin()) redirect(next ?? "/admin/dashboard");
  return (
    <main className="login">
      <h1 style={{ marginBottom: 16 }}>RideSaudi CRM</h1>
      {authConfigured() ? (
        <LoginForm next={next} />
      ) : (
        <p role="alert">CRM sign-in is not configured on this deployment. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel (Production and Preview), then redeploy. Website enquiries are still saved to the database and emailed.</p>
      )}
    </main>
  );
}
