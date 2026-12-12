"use client";

import { useState } from "react";
import { CheckCircle2, Clock3, Flag, GraduationCap, ShieldCheck } from "lucide-react";

export default function JudgePortal() {
  const [decision,setDecision] = useState("pending");
  const [score,setScore] = useState(10);

  return <main className="min-h-screen bg-mist"><header className="border-b border-slate-200 bg-white"><div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-5"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-full bg-navy text-gold"><GraduationCap size={20}/></div><div><p className="text-sm font-black text-navy">Judge workspace</p><p className="text-xs text-slate-500">Demo assigned fixture</p></div></div><span className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700"><ShieldCheck size={14}/>Verified role</span></div></header>

  <div className="mx-auto max-w-5xl px-5 py-8"><div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-black uppercase tracking-widest text-royal">Question assessment</p><h1 className="mt-2 text-3xl font-black text-navy">Science · Question 4</h1></div><div className="flex items-center gap-2 text-sm text-slate-500"><Clock3 size={16}/>Awaiting response</div></div>

  <div className="grid gap-6 lg:grid-cols-[1fr_340px]"><section className="rounded-xl border border-slate-200 bg-white p-6"><p className="text-xs font-black uppercase tracking-widest text-slate-400">Contestant response</p><h2 className="mt-4 text-xl font-black text-navy">Central Academy JHS — Demo</h2><div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-5"><p className="text-xs text-slate-500">Submitted answer</p><p className="mt-2 text-lg font-bold text-navy">B · Solar photovoltaic</p></div><p className="mt-5 text-sm leading-6 text-slate-600">Evaluate the answer against the authorised marking guide. This interface is a demonstration and does not change official scores.</p></section>

  <aside className="h-fit rounded-xl border border-slate-200 bg-navy p-6 text-white"><p className="text-xs font-black uppercase tracking-widest text-gold">Score decision</p><label className="mt-5 block text-sm text-slate-300">Marks<input type="number" min="-5" max="20" value={score} onChange={e=>setScore(Number(e.target.value))} className="mt-2 h-12 w-full rounded-md border border-white/15 bg-white/10 px-4 text-xl font-black text-white"/></label><div className="mt-4 grid grid-cols-2 gap-3"><button onClick={()=>setDecision("confirmed")} className={`h-11 rounded-md text-sm font-black ${decision=== "confirmed"?"bg-green-500 text-white":"bg-white/10 text-green-300"}`}><CheckCircle2 className="mr-1 inline" size={16}/>Confirm</button><button onClick={()=>setDecision("correction")} className={`h-11 rounded-md text-sm font-black ${decision=== "correction"?"bg-amber-500 text-navy":"bg-white/10 text-amber-300"}`}><Flag className="mr-1 inline" size={16}/>Correct</button></div>{decision!=="pending"&&<p className="mt-4 rounded-md bg-white/10 p-3 text-xs leading-5 text-slate-300">Demo decision: <strong>{decision}</strong>. A real submission would require server verification and an audit reason.</p>}</aside></div></div>
  </main>;
}
