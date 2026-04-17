"use client";
import Link from "next/link";
import { useState } from "react";
import { ShieldCheck, ArrowRight, CheckCircle, AlertTriangle, Clock, FileX, ThumbsDown, Hammer } from "lucide-react";

export default function LandingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", trade: "", email: "", issue: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Nav */}
      <header className="border-b border-slate-200 sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-slate-900 text-lg">SiteReady</span>
          </div>
          <a href="#get-started" className="bg-blue-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
            Get Compliant in 48 Hours
          </a>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="py-20 md:py-28 px-6 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-8 border border-red-100">
            <AlertTriangle className="w-3.5 h-3.5" />
            For roofers, electricians, plumbers, groundworkers &amp; fit-out contractors
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6 leading-[1.15]">
            Stop Losing Jobs<br className="hidden md:block" /> Over Missing RAMS
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-4 leading-relaxed max-w-2xl mx-auto">
            We generate your RAMS and compliance documents, get them reviewed by a qualified H&amp;S professional, and have them ready to submit — in 48 hours.
          </p>
          <p className="text-base text-slate-500 mb-10 max-w-xl mx-auto">
            No consultants. No chasing. No last-minute panics before a job starts.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#get-started" className="w-full sm:w-auto bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-lg shadow-lg shadow-blue-100">
              Get Compliant in 48 Hours
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#how-it-works" className="w-full sm:w-auto text-slate-600 font-medium px-6 py-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-center">
              See how it works
            </a>
          </div>
        </div>
      </section>

      {/* ── PAIN POINTS ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Sound familiar?</h2>
            <p className="text-slate-500">If any of these have happened to you, you&apos;re not alone.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                icon: FileX,
                text: "You&apos;ve had a job delayed — or flat-out rejected — because your RAMS weren&apos;t accepted by the principal contractor.",
              },
              {
                icon: Clock,
                text: "You&apos;ve spent hours trying to write documents yourself, not sure if they&apos;re actually compliant, and not confident you&apos;ve covered everything.",
              },
              {
                icon: ThumbsDown,
                text: "You&apos;ve lost a contract because you didn&apos;t have CHAS or Constructionline, and didn&apos;t know where to start.",
              },
              {
                icon: AlertTriangle,
                text: "You&apos;ve had last-minute stress the night before a job starts because the client is asking for paperwork you don&apos;t have.",
              },
              {
                icon: Hammer,
                text: "You know compliance is important but you&apos;re running a business — you don&apos;t have time to become an H&amp;S expert on top of everything else.",
              },
              {
                icon: ThumbsDown,
                text: "You&apos;ve paid a consultant before and it cost a fortune, took weeks, and you still weren&apos;t sure if you could use the same documents again.",
              },
            ].map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex gap-4 p-5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="w-9 h-9 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-red-500" />
                </div>
                <p className="text-slate-700 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: text }} />
              </div>
            ))}
          </div>
          <div className="mt-10 bg-amber-50 border border-amber-200 rounded-xl p-6 text-center">
            <p className="text-amber-900 font-semibold text-base">Every time this happens, it&apos;s costing you money, time, and jobs.</p>
            <p className="text-amber-700 text-sm mt-1">There&apos;s a straightforward fix — and it doesn&apos;t involve hiring a consultant.</p>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-20 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Here&apos;s how it works</h2>
            <p className="text-slate-500">Four steps. Sorted in 48 hours.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "Tell us about the job",
                desc: "Enter the project details, trade, and site hazards. Takes about 5 minutes. You can upload photos if it helps.",
              },
              {
                step: "2",
                title: "We generate your documents",
                desc: "SiteReady produces a full set of RAMS — specific to your job, your trade, and your site.",
              },
              {
                step: "3",
                title: "A qualified professional reviews them",
                desc: "A real H&S expert checks every document before it goes out. Not a chatbot. A qualified human.",
              },
              {
                step: "4",
                title: "You get documents ready to submit",
                desc: "Download, send, and start the job. No rejections. No last-minute rewrites. No stress.",
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm relative">
                <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm mb-4">
                  {step}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2 text-sm">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href="#get-started" className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition-colors text-base shadow-lg shadow-blue-100">
              Get Started Now
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── TRUST ── */}
      <section className="py-16 px-6 bg-white border-y border-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { icon: ShieldCheck, title: "Reviewed by qualified H&S professionals", desc: "Every document is checked by a real person with H&S qualifications — not just auto-generated and sent." },
              { icon: Hammer, title: "Built for UK construction businesses", desc: "Written in plain English, built around UK law, and designed around how trades actually operate on site." },
              { icon: CheckCircle, title: "Meets CHAS & Constructionline expectations", desc: "Documents are structured to pass SSIP pre-qualification assessments, so you can win accredited work." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2 text-sm">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">What you actually get out of this</h2>
            <p className="text-slate-500">Less admin. More jobs. No more compliance anxiety.</p>
          </div>
          <div className="space-y-4">
            {[
              { headline: "You win more work", detail: "Turn up to every tender with the right documents in hand. Stop losing jobs before they&apos;ve even started." },
              { headline: "You get hours back every week", detail: "No more Saturday evenings rewriting RAMS. No more chasing templates online. It&apos;s handled." },
              { headline: "You stop worrying about compliance", detail: "Know that every document has been checked by a qualified professional. If something gets questioned, you&apos;re covered." },
              { headline: "You always have documents ready", detail: "Need RAMS for a new job tomorrow? Generate, review, done. You&apos;re never caught short." },
              { headline: "You look like a proper operation", detail: "Professional, consistent documents that make principal contractors and clients take you seriously — even as a small team." },
            ].map(({ headline, detail }) => (
              <div key={headline} className="flex gap-4 p-5 bg-white rounded-xl border border-slate-200">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900 text-sm">{headline}</p>
                  <p className="text-slate-500 text-sm mt-0.5 leading-relaxed" dangerouslySetInnerHTML={{ __html: detail }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ANCHOR ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">What does this cost?</h2>
          <p className="text-slate-500 mb-10 max-w-xl mx-auto">Less than you think. A lot less than the alternatives.</p>
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              { label: "H&S Consultant", price: "£300–£500/day", note: "Minimum day rate, weeks to deliver, documents you can barely reuse", color: "bg-red-50 border-red-100 text-red-900", noteColor: "text-red-500" },
              { label: "Doing It Yourself", price: "Your time + risk", note: "Hours every week, no review, and you still don&apos;t know if it&apos;ll be accepted", color: "bg-amber-50 border-amber-100 text-amber-900", noteColor: "text-amber-600" },
              { label: "SiteReady", price: "From £49/month", note: "Documents ready in 48 hours, reviewed by a professional, ready to submit", color: "bg-blue-600 border-blue-600 text-white", noteColor: "text-blue-200", highlight: true },
            ].map(({ label, price, note, color, noteColor, highlight }) => (
              <div key={label} className={`rounded-xl p-6 border ${color}`}>
                <p className={`text-xs font-semibold uppercase tracking-widest mb-3 ${highlight ? "text-blue-200" : "text-slate-400"}`}>{label}</p>
                <p className={`text-2xl font-extrabold mb-3 ${highlight ? "text-white" : ""}`}>{price}</p>
                <p className={`text-xs leading-relaxed ${noteColor}`} dangerouslySetInnerHTML={{ __html: note }} />
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-400">Pricing confirmed on early access. No contracts. Cancel any time.</p>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-20 px-6 bg-slate-900">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Don&apos;t risk losing your next job over paperwork</h2>
          <p className="text-slate-400 mb-8 text-lg leading-relaxed">
            Every week you leave this unsorted, there&apos;s another job that could get held up, delayed, or lost. It doesn&apos;t have to be like this.
          </p>
          <a href="#get-started" className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition-colors text-lg shadow-xl shadow-blue-900/40">
            Request Early Access
            <ArrowRight className="w-5 h-5" />
          </a>
          <p className="text-slate-500 text-sm mt-4">Free 14-day trial · No credit card required</p>
        </div>
      </section>

      {/* ── FORM ── */}
      <section id="get-started" className="py-20 px-6 bg-white">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Get started today</h2>
            <p className="text-slate-500">Fill in the form and we&apos;ll be in touch within a few hours to get your first documents sorted.</p>
          </div>
          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">You&apos;re on the list</h3>
              <p className="text-slate-500">We&apos;ll be in touch shortly. In the meantime, take a look at the demo dashboard.</p>
              <Link href="/dashboard" className="inline-flex items-center gap-2 mt-6 text-blue-600 font-semibold hover:text-blue-700">
                View the dashboard <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-slate-50 rounded-2xl border border-slate-200 p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Your name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="James Davies"
                    className="w-full border border-slate-200 bg-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Company</label>
                  <input
                    type="text"
                    required
                    value={form.company}
                    onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                    placeholder="Davies Roofing Ltd"
                    className="w-full border border-slate-200 bg-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Trade</label>
                <select
                  required
                  value={form.trade}
                  onChange={e => setForm(f => ({ ...f, trade: e.target.value }))}
                  className="w-full border border-slate-200 bg-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select your trade...</option>
                  {["Roofing", "Electrical", "Plumbing", "Groundworks", "Fit-Out", "Scaffolding", "Painting & Decorating", "Carpentry", "Demolition", "HVAC", "Other"].map(t => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="james@daviesroofing.co.uk"
                  className="w-full border border-slate-200 bg-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  What&apos;s your biggest compliance headache? <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <textarea
                  rows={3}
                  value={form.issue}
                  onChange={e => setForm(f => ({ ...f, issue: e.target.value }))}
                  placeholder="e.g. RAMS keep getting rejected, not sure if I need CHAS, always sorting documents last minute..."
                  className="w-full border border-slate-200 bg-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-base"
              >
                Request Early Access
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-xs text-slate-400 text-center">No spam. No sales calls unless you want one. We&apos;ll just reach out to get you set up.</p>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-sm">SiteReady</span>
          </div>
          <p className="text-sm">2025 SiteReady. Built for UK construction businesses.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
