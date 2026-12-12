import { ArrowRight, Bell, BookOpen, CalendarDays, CheckCircle2, ClipboardCheck, CreditCard, FileText, GraduationCap, LayoutDashboard, ReceiptText, Settings, Trophy, UsersRound } from "lucide-react";

const nav = ["Overview","School Profile","Competition Registration","My Team","Student Records","Payments","Resources","Practice Quizzes","Training","Fixtures","Results","Announcements","Support","Account Settings"];

export default function SchoolDashboard() {
  return (
    <main className="min-h-screen bg-mist">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white lg:block">
        <div className="flex h-20 items-center gap-3 border-b border-slate-200 px-6"><div className="grid h-10 w-10 place-items-center rounded-full bg-navy text-gold"><GraduationCap size={20}/></div><div><p className="text-sm font-black text-navy">BrainSystem School</p><p className="text-[10px] text-slate-500">School portal</p></div></div>
        <nav className="p-3">{nav.map((item,index)=><a key={item} href={index===3?"/school/team":index===5?"/school/payment":index===11?"#":item=== "Overview"?"/school":"#"} className={`mb-1 flex h-10 items-center gap-3 rounded-md px-3 text-sm ${index===0?"bg-blue-50 font-black text-royal":"text-slate-600 hover:bg-slate-50"}`}><LayoutDashboard size={15}/>{item}</a>)}</nav>
      </aside>

      <div className="lg:ml-64">
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 lg:px-8"><div><p className="text-xs font-bold text-slate-500">School workspace</p><h1 className="text-lg font-black text-navy">Westfield Junior High — Demo</h1></div><div className="flex items-center gap-3"><button className="grid h-10 w-10 place-items-center rounded-md border border-slate-200 text-slate-500"><Bell size={18}/></button><div className="grid h-10 w-10 place-items-center rounded-full bg-navy text-xs font-black text-gold">WJ</div></div></header>

        <div className="mx-auto max-w-[1200px] p-5 lg:p-8">
          <div className="relative overflow-hidden rounded-xl border border-blue-100 bg-navy p-6 text-white"><img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85" alt="Students in a STEM classroom" className="absolute inset-0 h-full w-full object-cover opacity-20"/><div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,31,61,.96),rgba(22,93,255,.78))]"/><div className="relative"><p className="text-xs font-black uppercase tracking-widest text-gold">Registration progress</p><div className="mt-3 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><h2 className="text-2xl font-black">Complete your team registration</h2><p className="mt-2 text-sm text-blue-100">Your school account and profile have been saved as a demonstration draft.</p></div><a href="/school/team" className="flex h-11 shrink-0 items-center gap-2 rounded-md bg-gold px-4 text-sm font-black text-navy">Continue <ArrowRight size={16}/></a></div></div></div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[{label:"Registration",value:"Draft",icon:ClipboardCheck,color:"text-amber-600 bg-amber-50"},{label:"Team status",value:"Incomplete",icon:UsersRound,color:"text-royal bg-blue-50"},{label:"Payment",value:"Not started",icon:CreditCard,color:"text-slate-600 bg-slate-100"},{label:"Competition stage",value:"Pending",icon:Trophy,color:"text-violet-600 bg-violet-50"}].map(({label,value,icon:Icon,color})=><div key={label} className="rounded-xl border border-slate-200 bg-white p-5"><div className={`grid h-9 w-9 place-items-center rounded-md ${color}`}><Icon size={18}/></div><p className="mt-4 text-xs font-bold text-slate-500">{label}</p><p className="mt-1 text-lg font-black text-navy">{value}</p></div>)}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
            <section className="rounded-xl border border-slate-200 bg-white p-6"><div className="flex items-center justify-between"><h2 className="font-black text-navy">Outstanding tasks</h2><span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">3 remaining</span></div><div className="mt-5 divide-y divide-slate-100">{[["Register team contestants","Add at least the configured number of participants","/school/team"],["Upload required documents","Submit consent and school documents","#"],["Complete test payment","Use the clearly labelled test checkout","/school/payment"]].map(([title,text,href])=><a key={title} href={href} className="flex items-center justify-between py-4"><div><p className="text-sm font-black text-navy">{title}</p><p className="mt-1 text-xs text-slate-500">{text}</p></div><ArrowRight size={16} className="text-slate-400"/></a>)}</div></section>
            <section className="rounded-xl border border-slate-200 bg-white p-6"><h2 className="font-black text-navy">Quick access</h2><div className="mt-4 grid grid-cols-2 gap-3">{[[BookOpen,"Resources"],[CalendarDays,"Fixtures"],[ReceiptText,"Receipts"],[Settings,"Settings"]].map(([Icon,label])=>{const I=Icon as typeof BookOpen;return <button key={label as string} className="rounded-lg border border-slate-200 p-4 text-left text-xs font-black text-navy"><I size={20} className="mb-3 text-royal"/> {label as string}</button>})}</div></section>
          </div>
        </div>
      </div>
    </main>
  );
}
