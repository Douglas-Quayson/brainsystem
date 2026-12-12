"use client";

import { useState } from "react";
import {
  Archive, Bell, Building2, ChevronDown, ClipboardCheck, CreditCard, FileText, GraduationCap,
  LayoutDashboard, Menu, Newspaper, Search, Settings, ShieldCheck, Trophy, UsersRound,
  Vote, WalletCards, X
} from "lucide-react";

const modules = [
  ["Dashboard", LayoutDashboard], ["Organisations", Building2], ["Competition Editions", Trophy], ["School Management", GraduationCap],
  ["Student Management", UsersRound], ["Team Management", UsersRound], ["Registration Management", ClipboardCheck],
  ["Payments", WalletCards], ["Receipts", CreditCard], ["Question Bank", FileText],
  ["Examination Management", Archive], ["Resources", FileText], ["Training Management", GraduationCap],
  ["Fixtures", Trophy], ["Competition Control", Trophy], ["Score Management", Trophy],
  ["Judges", ShieldCheck], ["Quiz Masters", ShieldCheck], ["Voting", Vote],
  ["Results", Trophy], ["News", Newspaper], ["Gallery", Archive], ["Innovation Projects", GraduationCap],
  ["Sponsors", WalletCards], ["Notifications", Bell], ["Contact Enquiries", MailIcon],
  ["Reports", Archive], ["User Management", UsersRound], ["Roles & Permissions", ShieldCheck],
  ["Website CMS", Newspaper], ["Audit Logs", Archive], ["System Settings", Settings]
] as const;

