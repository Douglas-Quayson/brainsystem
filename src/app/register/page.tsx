"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, GraduationCap, LockKeyhole, Mail, School } from "lucide-react";
import { createBrowserSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function SchoolRegistrationPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [schoolName, setSchoolName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [schoolType, setSchoolType] = useState("Public Junior High School");
  const [headteacher, setHeadteacher] = useState("");
  const [coordinator, setCoordinator] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const saveDraft = () => {
    localStorage.setItem("gwsq_demo_school", JSON.stringify({ schoolName, email, schoolType, headteacher, coordinator, status: "draft" }));
  };

  const submitRegistration = async () => {
    saveDraft();
    const supabase = createBrowserSupabaseClient();

    if (!supabase) {
      router.push("/school");
      return;
    }

    setSubmitting(true);
    setMessage("");

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: coordinator || headteacher || schoolName } },
      });

      if (authError) throw authError;

      if (!authData.user) {
        setMessage("Check your email to confirm the account before continuing.");
        return;
      }

      if (!authData.session) {
        setMessage("Account created. Confirm your email, then sign in before completing the school profile.");
        return;
      }

      const { error: schoolError } = await supabase.from("schools").insert({
        owner_user_id: authData.user.id,
        name: schoolName,
        school_type: schoolType,
        district: "Gomoa West",
        contact_email: email,
        headteacher_name: headteacher,
        coordinating_teacher_name: coordinator,
      });

      if (schoolError) throw schoolError;
      router.push("/school");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Registration could not be saved.");
    } finally {
      setSubmitting(false);
    }
  };

  const next = () => {
    setMessage("");

    if (step === 1) {
      if (!schoolName.trim() || !email.trim() || !password || !confirmPassword) {
        setMessage("Complete every account field before continuing.");
        return;
      }
      if (password.length < 8) {
        setMessage("Use a password with at least 8 characters.");
        return;
      }
      if (password !== confirmPassword) {
        setMessage("The passwords do not match.");
        return;
      }
    }

    if (step === 2 && (!headteacher.trim() || !coordinator.trim())) {
      setMessage("Provide the headteacher and coordinating teacher names.");
      return;
    }

    if (step < 3) setStep(step + 1);
    else submitRegistration();
  };

  return (
    <main className="min-h-screen bg-mist">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
          <a href="/" className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-full bg-navy text-gold"><GraduationCap size={22}/></div><div><p className="font-black text-navy">BRAIN</p><p className="text-[10px] font-bold tracking-[0.2em] text-royal">SYSTEM</p></div></a>
          <a href="/" className="flex items-center gap-2 text-sm font-bold text-navy"><ArrowLeft size={16}/> Back to website</a>
        </div>
      </header>

      <div className="relative mb-6 h-36 overflow-hidden rounded-xl bg-navy">
        <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=85" alt="Junior high students in a classroom" className="absolute inset-0 h-full w-full object-cover opacity-25"/>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,31,61,.96),rgba(22,93,255,.58))]"/>
        <div className="relative flex h-full items-end p-6">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-gold">School registration</p>
            <p className="mt-1 text-xl font-black text-white">Complete your 2026 competition application</p>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 lg:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-black uppercase tracking-widest text-royal">Registration</p>
          {["Account details","School profile","Review & submit"].map((label, index) => (
            <div key={label} className="mt-5 flex gap-3">
              <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-black ${step > index+1 ? "bg-green-100 text-green-700" : step === index+1 ? "bg-navy text-white" : "bg-slate-100 text-slate-400"}`}>{step > index+1 ? <Check size={14}/> : index+1}</div>
              <p className={`pt-1.5 text-sm ${step === index+1 ? "font-black text-navy" : "text-slate-500"}`}>{label}</p>
            </div>
          ))}
        </aside>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
          {step === 1 && <><p className="text-xs font-black uppercase tracking-widest text-royal">Step 1 of 3</p><h1 className="mt-2 text-3xl font-black text-navy">Create your school account</h1><p className="mt-2 text-sm text-slate-500">This account will be used to manage registration and the official team.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-bold text-navy">School name<input value={schoolName} onChange={(e)=>setSchoolName(e.target.value)} className="mt-2 h-12 w-full rounded-md border border-slate-300 px-4 outline-none focus:border-royal" placeholder="Official school name"/></label>
              <label className="text-sm font-bold text-navy">School email<input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" className="mt-2 h-12 w-full rounded-md border border-slate-300 px-4 outline-none focus:border-royal" placeholder="school@example.com"/></label>
              <label className="text-sm font-bold text-navy">Password<input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="mt-2 h-12 w-full rounded-md border border-slate-300 px-4 outline-none focus:border-royal" placeholder="Create a strong password"/></label>
              <label className="text-sm font-bold text-navy">Confirm password<input type="password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} className="mt-2 h-12 w-full rounded-md border border-slate-300 px-4 outline-none focus:border-royal" placeholder="Repeat password"/></label>
            </div></>}

          {step === 2 && <><p className="text-xs font-black uppercase tracking-widest text-royal">Step 2 of 3</p><h1 className="mt-2 text-3xl font-black text-navy">Complete the school profile</h1><div className="mt-8 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-bold text-navy">School type<select value={schoolType} onChange={(e)=>setSchoolType(e.target.value)} className="mt-2 h-12 w-full rounded-md border border-slate-300 bg-white px-4"><option>Public Junior High School</option><option>Private Junior High School</option></select></label>
            <label className="text-sm font-bold text-navy">District<input className="mt-2 h-12 w-full rounded-md border border-slate-300 px-4" value="Gomoa West" readOnly/></label>
            <label className="text-sm font-bold text-navy">Headteacher<input className="mt-2 h-12 w-full rounded-md border border-slate-300 px-4" value={headteacher} onChange={(e)=>setHeadteacher(e.target.value)} placeholder="Full name"/></label>
            <label className="text-sm font-bold text-navy">Coordinating teacher<input className="mt-2 h-12 w-full rounded-md border border-slate-300 px-4" value={coordinator} onChange={(e)=>setCoordinator(e.target.value)} placeholder="Full name"/></label>
          </div></>}

          {step === 3 && <><p className="text-xs font-black uppercase tracking-widest text-royal">Step 3 of 3</p><h1 className="mt-2 text-3xl font-black text-navy">Review before continuing</h1><div className="mt-8 rounded-lg bg-blue-50 p-5"><School className="text-royal"/><p className="mt-3 font-black text-navy">{schoolName || "Your school"}</p><p className="mt-1 flex items-center gap-2 text-sm text-slate-600"><Mail size={14}/>{email || "school@example.com"}</p></div><p className="mt-5 flex gap-2 text-sm leading-6 text-slate-600"><LockKeyhole className="shrink-0 text-green-600" size={18}/> By continuing, you create a demonstration registration record. No real payment or official approval will occur.</p></>}

          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6"><button onClick={()=>step>1 && setStep(step-1)} className="text-sm font-bold text-slate-500" disabled={step===1}>Previous</button><button onClick={next} className="flex h-12 items-center gap-2 rounded-md bg-gold px-5 text-sm font-black text-navy" disabled={submitting}>{step===3 ? "Go to dashboard" : "Save & continue"}<ArrowRight size={17}/></button></div>
          {message && <p className="mt-4 text-center text-sm text-red-500">{message}</p>}
        </section>
      </div>
    </main>
  );
}
