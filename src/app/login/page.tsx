"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Building2, GraduationCap, LockKeyhole, ShieldCheck } from "lucide-react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

export default function PlatformLoginPage() {
  const router = useRouter();
  const [accountType, setAccountType] = useState<"institution" | "superadmin">("institution");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const signIn = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      router.push(accountType === "superadmin" ? "/admin" : "/organization");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setMessage(error.message);
      return;
    }

    router.push(accountType === "superadmin" ? "/admin" : "/organization");
  };

  const signInWithGoogle = async () => {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      router.push(accountType === "superadmin" ? "/admin" : "/organization");
      return;
    }

    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback?type=${accountType}` },
    });
  };

  return (
    <main className="grid min-h-screen bg-mist lg:grid-cols-[1fr_520px]">
      <section className="relative hidden overflow-hidden bg-navy p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=85" alt="Students collaborating" className="absolute inset-0 h-full w-full object-cover opacity-25"/>
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(7,31,61,.96),rgba(7,31,61,.78))]"/>
        <div className="relative flex h-full flex-col justify-between">
          <a href="/" className="flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-full border-2 border-gold text-gold"><GraduationCap size={24}/></div><div><p className="font-black">BRAIN</p><p className="text-[10px] font-bold tracking-[0.22em] text-gold">SYSTEM</p></div></a>
          <div className="max-w-xl"><p className="text-xs font-black uppercase tracking-widest text-gold">Multi-organisation platform</p><h1 className="mt-4 text-5xl font-black leading-tight">Run every quiz competition from one secure system.</h1><p className="mt-5 max-w-lg text-sm leading-7 text-slate-300">Institutions control their own competitions, members and results. Platform administrators retain secure oversight and audit visibility.</p></div>
          <p className="text-xs text-slate-400">Protected by server-side authorisation and tenant isolation.</p>
        </div>
      </section>

      <section className="flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-md">
          <a href="/" className="mb-8 flex items-center gap-2 text-sm font-bold text-navy"><ArrowLeft size={16}/>Back to website</a>
          <div className="mb-6"><div className="grid h-12 w-12 place-items-center rounded-lg bg-blue-50 text-royal"><LockKeyhole size={22}/></div><h1 className="mt-5 text-3xl font-black text-navy">Sign in to BrainSystem</h1><p className="mt-2 text-sm text-slate-500">Choose the account type you are authorised to use.</p></div>

          <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5">
            <button type="button" onClick={()=>setAccountType("institution")} className={`flex h-12 items-center justify-center gap-2 rounded-lg text-xs font-black ${accountType === "institution" ? "bg-white text-royal shadow-sm" : "text-slate-500"}`}><Building2 size={17}/>Institution</button>
            <button type="button" onClick={()=>setAccountType("superadmin")} className={`flex h-12 items-center justify-center gap-2 rounded-lg text-xs font-black ${accountType === "superadmin" ? "bg-white text-royal shadow-sm" : "text-slate-500"}`}><ShieldCheck size={17}/>Super Admin</button>
          </div>

          <button type="button" onClick={signInWithGoogle} className="flex h-12 w-full items-center justify-center gap-3 rounded-md border border-slate-300 bg-white text-sm font-black text-navy"><span className="grid h-7 w-7 place-items-center rounded-full border border-slate-200 text-sm text-royal">G</span>Continue with Google</button>
          <div className="my-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-slate-400"><span className="h-px flex-1 bg-slate-200"/>or email<span className="h-px flex-1 bg-slate-200"/></div>

          <form onSubmit={signIn} className="space-y-4">
            <label className="block text-sm font-bold text-navy">Email address<input type="email" required value={email} onChange={(event)=>setEmail(event.target.value)} className="mt-2 h-12 w-full rounded-md border border-slate-300 bg-white px-4 outline-none focus:border-royal" placeholder="name@organisation.com"/></label>
            <label className="block text-sm font-bold text-navy">Password<input type="password" required value={password} onChange={(event)=>setPassword(event.target.value)} className="mt-2 h-12 w-full rounded-md border border-slate-300 bg-white px-4 outline-none focus:border-royal" placeholder="Your password"/></label>
            {message && <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{message}</p>}
            <button disabled={loading} className="h-12 w-full rounded-md bg-navy text-sm font-black text-white disabled:opacity-60">{loading ? "Signing in…" : accountType === "superadmin" ? "Sign in to platform admin" : "Sign in to organisation"}</button>
          </form>

          {accountType === "institution" && <p className="mt-6 text-center text-sm text-slate-500">Want to use BrainSystem? <a href="/organization/register" className="font-black text-royal">Create an organisation</a></p>}
          {accountType === "superadmin" && <p className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500"><ShieldCheck size={14}/>Super administrator access is audited.</p>}
        </div>
      </section>
    </main>
  );
}
