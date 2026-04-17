import Link from "next/link";
import { ShieldCheck, FileText, Users, CheckCircle, ArrowRight, Star, Zap, Clock, XCircle, Building2, BadgeCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="border-b border-slate-200 sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-slate-900 text-lg">SiteReady</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#pain" className="text-sm text-slate-600 hover:text-slate-900">Why SiteReady</a>
            <a href="#features" className="text-sm text-slate-600 hover:text-slate-900">Features</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-sm text-slate-600 hover:text-slate-900 font-medium">Sign in</Link>
            <Link href="/onboarding" className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
            <BadgeCheck className="w-3.5 h-3.5" />
            CHAS · Constructionline · SafeContractor · SSIP
          </div>
          <h1 className="text-5xl font-bold text-slate-900 tracking-tight mb-6 leading-tight">
            Wrong paperwork is costing<br />
            <span className="text-blue-600">you contracts</span>
          </h1>
          <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Contractors lose directory listings and fail pre-qualification checks every day due to expired, missing, or non-compliant documentation. SiteReady fixes that — fast.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/onboarding" className="bg-blue-600 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2">
              Get Compliant Today
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/dashboard" className="text-slate-700 font-medium px-6 py-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors">
              View Demo
            </Link>
          </div>
          <p className="text-sm text-slate-400 mt-4">No credit card required · Free 14-day trial</p>
        </div>

        {/* Dashboard screenshot placeholder */}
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
                <p className="text-green-400 text-xs mt-1">↑ 3 this month</p>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <p className="text-slate-400 text-xs mb-1">Pending Reviews</p>
                <p className="text-white text-3xl font-bold">2</p>
                <p className="text-amber-400 text-xs mt-1">Avg 24hr turnaround</p>
              </div>
              <div className="col-span-3 bg-slate-700/50 rounded-xl p-4">
                <p className="text-slate-400 text-xs mb-3">Recent Activity</p>
                <div className="space-y-2">
                  {["RAMS approved — Roofing Works, Canary Wharf", "CHAS renewal reminder — expires in 14 days", "New job added — Electrical, Manchester Site"].map((item, i) => (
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

      {/* Pain Points */}
      <section id="pain" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Directory listings don&apos;t renew themselves</h2>
            <p className="text-slate-500 max-w-xl mx-auto">CHAS, Constructionline, SafeContractor — they all require correct, up-to-date documentation. Most contractors fail not because of the work, but the paperwork.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: XCircle,
                title: "Failed pre-qualification checks",
                desc: "A missing RAMS or an expired insurance certificate is all it takes to lose a tender. Buyers won't tell you why — they just move on.",
              },
              {
                icon: Clock,
                title: "Renewals that catch you out",
                desc: "CHAS, Constructionline, and SSIP accreditations expire without warning. Lapsing even briefly can remove you from approved contractor lists overnight.",
              },
              {
                icon: FileText,
                title: "Documents that don't hold up",
                desc: "Generic RAMS copied from the internet are rejected by H&S teams. Buyers want site-specific, properly reviewed documents — not templates.",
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
          {/* Directory logos row */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            {["CHAS", "Constructionline", "SafeContractor", "SSIP", "Achilles UVDB", "ISO 9001"].map((name) => (
              <div key={name} className="bg-slate-100 text-slate-600 text-sm font-semibold px-5 py-2.5 rounded-full">
                {name}
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-slate-400 mt-4">SiteReady keeps you compliant across all major UK contractor directories</p>
        </div>
      </section>

      {/* Solution / Features */}
      <section id="features" className="py-20 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Stay on every approved contractor list</h2>
            <p className="text-slate-500 max-w-xl mx-auto">SiteReady gives you the documents, sign-offs, and renewal alerts you need to stay accredited and win more work.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: "AI RAMS Generator",
                desc: "Generate site-specific RAMS in minutes — not days. Buyers and H&S teams accept them because they are built to spec, not copied from a template.",
                badge: "New",
              },
              {
                icon: Star,
                title: "NEBOSH-Certified Review",
                desc: "Every document is reviewed and signed off by a certified H&S professional within 24 hours. The kind of sign-off that satisfies any pre-qual requirement.",
                badge: null,
              },
              {
                icon: Building2,
                title: "Directory Renewal Tracker",
                desc: "Never let a CHAS, Constructionline, or SSIP lapse. SiteReady tracks every expiry date and prompts you before you fall off an approved list.",
                badge: null,
              },
            ].map(({ icon: Icon, title, desc, badge }) => (
              <div key={title} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-blue-600" />
                  </div>
                  {badge && (
                    <span className="bg-blue-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">{badge}</span>
                  )}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof strip */}
      <section className="py-12 px-6 bg-white border-y border-slate-100">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-sm text-slate-400 mb-6 uppercase tracking-widest font-medium">Trusted by UK contractors across every trade</p>
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-slate-900">500+</p>
              <p className="text-sm text-slate-500 mt-1">contractors using SiteReady</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900">12,000+</p>
              <p className="text-sm text-slate-500 mt-1">RAMS documents generated</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900">98%</p>
              <p className="text-sm text-slate-500 mt-1">first-time pre-qual pass rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-blue-600">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">How many contracts have you already lost?</h2>
          <p className="text-blue-200 mb-3 text-lg">If your CHAS is lapsing, your RAMS won&apos;t hold up, or your documents aren&apos;t being reviewed by a qualified professional — buyers are already passing you over.</p>
          <p className="text-blue-300 mb-8">Fix it today. It takes less than 10 minutes to get started.</p>
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors text-lg"
          >
            Get Compliant Today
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
            <span className="text-white font-semibold text-sm">SiteReady</span>
          </div>
          <p className="text-sm">2025 SiteReady. Built for UK construction teams.</p>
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
