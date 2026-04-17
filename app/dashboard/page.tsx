import Nav from "@/components/Nav";
import { AlertTriangle, CheckCircle, Clock, ArrowRight, FileText, Plus, RefreshCw, Send, TrendingUp } from "lucide-react";
import Link from "next/link";

const alerts = [
  { id: 1, type: "warning", msg: "CHAS accreditation expires in 14 days", action: "Renew now" },
  { id: 2, type: "error", msg: "Public liability insurance — document missing", action: "Upload" },
  { id: 3, type: "info", msg: "RAMS review pending — Roofing Works, Canary Wharf", action: "View" },
  { id: 4, type: "success", msg: "Constructionline Gold renewed successfully", action: null },
];

const activity = [
  { time: "Today, 09:41", text: "RAMS generated — Scaffolding, Birmingham NEC", badge: "RAMS" },
  { time: "Today, 08:15", text: "Expert review approved — Electrical Installation", badge: "Approved" },
  { time: "Yesterday", text: "Insurance document uploaded — Employers Liability", badge: "Document" },
  { time: "Yesterday", text: "Onboarding completed — J. Davies Roofing Ltd", badge: "Onboarding" },
  { time: "Mon 14 Apr", text: "Compliance score updated to 87%", badge: "Score" },
];

const scoreItems = [
  { label: "CHAS", score: 100, color: "bg-green-500" },
  { label: "Insurance", score: 60, color: "bg-amber-500" },
  { label: "Constructionline", score: 100, color: "bg-green-500" },
  { label: "RAMS", score: 75, color: "bg-blue-500" },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
            <p className="text-slate-500 text-sm mt-1">Welcome back, James. Here is your compliance overview.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/rams" className="flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="w-4 h-4" />
              New RAMS
            </Link>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-slate-500 font-medium">Compliance Score</span>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <p className="text-4xl font-bold text-slate-900">87%</p>
            <div className="mt-3 w-full bg-slate-100 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full transition-all" style={{ width: "87%" }} />
            </div>
            <p className="text-xs text-green-600 mt-2 font-medium">↑ 4% from last month</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-slate-500 font-medium">Active RAMS</span>
              <FileText className="w-4 h-4 text-blue-500" />
            </div>
            <p className="text-4xl font-bold text-slate-900">12</p>
            <p className="text-xs text-slate-400 mt-2">3 generated this month</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-slate-500 font-medium">Pending Reviews</span>
              <Clock className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-4xl font-bold text-slate-900">2</p>
            <p className="text-xs text-slate-400 mt-2">Avg. 24hr turnaround</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-slate-500 font-medium">Open Alerts</span>
              <AlertTriangle className="w-4 h-4 text-red-500" />
            </div>
            <p className="text-4xl font-bold text-slate-900">3</p>
            <p className="text-xs text-red-500 mt-2">Action required</p>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-3 gap-6">
          {/* Alerts */}
          <div className="col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h2 className="font-semibold text-slate-900">Alerts</h2>
              <span className="bg-red-100 text-red-600 text-xs font-semibold px-2 py-0.5 rounded-full">3 open</span>
            </div>
            <div className="divide-y divide-slate-50">
              {alerts.map(({ id, type, msg, action }) => {
                const icon = type === "error" ? <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0" />
                  : type === "warning" ? <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  : type === "success" ? <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  : <Clock className="w-4 h-4 text-blue-500 flex-shrink-0" />;
                const bg = type === "error" ? "bg-red-50" : type === "warning" ? "bg-amber-50" : type === "success" ? "bg-green-50" : "bg-blue-50";
                return (
                  <div key={id} className={`flex items-center justify-between px-5 py-4 ${bg}`}>
                    <div className="flex items-center gap-3">
                      {icon}
                      <span className="text-sm text-slate-700">{msg}</span>
                    </div>
                    {action && (
                      <button className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 ml-4">
                        {action} <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Score breakdown */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="p-5 border-b border-slate-100">
              <h2 className="font-semibold text-slate-900">Score Breakdown</h2>
            </div>
            <div className="p-5 space-y-4">
              {scoreItems.map(({ label, score, color }) => (
                <div key={label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-slate-600">{label}</span>
                    <span className="text-sm font-semibold text-slate-900">{score}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className={`${color} h-2 rounded-full`} style={{ width: `${score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent activity */}
          <div className="col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h2 className="font-semibold text-slate-900">Recent Activity</h2>
            </div>
            <div className="divide-y divide-slate-50">
              {activity.map(({ time, text, badge }, i) => (
                <div key={i} className="flex items-center justify-between px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                    <span className="text-sm text-slate-700">{text}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded-full">{badge}</span>
                    <span className="text-xs text-slate-400 whitespace-nowrap">{time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="p-5 border-b border-slate-100">
              <h2 className="font-semibold text-slate-900">Quick Actions</h2>
            </div>
            <div className="p-5 space-y-3">
              {[
                { href: "/rams", icon: Plus, label: "Generate New RAMS", color: "bg-blue-600 hover:bg-blue-700 text-white" },
                { href: "/review", icon: Send, label: "Submit for Review", color: "bg-slate-900 hover:bg-slate-700 text-white" },
                { href: "/compliance", icon: RefreshCw, label: "Update Compliance", color: "bg-slate-100 hover:bg-slate-200 text-slate-700" },
                { href: "/document", icon: FileText, label: "View Documents", color: "bg-slate-100 hover:bg-slate-200 text-slate-700" },
              ].map(({ href, icon: Icon, label, color }) => (
                <Link key={href} href={href} className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors ${color}`}>
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
