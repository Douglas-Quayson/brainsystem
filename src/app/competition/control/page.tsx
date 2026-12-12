"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, ShieldCheck, SkipForward, Trophy } from "lucide-react";

export default function CompetitionControlRoom() {
  const [seconds,setSeconds] = useState(60);
  const [running,setRunning] = useState(false);
  const [question,setQuestion] = useState(1);
  const [scores,setScores] = useState([120,105,98]);

  useEffect(()=>{
    if(!running || seconds<=0) return;
    const timer=window.setInterval(()=>setSeconds(value=>value>0?value-1:0),1000);
    return ()=>window.clearInterval(timer);
  },[running,seconds]);

  const adjust=(index:number,amount:number)=>setScores(values=>values.map((value,i)=>i===index?value+amount:value));

  return <main className="min-h-screen bg-[#07111f] text-white">
    <header className="relative flex h-20 items-center justify-between overflow-hidden border-b border-white/10 px-5 lg:px-8"><img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1600&q=85" alt="Science laboratory equipment" className="absolute inset-0 h-full w-full object-cover opacity-10"/><div className="relative"><p className="text-[10px] font-black uppercase tracking-[0.24em] text-gold">BrainSystem Control Room</p><h1 className="mt-1 text-lg font-black">Demo Match 01 · Semi-Finals</h1></div><div className="relative flex items-center gap-3"><span className="hidden rounded-full border border-green-400/30 bg-green-400/10 px-3 py-1 text-xs font-bold text-green-300 sm:block">Secure session</span><div className="grid h-10 w-10 place-items-center rounded-full bg-gold text-xs font-black text-navy">QM</div></div></header>

    <div className="grid min-h-[calc(100vh-80px)] lg:grid-cols-[240px_1fr_280px]">
      <aside className="hidden border-r border-white/10 p-5 lg:block"><p className="text-xs font-black uppercase tracking-widest text-slate-400">Match state</p><div className="mt-5 space-y-2">{["Opening","General round","Science","Tie-breaker"].map((item,index)=><button key={item} className={`w-full rounded-md px-3 py-3 text-left text-sm ${index===1?"bg-royal font-black":"text-slate-400"}`}><span className="mr-2 text-[10px] text-slate-300">0{index+1}</span>{item}</button>)}</div><div className="mt-8 rounded-lg border border-white/10 p-4"><p className="text-xs text-slate-400">Round</p><p className="mt-1 font-black">Science · Q{question}</p><p className="mt-4 text-xs text-slate-400">Server authority</p><p className="mt-1 flex items-center gap-2 text-xs font-bold text-green-300"><ShieldCheck size={14}/>Demo only</p></div></aside>

      <section className="p-5 lg:p-8"><div className="mx-auto max-w-4xl"><div className="mb-5 flex items-end justify-between"><div><p className="text-xs font-black uppercase tracking-widest text-gold">Question {question} of 10</p><p className="mt-2 text-sm text-slate-400">Round: Science and Technology</p></div><div className="text-right"><p className={`text-5xl font-black tabular-nums ${seconds<10?"text-red-400":"text-white"}`}>00:{seconds.toString().padStart(2,"0")}</p><p className="mt-1 text-[10px] uppercase tracking-widest text-slate-500">Countdown</p></div></div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8"><p className="text-xs font-black uppercase tracking-widest text-slate-400">Display question</p><h2 className="mt-5 max-w-3xl text-2xl font-black leading-snug sm:text-4xl">Which renewable energy source converts sunlight directly into electrical energy?</h2><div className="mt-8 grid gap-3 sm:grid-cols-2">{["A · Hydroelectric power","B · Solar photovoltaic","C · Geothermal energy","D · Wind turbine"].map((answer,index)=><div key={answer} className={`rounded-lg border p-4 text-sm ${index===1?"border-gold/50 bg-gold/10 font-bold":"border-white/10 bg-white/[0.02] text-slate-300"}`}>{answer}</div>)}</div></div>
        <div className="mt-5 flex flex-wrap gap-3"><button onClick={()=>setRunning(!running)} className="flex h-12 items-center gap-2 rounded-md bg-gold px-5 text-sm font-black text-navy">{running?<><Pause size={17}/>Pause timer</>:<><Play size={17}/>Start timer</>}</button><button onClick={()=>{setSeconds(60);setRunning(false)}} className="grid h-12 w-12 place-items-center rounded-md border border-white/15 text-slate-300" aria-label="Reset timer"><RotateCcw size={18}/></button><button onClick={()=>setQuestion(value=>Math.min(10,value+1))} className="flex h-12 items-center gap-2 rounded-md border border-white/15 px-5 text-sm font-bold"><SkipForward size={17}/>Next question</button></div>
      </div></section>

      <aside className="border-t border-white/10 p-5 lg:border-l lg:border-t-0"><p className="text-xs font-black uppercase tracking-widest text-slate-400">Live scores</p><div className="mt-5 space-y-3">{["Westfield JHS — Demo","Central Academy JHS — Demo","Evergreen JHS — Demo"].map((school,index)=><div key={school} className="rounded-lg border border-white/10 bg-white/[0.03] p-4"><p className="text-xs text-slate-300">{school}</p><p className="mt-2 text-3xl font-black tabular-nums">{scores[index]}</p><div className="mt-3 flex gap-2"><button onClick={()=>adjust(index,10)} className="h-8 flex-1 rounded bg-green-500/15 text-xs font-black text-green-300">+10</button><button onClick={()=>adjust(index,-5)} className="h-8 flex-1 rounded bg-red-500/15 text-xs font-black text-red-300">−5</button></div></div>)}</div><button className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-md border border-gold/30 text-sm font-black text-gold"><Trophy size={16}/>Submit verification request</button></aside>
    </div>
  </main>;
}
