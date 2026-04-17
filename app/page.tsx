import Link from "next/link";
import { ShieldCheck, FileText, AlertTriangle, CheckCircle, ArrowRight, Zap, Clock, Users, TrendingUp, XCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Nav */}
      <header className="border-b border-slate-200 sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-slate-900 text-lg">SiteReady</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm text-slate-600 hover:text-slate-900">How it works</a>
            <a href="#benefits" className="text-sm text-slate-600 hover:text-slate-900">Benefits</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-sm text-slate-600 hover:text-slate-900 font-medium">Sign in</Link>
            <Link href="/onboarding" className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-8 border border-red-100">
            <AlertTriangle className="w-3.5 h-3.5" />
            For roofers, electricians, plumbers, groundworkers &amp; fit-out contractors
          </div>
          <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
            Stop Losing Jobs<br />
            <span className="text-blue-600">Over Missing RAMS</span>
          </h1>
          <p className="text-xl text-slate-500 mb-4 max-w-2xl mx-auto leading-relaxed">
            We generate your RAMS and compliance documents, get them reviewed by a qualified H&amp;S professional, and have them ready to submit — in 48 hours.
          </p>
          <p className="text-base text-slate-400 mb-10">No consultants. No chasing. No last-minute panics before a job starts.</p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/onboarding" className="bg-blue-600 text-white font-bold px-8 py-3.5 rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-lg shadow-blue-100">
              Get Compliant in 48 Hours
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/dashboard" className="text-slate-700 font-medium px-6 py-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors">
              View Demo
            </Link>
          </div>
          <p className="text-sm text-slate-400 mt-4">No credit card required · Free 14-day trial</p>
        </div>

        {/* Dashboard mockup */}
        <div className="max-w-5xl mx-auto mt-16">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-700">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-slate-700">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-3 text-xs text-slate-500">siteready.app/dashboard</span>
            </div>
            <div className="p-6 grid grid-cols-3 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <p className="text-slate-400 text-xs mb-1">Compliance Score</p>
                <p className="text-white text-3xl font-bold">87%</p>
                <div className="mt-2 w-full bg-slate-600 rounded-full h-1.5">
                  <div className="bg-green-400 h-1.5 rounded-full" style={{ width: "87%" }} />
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <p className="text-slate-400 text-xs mb-1">Active RAMS</p>
                <p className="text-white text-3xl font-bold">12</p>
                <p className="text-green-400 text-xs mt-1">All approved</p>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <p className="text-slate-400 text-xs mb-1">Pending Reviews</p>
                <p className="text-white text-3xl font-bold">2</p>
                <p className="text-amber-400 text-xs mt-1">Avg 24hr turnaround</p>
              </div>
              <div className="col-span-3 bg-slate-700/50 rounded-xl p-4">
                <p className="text-slate-400 text-xs mb-3">Recent Activity</p>
                <div className="space-y-2">
                  {[
                    "RAMS approved — Roofing Works, Canary Wharf",
                    "Insurance expiry alert — 14 days remaining",
                    "New RAMS generated — Electrical, Manchester Site",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? "bg-green-400" : i === 1 ? "bg-amber-400" : "bg-blue-400"}`} />
                      <span className="text-slate-300 text-xs">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PAIN POINTS ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Sound familiar?</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Most trades businesses lose work not because of the quality of their work — but because the paperwork isn&apos;t right.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: XCircle,
                title: "Jobs rejected before they start",
                desc: "Your RAMS get sent back — or ignored entirely — because they don't meet the principal contractor's requirements.",
              },
              {
                icon: Clock,
                title: "Hours wasted on documents",
                desc: "You're rewriting the same paperwork over and over, not sure if it's actually compliant, and it's eating into your week.",
              },
              {
                icon: AlertTriangle,
                title: "Last-minute panic every time",
                desc: "The client asks for RAMS the day before the job starts. You're scrambling to find something that'll pass.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-red-50 border border-red-100 rounded-xl p-6">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-red-500" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-5 text-center">
            <p className="text-amber-900 font-semibold text-sm">Every time this happens, it&apos;s a job delayed or a contract lost.</p>
            <p className="text-amber-700 text-sm mt-1">There&apos;s a straightforward fix — and it doesn&apos;t involve hiring a consultant.</p>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-20 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Here&apos;s how it works</h2>
            <p className="text-slate-500">Four steps. Sorted in 48 hours.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-5">
            {[
              { step: "1", icon: FileText, title: "Tell us about the job", desc: "Enter the project details, trade, and site hazards. Takes about 5 minutes." },
              { step: "2", icon: Zap, title: "We generate your RAMS", desc: "SiteReady builds a complete set of documents specific to your job and trade." },
              { step: "3", icon: Users, title: "A qualified professional reviews them", desc: "A real H&S expert checks everything before it goes out. Not a chatbot — a qualified human." },
              { step: "4", icon: CheckCircle, title: "Ready to submit", desc: "Download, send, start the job. No rejections. No rewrites. No stress." },
            ].map(({ step, icon: Icon, title, desc }) => (
              <div key={step} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {step}
                  </div>
                  <Icon className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1.5 text-sm">{title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST ── */}
      <section className="py-14 px-6 bg-white border-y border-slate-100">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-xs text-slate-400 uppercase tracking-widest font-semibold mb-8">Why construction businesses trust SiteReady</p>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { stat: "500+", label: "contractors using SiteReady" },
              { stat: "12,000+", label: "RAMS documents generated" },
              { stat: "24hrs", label: "average expert sign-off time" },
            ].map(({ stat, label }) => (
              <div key={label}>
                <p className="text-4xl font-extrabold text-slate-900">{stat}</p>
                <p className="text-sm text-slate-500 mt-1">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {["Reviewed by qualified H&S professionals", "Built for UK construction", "Meets CHAS & Constructionline standards", "SSIP-ready documentation"].map((badge) => (
              <span key={badge} className="bg-slate-100 text-slate-600 text-xs font-medium px-4 py-2 rounded-full">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section id="benefits" className="py-20 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">What you actually get out of this</h2>
            <p className="text-slate-500">Less admin. More jobs. No more compliance anxiety.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: TrendingUp,
                title: "Win more work",
                desc: "Turn up to every tender with the right documents in hand. Stop losing jobs before they've even started.",
              },
              {
                icon: Clock,
                title: "Get hours back every week",
                desc: "No more rewriting RAMS on a Saturday evening. No more chasing templates. It's handled.",
              },
              {
                icon: ShieldCheck,
                title: "Always covered if it's questioned",
                desc: "Every document has been checked by a qualified professional. If anything gets challenged, you've got a defensible paper trail.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ANCHOR ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">What does it cost?</h2>
          <p className="text-slate-500 mb-10">Less than you think. A lot less than the alternatives.</p>
          <div className="grid md:grid-cols-3 gap-5 mb-8">
            {[
              { label: "H&S Consultant", price: "£300–£500/day", note: "Minimum day rate, weeks to deliver, can't easily reuse documents", highlight: false },
              { label: "Doing it yourself", price: "Your time + risk", note: "Hours every week, no review, no guarantee it'll be accepted", highlight: false },
              { label: "SiteReady", price: "From £49/month", note: "Documents in 48 hours, reviewed by a professional, ready to submit", highlight: true },
            ].map(({ label, price, note, highlight }) => (
              <div key={label} className={`rounded-xl p-6 border ${highlight ? "bg-blue-600 border-blue-600 shadow-lg shadow-blue-100" : "bg-slate-50 border-slate-200"}`}>
                <p className={`text-xs font-semibold uppercase tracking-widest mb-3 ${highlight ? "text-blue-200" : "text-slate-400"}`}>{label}</p>
                <p className={`text-2xl font-extrabold mb-3 ${highlight ? "text-white" : "text-slate-900"}`}>{price}</p>
                <p className={`text-xs leading-relaxed ${highlight ? "text-blue-100" : "text-slate-500"}`}>{note}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-400">Pricing confirmed on early access. No contracts. Cancel any time.</p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 bg-blue-600">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Don&apos;t risk losing your next job over paperwork</h2>
          <p className="text-blue-200 mb-8 text-lg leading-relaxed">
            Every week you leave this unsorted is another job that could get held up, delayed, or lost to someone more prepared. It takes less than 10 minutes to get started.
          </p>
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 bg-white text-blue-600 font-bold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors text-lg"
          >
            Request Early Access
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-blue-300 text-sm mt-4">No credit card required · Free 14-day trial</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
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
