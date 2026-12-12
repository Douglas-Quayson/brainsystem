"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

export default function AuthCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const complete = async () => {
      const supabase = createBrowserSupabaseClient();
      if (!supabase) {
        router.replace("/organization");
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        router.replace("/login");
        return;
      }

      router.replace(searchParams.get("type") === "superadmin" ? "/admin" : "/organization");
    };
    complete();
  }, [router, searchParams]);

  return <main className="grid min-h-screen place-items-center bg-mist"><div className="text-center"><div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-royal"/><p className="mt-4 text-sm font-black text-navy">Completing secure sign-in…</p></div></main>;
}