function MailIcon({ size = 18 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>;
}

const schools = [
  ["Westfield Junior High — Demo","WJ","Gomoa West","Pending","3 documents"],
  ["Central Academy JHS — Demo","CA","Gomoa West","Approved","Complete"],
  ["Evergreen JHS — Demo","EV","Gomoa West","Review","2 documents"],
  ["Gomoa Brilliant School — Demo","GB","Gomoa West","Approved","Complete"],
];

export default function AdminDashboard() {
  const [active, setActive] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showCreate, setShowCreate] = useState(false);
  const [notice, setNotice] = useState("");
  const [records, setRecords] = useState([
    { name: "Westfield Junior High — Demo", updated: "1 hour ago", status: "Pending" },
    { name: "Central Academy JHS — Demo", updated: "3 hours ago", status: "Active" },
    { name: "Evergreen JHS — Demo", updated: "Yesterday", status: "Review" },
  ]);
  const [websiteName, setWebsiteName] = useState("BrainSystem");
  const [websiteTagline, setWebsiteTagline] = useState("Powering academic excellence");
  const [primaryColor, setPrimaryColor] = useState("#071F3D");
  const [accentColor, setAccentColor] = useState("#F4B400");
  const [heroImage, setHeroImage] = useState("https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=85");
  const [enabledSections, setEnabledSections] = useState({ about: true, competitions: true, schools: true, news: true, results: true });

  const moduleIndex = modules.findIndex(([name]) => name === active);

  const filteredRecords = records.filter((record) => {
    const matchesSearch = record.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || record.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const createRecord = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    if (!name) return;
    setRecords((current) => [{ name, updated: "Just now", status: "Pending" }, ...current]);
    setShowCreate(false);
    setNotice(`${active} record created as demonstration data.`);
  };

  const exportRecords = () => {
    const header = "Name,Updated,Status\n";
    const rows = filteredRecords.map((record) => `"${record.name}","${record.updated}","${record.status}"`).join("\n");
    const url = URL.createObjectURL(new Blob([header + rows], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${active.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const saveWebsite = async () => {
    const payload = { name: websiteName, tagline: websiteTagline, primaryColor, accentColor, heroImage, sections: enabledSections };
    localStorage.setItem("brainsystem_superadmin_website", JSON.stringify(payload));
    await fetch("/api/website", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }).catch(() => undefined);
    setNotice("Website design saved for BrainSystem.");
  };

  return (
    <main className="min-h-screen bg-[#f3f6fa]">
      <aside className={`${mobileOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col bg-navy text-white transition-transform md:translate-x-0`}>
        <div className="flex h-20 items-center border-b border-white/10 px-5">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-full border-2 border-gold text-gold"><GraduationCap size={22}/></div>
            <div><p className="text-sm font-black">BRAINSYSTEM ADMIN</p><p className="mt-0.5 text-[10px] font-bold tracking-[0.16em] text-slate-400">CONTROL CENTRE</p></div>
          </div>
          <button onClick={() => setMobileOpen(false)} className="ml-auto md:hidden" aria-label="Close menu"><X size={20}/></button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {modules.map(([name, Icon]) => (
            <button
              key={name}
              onClick={() => { setActive(name); setMobileOpen(false); }}
              className={`mb-0.5 flex h-9 w-full items-center gap-3 rounded-md px-3 text-left text-[12px] transition ${active === name ? "bg-royal font-black text-white" : "text-slate-300 hover:bg-white/7 hover:text-white"}`}
            >
              <Icon size={15} className="shrink-0" />
              <span className="truncate">{name}</span>
            </button>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-lg bg-white/[0.06] p-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-gold text-xs font-black text-navy">SA</div>
            <div className="min-w-0"><p className="truncate text-xs font-black">Super Administrator</p><p className="mt-0.5 text-[10px] text-slate-400">demo@gwsq.org</p></div>
            <ChevronDown size={14} className="ml-auto text-slate-400"/>
          </div>
        </div>
      </aside>

      {mobileOpen && <button className="fixed inset-0 z-40 bg-navy/50 md:hidden" onClick={() => setMobileOpen(false)} aria-label="Close navigation overlay"/>}

      <div className="md:ml-[272px]">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 lg:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="grid h-10 w-10 place-items-center rounded-md border border-slate-200 md:hidden" aria-label="Open menu"><Menu size={19}/></button>
            <div><p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">BRAINSYSTEM / Administration</p><h1 className="mt-1 text-lg font-black text-navy">{active}</h1></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden h-10 items-center gap-2 rounded-md border border-slate-200 px-3 text-sm text-slate-400 lg:flex"><Search size={16}/><span>Search</span><kbd className="rounded border border-slate-200 px-1.5 text-[10px]">⌘K</kbd></div>
            <button className="relative grid h-10 w-10 place-items-center rounded-md border border-slate-200 text-slate-600" aria-label="Notifications"><Bell size={18}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-red-500"/></button>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] p-5 lg:p-8">
          {active === "Website CMS" ? (
            <section className="grid min-h-[620px] gap-6 xl:grid-cols-[360px_1fr]">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between"><div><p className="text-[10px] font-black uppercase tracking-widest text-royal">Platform website</p><h2 className="mt-1 text-xl font-black text-navy">Website Designer</h2></div><span className="rounded-full bg-green-50 px-2 py-1 text-[10px] font-black text-green-700">Draft</span></div>
                <div className="mt-5 space-y-4">
                  <label className="block text-xs font-black text-navy">Brand name<input value={websiteName} onChange={e=>setWebsiteName(e.target.value)} className="mt-2 h-11 w-full rounded-md border border-slate-300 px-3 text-sm font-normal"/></label>
                  <label className="block text-xs font-black text-navy">Hero tagline<input value={websiteTagline} onChange={e=>setWebsiteTagline(e.target.value)} className="mt-2 h-11 w-full rounded-md border border-slate-300 px-3 text-sm font-normal"/></label>
                  <label className="block text-xs font-black text-navy">Hero image URL<input value={heroImage} onChange={e=>setHeroImage(e.target.value)} className="mt-2 h-11 w-full rounded-md border border-slate-300 px-3 text-sm font-normal"/></label>
                  <div className="grid grid-cols-2 gap-3"><label className="text-xs font-black text-navy">Primary<input type="color" value={primaryColor} onChange={e=>setPrimaryColor(e.target.value)} className="mt-2 h-11 w-full rounded-md border border-slate-300 p-1"/></label><label className="text-xs font-black text-navy">Accent<input type="color" value={accentColor} onChange={e=>setAccentColor(e.target.value)} className="mt-2 h-11 w-full rounded-md border border-slate-300 p-1"/></label></div>
                  <div><p className="mb-2 text-xs font-black text-navy">Visible sections</p>{Object.entries(enabledSections).map(([key,value])=><label key={key} className="mb-2 flex items-center justify-between rounded-md border border-slate-200 px-3 py-2 text-xs capitalize text-slate-600"><span>{key}</span><input type="checkbox" checked={value} onChange={e=>setEnabledSections(current=>({...current,[key]:e.target.checked}))}/></label>)}</div>
                  <button onClick={saveWebsite} className="h-11 w-full rounded-md bg-navy text-xs font-black text-white">Save platform website</button>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-3 lg:p-5"><div className="mb-3 flex items-center justify-between text-xs text-slate-500"><span>Live website preview</span><span className="rounded-full bg-white px-2 py-1">Desktop</span></div><div className="overflow-hidden rounded-lg border border-slate-300 bg-white shadow-card"><div className="flex h-16 items-center justify-between px-5" style={{background:primaryColor,color:"white"}}><strong>{websiteName}</strong><div className="hidden gap-4 text-[10px] sm:flex"><span>About</span><span>Competitions</span><span>Results</span></div></div><div className="relative min-h-[280px] overflow-hidden text-white"><img src={heroImage} alt="Website hero preview" className="absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-0" style={{background:`linear-gradient(90deg,${primaryColor}ee,${primaryColor}55)`}}/><div className="relative max-w-md p-8"><p className="text-[9px] font-black uppercase tracking-[0.2em]" style={{color:accentColor}}>Academic competition platform</p><h3 className="mt-3 text-3xl font-black">{websiteTagline}</h3><button className="mt-5 rounded-md px-4 py-2 text-xs font-black" style={{background:accentColor,color:primaryColor}}>Explore competitions</button></div></div><div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3">{enabledSections.about&&<div className="rounded-md bg-slate-50 p-3"><p className="text-xs font-black text-navy">About</p><p className="mt-1 text-[10px] text-slate-500">Platform information</p></div>}{enabledSections.competitions&&<div className="rounded-md bg-slate-50 p-3"><p className="text-xs font-black text-navy">Competitions</p><p className="mt-1 text-[10px] text-slate-500">Open editions</p></div>}{enabledSections.schools&&<div className="rounded-md bg-slate-50 p-3"><p className="text-xs font-black text-navy">Schools</p><p className="mt-1 text-[10px] text-slate-500">Registered institutions</p></div>}{enabledSections.news&&<div className="rounded-md bg-slate-50 p-3"><p className="text-xs font-black text-navy">News</p><p className="mt-1 text-[10px] text-slate-500">Latest announcements</p></div>}{enabledSections.results&&<div className="rounded-md bg-slate-50 p-3"><p className="text-xs font-black text-navy">Results</p><p className="mt-1 text-[10px] text-slate-500">Verified standings</p></div>}</div></div></div>
            </section>
          ) : active === "Dashboard" ? (
            <>
              <div className="relative mb-7 overflow-hidden rounded-xl border border-slate-200 bg-navy p-6 text-white">
                <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=85" alt="Students in an academic campus" className="absolute inset-0 h-full w-full object-cover opacity-20"/>
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,31,61,.96),rgba(22,93,255,.62))]"/>
                <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div><p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Platform overview</p><h2 className="mt-2 text-3xl font-black text-white">Good morning, Administrator</h2><p className="mt-2 text-sm text-blue-100">2026 competition season · Demonstration environment</p></div>
                  <div className="flex gap-2"><button onClick={exportRecords} className="h-10 rounded-md border border-slate-300 bg-white px-4 text-xs font-black text-navy">Export report</button><button onClick={() => { setActive("Competition Editions"); setShowCreate(true); }} className="h-10 rounded-md bg-gold px-4 text-xs font-black text-navy">Create edition</button></div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                { [
                  { label: "Registered schools", value: "24", note: "+4 this week", color: "text-royal bg-blue-50", icon: GraduationCap },
                  { label: "Pending applications", value: "7", note: "Needs review", color: "text-amber-700 bg-amber-50", icon: ClipboardCheck },
                  { label: "Confirmed payments", value: "18", note: "Demo transactions", color: "text-green-700 bg-green-50", icon: WalletCards },
                  { label: "Active competitions", value: "1", note: "2026 edition", color: "text-violet-700 bg-violet-50", icon: Trophy }
                ].map((item) => { const Icon = item.icon; return (
                  <div key={item.label as string} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-start justify-between"><div className={`grid h-10 w-10 place-items-center rounded-lg ${item.color as string}`}><Icon size={19}/></div><span className="text-[10px] font-bold text-slate-400">THIS SEASON</span></div>
                    <p className="mt-5 text-xs font-bold text-slate-500">{item.label as string}</p><p className="mt-1 text-3xl font-black text-navy">{item.value as string}</p><p className="mt-2 text-xs text-slate-400">{item.note as string}</p>
                  </div>
                ); })}
              </div>

              <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
                <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4"><div><h3 className="text-sm font-black text-navy">Recent school applications</h3><p className="mt-1 text-xs text-slate-400">Demonstration registration records</p></div><a href="/admin/approvals" className="text-xs font-black text-royal">Review all</a></div>
                  <div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left"><thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500"><tr><th className="px-5 py-3">School</th><th className="px-5 py-3">District</th><th className="px-5 py-3">Documents</th><th className="px-5 py-3">Status</th><th className="px-5 py-3"></th></tr></thead><tbody>{schools.map(([name,initials,district,status,documents])=><tr key={name} className="border-t border-slate-100"><td className="px-5 py-4"><div className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-navy text-[10px] font-black text-gold">{initials}</div><p className="text-xs font-black text-navy">{name}</p></div></td><td className="px-5 py-4 text-xs text-slate-500">{district}</td><td className="px-5 py-4 text-xs text-slate-500">{documents}</td><td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-[10px] font-black ${status=== "Approved"?"bg-green-100 text-green-700":status=== "Pending"?"bg-amber-100 text-amber-700":"bg-blue-100 text-royal"}`}>{status}</span></td><td className="px-5 py-4"><button className="text-xs font-black text-royal">Open</button></td></tr>)}</tbody></table></div>
                </section>

                <aside className="space-y-6">
                  <section className="rounded-xl border border-slate-200 bg-white p-5"><div className="flex items-center justify-between"><h3 className="text-sm font-black text-navy">Season activity</h3><span className="text-[10px] text-slate-400">LIVE DEMO</span></div><div className="mt-5 flex h-32 items-end gap-2">{[42,68,54,82,72,94,64,88,76,105,92,118].map((height,index)=><div key={index} className="flex-1 rounded-t-sm bg-blue-100" style={{height:`${Math.min(height,120)/1.2}%`}}><div className="h-full rounded-t-sm bg-royal opacity-[0.75]"/></div>)}</div><div className="mt-3 flex justify-between text-[10px] text-slate-400"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span></div></section>
                  <section className="rounded-xl border border-slate-200 bg-navy p-5 text-white"><p className="text-[10px] font-black uppercase tracking-widest text-gold">Quick actions</p><div className="mt-4 grid grid-cols-2 gap-2"><a href="/admin/approvals" className="rounded-lg border border-white/10 p-3 text-xs font-bold"><ClipboardCheck size={16} className="mb-2 text-gold"/>Review schools</a><a href="/competition/control" className="rounded-lg border border-white/10 p-3 text-xs font-bold"><Trophy size={16} className="mb-2 text-gold"/>Control room</a><a href="/results" className="rounded-lg border border-white/10 p-3 text-xs font-bold"><Archive size={16} className="mb-2 text-gold"/>Publish results</a><a href="/vote" className="rounded-lg border border-white/10 p-3 text-xs font-bold"><Vote size={16} className="mb-2 text-gold"/>Voting</a></div></section>
                </aside>
              </div>
            </>
          ) : (
            <section className="min-h-[620px] rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-5 lg:px-7"><div><p className="text-[10px] font-black uppercase tracking-widest text-royal">Module {moduleIndex + 1} of {modules.length}</p><h2 className="mt-2 text-2xl font-black text-navy">{active}</h2></div><button onClick={() => setShowCreate(true)} className="h-10 rounded-md bg-navy px-4 text-xs font-black text-white">Add new</button></div>
              <div className="p-5 lg:p-7">
                {notice && <div className="mb-5 flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"><span>{notice}</span><button onClick={() => setNotice("")}><X size={16}/></button></div>}
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex h-11 items-center gap-2 rounded-md border border-slate-300 px-3 text-sm text-slate-500 sm:w-72"><Search size={16}/><input value={search} onChange={(event) => setSearch(event.target.value)} className="min-w-0 flex-1 outline-none" placeholder={`Search ${active.toLowerCase()}`}/></div>
                  <div className="flex gap-2"><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="h-11 rounded-md border border-slate-300 px-3 text-xs font-black text-navy"><option>All</option><option>Pending</option><option>Review</option><option>Active</option></select><button onClick={exportRecords} className="h-11 rounded-md border border-slate-300 px-4 text-xs font-black text-navy">Export CSV</button></div>
                </div>
                <div className="grid gap-4 sm:grid-cols-3"><div className="rounded-lg border border-slate-200 p-5"><p className="text-xs text-slate-500">Total records</p><p className="mt-2 text-3xl font-black text-navy">{records.length}</p></div><div className="rounded-lg border border-slate-200 p-5"><p className="text-xs text-slate-500">Needs attention</p><p className="mt-2 text-3xl font-black text-amber-600">{records.filter((record) => record.status !== "Active").length}</p></div><div className="rounded-lg border border-slate-200 p-5"><p className="text-xs text-slate-500">Active</p><p className="mt-2 text-3xl font-black text-green-600">{records.filter((record) => record.status === "Active").length}</p></div></div>
                <div className="mt-6 overflow-hidden rounded-lg border border-slate-200"><div className="grid grid-cols-[1fr_160px_130px_90px] border-b border-slate-200 bg-slate-50 px-4 py-3 text-[10px] font-black uppercase tracking-wider text-slate-500"><span>Name / record</span><span>Updated</span><span>Status</span><span>Action</span></div>{filteredRecords.map((record,index)=><div key={`${record.name}-${index}`} className="grid grid-cols-[1fr_160px_130px_90px] items-center border-b border-slate-100 px-4 py-4 last:border-0"><p className="text-xs font-black text-navy">{record.name}</p><p className="text-xs text-slate-500">{record.updated}</p><select value={record.status} onChange={(event)=>setRecords((current)=>current.map((item)=>item.name===record.name?{...item,status:event.target.value}:item))} className="w-fit rounded-full border-0 bg-blue-50 px-2.5 py-1 text-[10px] font-black text-royal"><option>Pending</option><option>Review</option><option>Active</option></select><button onClick={()=>setRecords((current)=>current.filter((item)=>item.name!==record.name))} className="text-xs font-black text-red-600">Archive</button></div>)}</div>
              </div>
            </section>
          )}
        </div>
      </div>

      {showCreate && <div className="fixed inset-0 z-[70] grid place-items-center bg-navy/50 p-5"><form onSubmit={createRecord} className="w-full max-w-md rounded-xl bg-white p-6 shadow-navy"><div className="flex items-center justify-between"><div><p className="text-[10px] font-black uppercase tracking-widest text-royal">New record</p><h2 className="mt-1 text-xl font-black text-navy">Add to {active}</h2></div><button type="button" onClick={() => setShowCreate(false)}><X size={18}/></button></div><label className="mt-6 block text-sm font-black text-navy">Name / title<input name="name" required autoFocus className="mt-2 h-12 w-full rounded-md border border-slate-300 px-4 outline-none focus:border-royal" placeholder="Enter a demonstration record"/></label><div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setShowCreate(false)} className="h-11 rounded-md border border-slate-300 px-4 text-xs font-black text-navy">Cancel</button><button className="h-11 rounded-md bg-navy px-5 text-xs font-black text-white">Create record</button></div></form></div>}
    </main>
  );
}
