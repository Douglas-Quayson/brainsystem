"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Building2, GraduationCap, ShieldCheck } from "lucide-react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

export default function OrganisationRegistrationPage() {
  const router = useRouter();
  const [name,setName] = useState("");
  const [slug,setSlug] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [loading,setLoading] = useState(false);
  const [message,setMessage] = useState("");

  const register = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true); setMessage("");
    const supabase = createBrowserSupabaseClient();

    if (!supabase) {
      localStorage.setItem("brainsystem_demo_tenant", JSON.stringify({name,slug,email,status:"pending_review"}));
      router.push("/organization");
      return;
    }

    const { data,error } = await supabase.auth.signUp({
      email,
      password,
      options:{ data:{ full_name:name, account_type:"institution_owner" } },
    });
    if (error) { setLoading(false); setMessage(error.message); return; }

    if (!data.session || !data.user) {
      setLoading(false);
      setMessage("Organisation account created. Confirm your email, then sign in.");
      return;
    }

    const response = await fetch("/api/tenants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, slug }),
    });
    const result = await response.json();
    if (!response.ok) { setLoading(false); setMessage(result.error || "Organisation could not be created."); return; }

    setLoading(false);
    router.push("/organization");
  };

  return <main className="min-h-screen bg-mist"><header className="border-b border-slate-200 bg-white"><div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5"><a href="/" className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-full bg-navy text-gold"><GraduationCap size={22}/></div><div><p className="font-black text-navy">BRAIN</p><p className="text-[10px] font-bold tracking-[0.2em] text-royal">SYSTEM</p></div></a><a href="/login" className="flex items-center gap-2 text-sm font-bold text-navy"><ArrowLeft size={16}/>Back to login</a></div></header>
    <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 lg:grid-cols-[1fr_420px]"><section><p className="text-xs font-black uppercase tracking-widest text-royal">Organisation setup</p><h1 className="mt-3 max-w-xl text-4xl font-black leading-tight text-navy">Create your quiz organisation workspace.</h1><p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">Schools, companies and educational organisers can control competitions, teams, questions, scoring and results within an isolated workspace.</p><div className="mt-8 grid gap-4 sm:grid-cols-3"><div className="rounded-xl border border-slate-200 bg-white p-5"><Building2 className="text-royal"/><p className="mt-4 text-sm font-black text-navy">Own workspace</p></div><div className="rounded-xl border border-slate-200 bg-white p-5"><ShieldCheck className="text-green-600"/><p className="mt-4 text-sm font-black text-navy">Role control</p></div><div className="rounded-xl border border-slate-200 bg-white p-5"><GraduationCap className="text-gold"/><p className="mt-4 text-sm font-black text-navy">Competition tools</p></div></div></section>
      <form onSubmit={register} className="h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-card"><h2 className="text-xl font-black text-navy">Organisation account</h2><div className="mt-6 space-y-4"><label className="block text-sm font-bold text-navy">Organisation name<input required value={name} onChange={e=>{setName(e.target.value);setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""))}} className="mt-2 h-12 w-full rounded-md border border-slate-300 px-4" placeholder="Example STEM Academy"/></label><label className="block text-sm font-bold text-navy">Workspace slug<input required value={slug} onChange={e=>setSlug(e.target.value)} className="mt-2 h-12 w-full rounded-md border border-slate-300 px-4" placeholder="example-stem-academy"/></label><label className="block text-sm font-bold text-navy">Administrator email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 h-12 w-full rounded-md border border-slate-300 px-4" placeholder="admin@example.com"/></label><label className="block text-sm font-bold text-navy">Password<input type="password" required minLength={8} value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 h-12 w-full rounded-md border border-slate-300 px-4" placeholder="At least 8 characters"/></label>{message&&<p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{message}</p>}<button disabled={loading} className="h-12 w-full rounded-md bg-navy text-sm font-black text-white">{loading?"Creating workspace…":"Create organisation"}</button></div><p className="mt-5 flex gap-2 text-xs leading-5 text-slate-500"><ShieldCheck size={15} className="shrink-0 text-green-600"/>New organisations may require platform verification before public publication.</p></form></div></main>;
}
