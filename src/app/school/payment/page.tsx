"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, CreditCard, LockKeyhole, ShieldCheck } from "lucide-react";

export default function TestPaymentPage() {
  const router = useRouter();
  const confirm = () => {
    localStorage.setItem("gwsq_demo_payment", JSON.stringify({ status:"test-success", amount:0, reference:"TEST-DEMO-ONLY" }));
    router.push("/school/confirmation");
  };

  return <main className="min-h-screen bg-mist"><header className="border-b border-slate-200 bg-white"><div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-5"><a href="/school" className="flex items-center gap-2 text-sm font-bold text-navy"><ArrowLeft size={16}/>School dashboard</a><span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-700">TEST MODE</span></div></header>
    <div className="mx-auto max-w-5xl px-5 py-10"><div className="relative mb-8 h-40 overflow-hidden rounded-xl bg-navy"><img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=85" alt="Registration and payment documents" className="absolute inset-0 h-full w-full object-cover opacity-20"/><div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,31,61,.96),rgba(22,93,255,.62))]"/><div className="relative flex h-full items-end p-6"><div><p className="text-xs font-black uppercase tracking-widest text-gold">Test checkout</p><h1 className="mt-2 text-3xl font-black text-white">Complete registration payment</h1></div></div></div>
      <div className="mt-8 grid gap-6 md:grid-cols-[1fr_360px]"><section className="rounded-xl border border-slate-200 bg-white p-6"><div className="flex items-center gap-3 border-b border-slate-100 pb-5"><div className="grid h-12 w-12 place-items-center rounded-lg bg-blue-50 text-royal"><CreditCard size={22}/></div><div><p className="font-black text-navy">Demonstration registration fee</p><p className="text-xs text-slate-500">No payment provider is called</p></div></div><div className="mt-5 space-y-4"><label className="block text-sm font-bold text-navy">Payment method<div className="mt-2 flex h-14 items-center gap-3 rounded-md border-2 border-royal bg-blue-50 px-4"><CheckCircle2 size={18} className="text-royal"/><span>Test mobile money / card</span></div></label><div className="rounded-lg bg-amber-50 p-4 text-sm leading-6 text-amber-800"><strong>Demonstration only.</strong> Confirming this screen creates a mock success status in browser storage. It must never be presented as real payment verification.</div></div></section>
        <aside className="h-fit rounded-xl border border-slate-200 bg-navy p-6 text-white"><p className="text-xs font-black uppercase tracking-widest text-gold">Payment summary</p><div className="mt-5 flex justify-between border-b border-white/10 pb-5"><span className="text-sm text-slate-300">Registration fee</span><span className="font-black">GH₵ 0.00</span></div><p className="mt-5 text-xs leading-5 text-slate-300">The official fee has not been supplied and remains configurable.</p><button onClick={confirm} className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-md bg-gold text-sm font-black text-navy"><LockKeyhole size={16}/>Confirm test payment</button><p className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-400"><ShieldCheck size={13}/>No card details collected</p></aside></div>
    </div></main>;
}
