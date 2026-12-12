"use client";

import { useState } from "react";
import { CheckCircle2, GraduationCap, ShieldCheck, Vote } from "lucide-react";

const nominees=[
  {name:"Westfield JHS — Demo",project:"Solar-powered study lamp",initials:"WJ"},
  {name:"Central Academy JHS — Demo",project:"Smart classroom waste sorter",initials:"CA"},
  {name:"Evergreen JHS — Demo",project:"Rainfall monitoring model",initials:"EV"},
];

export default function VotingPage(){
  const [selected,setSelected]=useState("");
  const [submitted,setSubmitted]=useState(false);

  const submit=()=>{if(selected)setSubmitted(true)};

  return <main className="min-h-screen bg-mist"><header className="border-b border-slate-200 bg-white"><div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5"><a href="/" className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-full bg-navy text-gold"><GraduationCap size={22}/></div><div><p className="font-black text-navy">BRAIN</p><p className="text-[10px] font-bold tracking-[0.2em] text-royal">SYSTEM</p></div></a><span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-700">DEMO CAMPAIGN</span></div></header>

  <div className="mx-auto max-w-6xl px-5 py-10"><div className="relative overflow-hidden rounded-2xl bg-navy p-7 text-white sm:p-9"><img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1400&q=85" alt="Students conducting a science activity" className="absolute inset-0 h-full w-full object-cover opacity-20"/><div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,31,61,.98),rgba(7,31,61,.72))]"/><div className="relative"><p className="text-xs font-black uppercase tracking-widest text-gold">People’s Choice Award</p><h1 className="mt-3 text-3xl font-black sm:text-4xl">Vote for an inspiring demonstration project</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">This campaign is a frontend demonstration. No real ballot, verified identity or official result is created.</p></div></div>

  {submitted?<section className="mx-auto mt-8 max-w-xl rounded-xl border border-green-200 bg-white p-8 text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-100 text-green-700"><CheckCircle2 size={28}/></div><h2 className="mt-5 text-2xl font-black text-navy">Demonstration vote recorded</h2><p className="mt-2 text-sm leading-6 text-slate-500">Your selection is stored only in this page state. Production voting requires verified eligibility and server-side duplicate prevention.</p><button onClick={()=>setSubmitted(false)} className="mt-6 text-sm font-black text-royal">Change demo selection</button></section>:<><div className="mt-8 grid gap-4 md:grid-cols-3">{nominees.map(nominee=><button key={nominee.name} onClick={()=>setSelected(nominee.name)} className={`rounded-xl border p-5 text-left transition ${selected===nominee.name?"border-royal bg-blue-50 shadow-card":"border-slate-200 bg-white hover:-translate-y-1"}`}><div className="flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-full bg-navy text-sm font-black text-gold">{nominee.initials}</div><div><p className="text-sm font-black text-navy">{nominee.name}</p><p className="mt-1 text-xs text-slate-500">{nominee.project}</p></div></div><div className="mt-5 flex items-center gap-2 text-xs font-bold text-slate-500"><ShieldCheck size={14}/>Eligible category</div></button>)}</div><div className="mt-6 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Choose one nomination to continue.</p><button onClick={submit} disabled={!selected} className="flex h-12 items-center gap-2 rounded-md bg-gold px-5 text-sm font-black text-navy disabled:cursor-not-allowed disabled:opacity-40"><Vote size={17}/>Submit demo vote</button></div></>}</div></main>;
}
