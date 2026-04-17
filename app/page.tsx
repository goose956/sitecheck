import Link from "next/link";
import { ShieldCheck, FileText, Users, CheckCircle, ArrowRight, Star, Zap, Clock } from "lucide-react";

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
            <a href="#features" className="text-sm text-slate-600 hover:text-slate-900">Features</a>
            <a href="#pricing" className="text-sm text-slate-600 hover:text-slate-900">Pricing</a>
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
            <Zap className="w-3.5 h-3.5" />
            Now with AI-powered RAMS generation
          </div>
          <h1 className="text-5xl font-bold text-slate-900 tracking-tight mb-6 leading-tight">
            Construction compliance,<br />
            <span className="text-blue-600">done in minutes</span>
          </h1>
          <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Generate RAMS documents, track accreditations, and get expert sign-off — all in one platform built for UK construction teams.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/onboarding" className="bg-blue-600 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2">
              Request Early Access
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
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Sound familiar?</h2>
            <p className="text-slate-500">Compliance should not be this painful.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Clock,
                title: "Hours lost to paperwork",
                desc: "Writing RAMS from scratch for every job wastes days that should be spent on site.",
              },
              {
                icon: FileText,
                title: "Outdated documents",
                desc: "Accreditation renewals slip through the cracks, putting your contracts at risk.",
              },
              {
                icon: Users,
                title: "Slow expert sign-off",
                desc: "Chasing qualified reviewers by email creates delays and compliance gaps.",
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
        </div>
      </section>

      {/* Solution / Features */}
      <section id="features" className="py-20 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Everything you need, in one place</h2>
            <p className="text-slate-500">SiteReady automates the admin so you can focus on the work.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: "AI RAMS Generator",
                desc: "Generate a complete, site-specific RAMS document in under 5 minutes. Just select your trade, hazards, and controls.",
                badge: "New",
              },
              {
                icon: Star,
                title: "Expert Review Network",
                desc: "Submit documents to certified reviewers. Get sign-off within 24 hours, with full audit trail.",
                badge: null,
              },
              {
                icon: CheckCircle,
                title: "Compliance Dashboard",
                desc: "Track CHAS, Constructionline, insurance, and RAMS expiry in real time. Never miss a renewal.",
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

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Simple pricing</h2>
            <p className="text-slate-500">Start free, scale as you grow.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Starter",
                price: "£29",
                desc: "For sole traders and small teams.",
                features: ["5 RAMS documents/month", "Compliance dashboard", "Email reminders", "PDF export"],
                highlight: false,
              },
              {
                name: "Professional",
                price: "£79",
                desc: "For growing construction businesses.",
                features: ["Unlimited RAMS documents", "Expert review (2/month)", "Priority support", "Team access (5 users)", "Custom branding"],
                highlight: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                desc: "For large contractors and groups.",
                features: ["Everything in Pro", "Unlimited expert reviews", "API access", "Dedicated account manager", "SSO & audit logs"],
                highlight: false,
              },
            ].map(({ name, price, desc, features, highlight }) => (
              <div
                key={name}
                className={`rounded-xl p-6 border ${highlight ? "bg-blue-600 border-blue-600 shadow-lg shadow-blue-200" : "bg-white border-slate-200"}`}
              >
                <h3 className={`font-semibold text-lg mb-1 ${highlight ? "text-white" : "text-slate-900"}`}>{name}</h3>
                <p className={`text-sm mb-4 ${highlight ? "text-blue-200" : "text-slate-500"}`}>{desc}</p>
                <p className={`text-4xl font-bold mb-6 ${highlight ? "text-white" : "text-slate-900"}`}>
                  {price}
                  {price !== "Custom" && <span className={`text-base font-normal ${highlight ? "text-blue-200" : "text-slate-400"}`}>/mo</span>}
                </p>
                <ul className="space-y-2.5 mb-6">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle className={`w-4 h-4 flex-shrink-0 ${highlight ? "text-blue-200" : "text-green-500"}`} />
                      <span className={highlight ? "text-blue-100" : "text-slate-600"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/onboarding"
                  className={`block text-center py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    highlight ? "bg-white text-blue-600 hover:bg-blue-50" : "bg-slate-900 text-white hover:bg-slate-700"
                  }`}
                >
                  Get started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-blue-600">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to get compliant?</h2>
          <p className="text-blue-200 mb-8 text-lg">Join 500+ construction teams already using SiteReady.</p>
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors text-lg"
          >
            Request Early Access
            <ArrowRight className="w-5 h-5" />
          </Link>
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
