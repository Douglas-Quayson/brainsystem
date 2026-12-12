"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Plus, Trash2, UserRound } from "lucide-react";

export default function TeamRegistrationPage() {
  const router = useRouter();
  const [students,setStudents] = useState(["Ama Mensah","Kwame Boateng"]);
  const [name,setName] = useState("");

  const save = () => {
    localStorage.setItem("gwsq_demo_team", JSON.stringify(students));
    router.push("/school/payment");
  };

  return <main className="min-h-screen bg-mist"><header className="border-b border-slate-200 bg-white"><div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-5"><a href="/school" className="flex items-center gap-2 text-sm font-bold text-navy"><ArrowLeft size={16}/>School dashboard</a><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-royal">Step 2: Team</span></div></header>
    <div className="mx-auto max-w-5xl px-5 py-10"><div className="relative mb-8 h-44 overflow-hidden rounded-xl bg-navy"><img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=85" alt="Students working together as a team" className="absolute inset-0 h-full w-full object-cover opacity-25"/><div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,31,61,.96),rgba(22,93,255,.62))]"/><div className="relative flex h-full items-end p-6"><div><p className="text-xs font-black uppercase tracking-widest text-gold">Official team</p><h1 className="mt-2 text-3xl font-black text-white">Register contestants</h1></div></div></div>
      <section className="grid gap-6 lg:grid-cols-[1fr_320px]"><div className="rounded-xl border border-slate-200 bg-white p-6"><div className="flex gap-3"><input value={name} onChange={e=>setName(e.target.value)} className="h-12 flex-1 rounded-md border border-slate-300 px-4 outline-none focus:border-royal" placeholder="Contestant full name"/><button onClick={()=>{if(name.trim() && students.length<3){setStudents([...students,name.trim()]);setName("")}}} className="grid h-12 w-12 place-items-center rounded-md bg-navy text-white"><Plus size={19}/></button></div>
        <div className="mt-6 space-y-3">{students.map((student,index)=><div key={student} className="flex items-center justify-between rounded-lg border border-slate-200 p-4"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-full bg-blue-50 text-royal"><UserRound size={18}/></div><div><p className="text-sm font-black text-navy">{student}</p><p className="text-xs text-slate-500">Contestant {index+1}</p></div></div><button onClick={()=>setStudents(students.filter((_,i)=>i!==index))} aria-label={`Remove ${student}`} className="text-slate-400 hover:text-red-600"><Trash2 size={17}/></button></div>)}</div></div>
      <aside className="h-fit rounded-xl border border-slate-200 bg-navy p-6 text-white"><p className="text-xs font-black uppercase tracking-widest text-gold">Team summary</p><p className="mt-4 text-4xl font-black">{students.length}<span className="text-base text-slate-300"> / 3</span></p><p className="mt-3 text-sm leading-6 text-slate-300">Contestant details can be amended while this demonstration registration remains in draft.</p><button onClick={save} className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-md bg-gold text-sm font-black text-navy">Continue to payment <ArrowRight size={17}/></button></aside></section>
    </div></main>;
}
