import {
  ArrowRight, Award, CalendarDays, ChevronRight, FlaskConical,
  GraduationCap, Laptop2, MapPin, Medal, Menu, Newspaper,
  Search, Trophy, UsersRound
} from "lucide-react";

const navItems = ["Home", "About", "Competition", "Schools", "Resources", "Training", "News", "Gallery", "Innovation", "Results"];

const categories = [
  { title: "Science", text: "Build observation, inquiry and scientific reasoning.", icon: FlaskConical, color: "bg-blue-50 text-blue-700" },
  { title: "Mathematics", text: "Strengthen logic, analysis and problem-solving.", icon: Award, color: "bg-amber-50 text-amber-700" },
  { title: "Computing", text: "Explore algorithms, digital literacy and coding.", icon: Laptop2, color: "bg-cyan-50 text-cyan-700" },
  { title: "Technology & Innovation", text: "Turn ideas into solutions with real-world impact.", icon: Trophy, color: "bg-violet-50 text-violet-700" },
];

const schools = [
  ["WJ", "Westfield Junior High", "Apam"],
  ["CA", "Central Academy JHS", "Agona Swedru"],
  ["GB", "Gomoa Brilliant School", "Mankessim"],
  ["EV", "Evergreen JHS", "Budumburam"],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <header className="relative z-50 border-b border-slate-200/80 bg-white">
        <div className="hidden border-b border-slate-100 bg-navy py-2 text-white md:block">
          <div className="mx-auto flex max-w-[1380px] items-center justify-between px-6 text-xs">
            <div className="flex items-center gap-5 text-slate-300">
              <span>Gomoa West District, Central Region</span>
              <span className="text-gold">2026 Edition</span>
            </div>
            <div className="flex items-center gap-5">
              <a href="#news">Announcements</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </div>

        <div className="mx-auto flex h-[82px] max-w-[1380px] items-center justify-between px-5 lg:px-6">
          <a href="#" className="flex items-center gap-3" aria-label="BrainSystem homepage">
            <div className="grid h-12 w-12 place-items-center rounded-full border-2 border-gold bg-navy text-gold">
              <GraduationCap size={25} strokeWidth={1.8} />
            </div>
            <div className="leading-none">
              <p className="text-[18px] font-black tracking-tight text-navy">BRAIN</p>
              <p className="mt-0.5 text-[11px] font-bold tracking-[0.24em] text-royal">SYSTEM</p>
            </div>
          </a>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item} href={item === "Results" ? "/results" : `#${item.toLowerCase().replace(" ", "-")}`} className="rounded-md px-3 py-2 text-[13px] font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-royal">
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href="/login" className="hidden h-11 items-center gap-2 rounded-md border border-slate-300 px-4 text-sm font-bold text-navy transition hover:border-navy sm:flex">
              Platform Login
            </a>
            <a href="/register" className="hidden h-11 items-center rounded-md bg-gold px-4 text-sm font-black text-navy shadow-[0_8px_24px_rgba(244,180,0,.25)] transition hover:-translate-y-0.5 md:flex">
              Register School
            </a>
            <button className="grid h-11 w-11 place-items-center rounded-md border border-slate-200 text-navy xl:hidden" aria-label="Open menu">
              <Menu size={21} />
            </button>
          </div>
        </div>
      </header>

      <section className="hero-grid relative bg-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_32%,rgba(22,93,255,.35),transparent_28%),linear-gradient(100deg,#071f3d_0%,#071f3d_58%,#0b2d55_100%)]" />
        <div className="relative mx-auto grid min-h-[600px] max-w-[1380px] items-center gap-10 px-5 py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-6">
          <div className="max-w-[680px]">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-100">
              <span className="h-2 w-2 rounded-full bg-gold" />
              2026 Competition Season
            </div>
            <h1 className="max-w-[650px] text-5xl font-black leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-[72px]">
              Inspiring minds.<br />
              <span className="text-gold">Advancing innovation.</span>
            </h1>
            <p className="mt-6 max-w-[590px] text-base leading-7 text-slate-200 sm:text-lg">
              The premier STEM academic competition for Junior High Schools across Gomoa West District.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="/register" className="flex h-14 items-center gap-3 rounded-md bg-gold px-6 text-sm font-black text-navy shadow-[0_14px_36px_rgba(244,180,0,.22)] transition hover:-translate-y-1">
                Register your school <ArrowRight size={18} />
              </a>
              <a href="#resources" className="flex h-14 items-center gap-3 rounded-md border border-white/25 bg-white/5 px-6 text-sm font-bold text-white transition hover:bg-white/10">
                Explore resources <ChevronRight size={18} />
              </a>
            </div>

            <div className="mt-12 grid max-w-[520px] grid-cols-3 border-t border-white/15 pt-6">
              <div><p className="text-3xl font-black text-white">4</p><p className="mt-1 text-xs font-semibold text-slate-300">STEM disciplines</p></div>
              <div className="border-l border-white/15 pl-6"><p className="text-3xl font-black text-white">2026</p><p className="mt-1 text-xs font-semibold text-slate-300">Competition year</p></div>
              <div className="border-l border-white/15 pl-6"><p className="text-3xl font-black text-white">JHS</p><p className="mt-1 text-xs font-semibold text-slate-300">Junior High level</p></div>
            </div>
          </div>

          <div className="relative mx-auto hidden w-full max-w-[560px] lg:block">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -bottom-14 -left-10 h-44 w-44 rounded-full bg-royal/15 blur-2xl" />
            <div className="relative aspect-[1.1] rounded-[28px] border border-white/15 bg-white/[0.06] p-5 shadow-navy backdrop-blur-sm">
              <div className="relative h-full overflow-hidden rounded-[20px] bg-navy">
                <img
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85"
                  alt="Students participating in a classroom learning activity"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,31,61,.06),rgba(7,31,61,.82))]" />
                <div className="absolute right-5 top-5 grid h-16 w-16 place-items-center rounded-full border-4 border-white/90 bg-navy shadow-xl">
                  <Trophy size={30} className="text-gold" strokeWidth={1.7} />
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between rounded-lg border border-white/20 bg-navy/80 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Competition season</p>
                    <p className="mt-1 text-lg font-black text-white">Gomoa West 2026</p>
                  </div>
                  <span className="rounded-full bg-gold px-3 py-1 text-[10px] font-black uppercase text-navy">Demo date pending</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[1380px] grid-cols-2 divide-x divide-slate-200 px-5 md:grid-cols-4 lg:px-6">
          {[[Trophy,"Live competitions","Fixtures & verified results"],[GraduationCap,"Learning hub","Resources & practice"],[UsersRound,"School network","Registration & teams"],[Medal,"Innovation","Projects & exhibitions"]].map(([Icon,title,text]) => (
            <div key={title as string} className="flex items-center gap-3 px-3 py-5 md:px-6">
              <Icon size={24} className="shrink-0 text-royal" />
              <div><p className="text-sm font-black text-navy">{title as string}</p><p className="text-xs text-slate-500">{text as string}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="Competition" className="bg-mist py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 lg:px-6">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-royal">What we celebrate</p>
              <h2 className="text-3xl font-black tracking-tight text-navy sm:text-4xl">Four disciplines. One platform.</h2>
            </div>
            <a href="#" className="hidden items-center gap-2 text-sm font-black text-royal md:flex">View competition <ArrowRight size={16} /></a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map(({ title, text, icon: Icon, color }) => (
              <article key={title} className="group rounded-xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-blue-200">
                <div className={`mb-7 grid h-12 w-12 place-items-center rounded-lg ${color}`}><Icon size={24} /></div>
                <h3 className="text-lg font-black text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                <a href="#" className="mt-6 flex items-center gap-1 text-xs font-black uppercase tracking-wider text-royal">Explore <ChevronRight size={14} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="register" className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1380px] items-center gap-12 px-5 lg:grid-cols-2 lg:px-6">
          <div className="relative overflow-hidden rounded-2xl bg-navy p-8 text-white sm:p-10">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85"
              alt="Junior high students learning together"
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(7,31,61,.96),rgba(7,31,61,.72))]" />
            <div className="relative">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">School registration</p>
              <h2 className="mt-4 max-w-md text-3xl font-black leading-tight sm:text-4xl">Ready to represent your school?</h2>
              <p className="mt-4 max-w-lg leading-7 text-slate-300">Create a school account, prepare your team, complete the required documents and track approval from one place.</p>
              <a href="/register" className="mt-8 inline-flex h-12 items-center gap-2 rounded-md bg-gold px-5 text-sm font-black text-navy">Start registration <ArrowRight size={17} /></a>
            </div>
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-royal">Simple journey</p>
            <h2 className="mt-3 text-3xl font-black text-navy">From application to competition.</h2>
            <div className="mt-8 space-y-5">
              {[["01","Create your school account","Verify the coordinating teacher and school details."],["02","Register the team","Add contestants and required documents."],["03","Confirm and pay","Complete payment and receive confirmation."],["04","Prepare and compete","Access resources and follow fixtures."]].map(([number,title,text]) => (
                <div key={number} className="flex gap-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-black text-royal">{number}</div>
                  <div><h3 className="font-black text-navy">{title}</h3><p className="mt-1 text-sm text-slate-500">{text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="Schools" className="border-y border-slate-200 bg-mist py-20">
        <div className="mx-auto max-w-[1380px] px-5 lg:px-6">
          <div className="mb-8 flex items-end justify-between"><div><p className="text-xs font-black uppercase tracking-[0.18em] text-royal">School network</p><h2 className="mt-3 text-3xl font-black text-navy">Participating schools</h2></div><button className="hidden h-11 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-sm font-bold text-navy md:flex"><Search size={16}/> Search directory</button></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {schools.map(([initials,name,place]) => (
              <article key={name} className="school-card rounded-xl border border-slate-200 bg-white p-5 transition hover:shadow-card">
                <div className="flex items-center gap-4"><div className="grid h-14 w-14 place-items-center rounded-full bg-navy text-sm font-black text-gold">{initials}</div><div><h3 className="text-sm font-black text-navy">{name}</h3><p className="mt-1 flex items-center gap-1 text-xs text-slate-500"><MapPin size={12}/>{place}</p></div></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="news" className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 lg:px-6">
          <div className="mb-8 flex items-end justify-between"><div><p className="text-xs font-black uppercase tracking-[0.18em] text-royal">Latest updates</p><h2 className="mt-3 text-3xl font-black text-navy">News and announcements</h2></div><a href="#" className="hidden text-sm font-black text-royal md:block">View all news →</a></div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {tag:"Announcement",title:"Registration information coming soon",date:"Official notice",image:"https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=85"},
              {tag:"Competition",title:"How the STEM quiz stages will work",date:"Programme guide",image:"https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=85"},
              {tag:"Resources",title:"Preparing students for academic excellence",date:"Learning feature",image:"https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85"}
            ].map((item) => (
              <article key={item.title} className="news-card overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="relative h-44 overflow-hidden">
                  <img src={item.image} alt="" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,31,61,.02),rgba(7,31,61,.58))]" />
                  <Newspaper className="absolute bottom-5 left-5 text-white/90" size={38}/>
                </div>
                <div className="p-5"><p className="text-[11px] font-black uppercase tracking-wider text-royal">{item.tag}</p><h3 className="mt-3 min-h-14 text-lg font-black leading-snug text-navy">{item.title}</h3><p className="mt-4 border-t border-slate-100 pt-4 text-xs text-slate-500"><CalendarDays className="mr-1 inline" size={13}/>{item.date}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-navy text-white">
        <div className="mx-auto max-w-[1380px] px-5 py-14 lg:px-6">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_.8fr_1.1fr]">
            <div><div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-full border-2 border-gold text-gold"><GraduationCap size={23}/></div><div><p className="font-black">BRAIN</p><p className="text-[10px] font-bold tracking-[0.22em] text-gold">SYSTEM</p></div></div><p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">Inspiring minds, advancing innovation and building tomorrow through academic excellence.</p></div>
            <div><h3 className="text-sm font-black">Platform</h3><div className="mt-4 space-y-3 text-sm text-slate-300"><a className="block" href="#Competition">Competition</a><a className="block" href="#Schools">Schools</a><a className="block" href="#resources">Resources</a></div></div>
            <div><h3 className="text-sm font-black">Account</h3><div className="mt-4 space-y-3 text-sm text-slate-300"><a className="block" href="/login">Platform login</a><a className="block" href="/organization/register">Create organisation</a><a className="block" href="/organization">Organisation dashboard</a></div></div>
            <div><h3 className="text-sm font-black">Competition</h3><div className="mt-4 space-y-3 text-sm text-slate-300"><a className="block" href="/vote">Audience voting demo</a><a className="block" href="/results">Results archive demo</a><a className="block" href="/competition/control">Control room demo</a><a className="block" href="/login">Super administrator login</a></div></div>
          </div>
        </div>
        <div className="border-t border-white/10"><div className="mx-auto flex max-w-[1380px] flex-col gap-3 px-5 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-6"><p>© 2026 BrainSystem. All rights reserved.</p><p>Designed & developed by <span className="font-black text-gold">Tokdozz</span></p><div className="flex gap-5"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Accessibility</a></div></div></div>
      </footer>
    </main>
  );
}
