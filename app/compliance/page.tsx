import Nav from "@/components/Nav";
import { CheckCircle, AlertTriangle, XCircle, ExternalLink, Plus, RefreshCw } from "lucide-react";

const items = [
  {
    category: "Accreditations",
    rows: [
      { name: "CHAS", desc: "Contractors Health and Safety Assessment Scheme", status: "amber", statusLabel: "Expiring Soon", expiry: "01 May 2025", owner: "James Davies", action: "Renew" },
      { name: "Constructionline Gold", desc: "Constructionline Supply Chain Management", status: "green", statusLabel: "Active", expiry: "12 Nov 2025", owner: "James Davies", action: "View" },
      { name: "SafeContractor", desc: "Alcumus SafeContractor Accreditation", status: "green", statusLabel: "Active", expiry: "30 Sep 2025", owner: "James Davies", action: "View" },
    ],
  },
  {
    category: "Insurance",
    rows: [
      { name: "Public Liability", desc: "£5m cover — Aviva Commercial Insurance", status: "red", statusLabel: "Document Missing", expiry: "—", owner: "James Davies", action: "Upload" },
      { name: "Employers Liability", desc: "£10m cover — Aviva Commercial Insurance", status: "green", statusLabel: "Active", expiry: "31 Dec 2025", owner: "James Davies", action: "View" },
      { name: "Professional Indemnity", desc: "£1m cover — Markel Insurance", status: "green", statusLabel: "Active", expiry: "15 Mar 2026", owner: "James Davies", action: "View" },
    ],
  },
  {
    category: "RAMS Documents",
    rows: [
      { name: "Roofing Works — Canary Wharf", desc: "RAMS-2025-0047 · In expert review", status: "amber", statusLabel: "In Review", expiry: "—", owner: "J. Davies Roofing", action: "View" },
      { name: "Electrical Installation — Birmingham", desc: "RAMS-2025-0046 · Approved 14 Apr 2025", status: "green", statusLabel: "Approved", expiry: "14 Apr 2026", owner: "J. Davies Roofing", action: "View" },
      { name: "Scaffolding — Manchester NEC", desc: "RAMS-2025-0045 · Approved 02 Apr 2025", status: "green", statusLabel: "Approved", expiry: "02 Apr 2026", owner: "J. Davies Roofing", action: "View" },
    ],
  },
  {
    category: "Training & Certifications",
    rows: [
      { name: "CSCS Cards", desc: "5 of 6 operatives — 1 renewal required", status: "amber", statusLabel: "Incomplete", expiry: "Varies", owner: "Tom Hughes", action: "Manage" },
      { name: "First Aid at Work", desc: "Qualified first aider on site", status: "green", statusLabel: "Current", expiry: "22 Jul 2026", owner: "James Davies", action: "View" },
      { name: "Working at Height Training", desc: "All operatives certified", status: "green", statusLabel: "Current", expiry: "Ongoing", owner: "Tom Hughes", action: "View" },
    ],
  },
];

const statusConfig = {
  green: { icon: CheckCircle, color: "text-green-500", bg: "bg-green-50", label: "text-green-700", badge: "bg-green-100 text-green-700" },
  amber: { icon: AlertTriangle, color: "text-amber-500", bg: "bg-amber-50", label: "text-amber-700", badge: "bg-amber-100 text-amber-700" },
  red: { icon: XCircle, color: "text-red-500", bg: "bg-red-50", label: "text-red-700", badge: "bg-red-100 text-red-700" },
};

export default function CompliancePage() {
  const allRows = items.flatMap((g) => g.rows);
  const green = allRows.filter((r) => r.status === "green").length;
  const amber = allRows.filter((r) => r.status === "amber").length;
  const red = allRows.filter((r) => r.status === "red").length;

  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Compliance Tracker</h1>
            <p className="text-slate-500 text-sm mt-1">Track all accreditations, insurance, RAMS, and certifications.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 text-sm text-slate-600 border border-slate-200 bg-white px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors">
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            <button className="flex items-center gap-2 text-sm text-white bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="w-4 h-4" />
              Add Item
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 mb-1">Overall Score</p>
            <p className="text-3xl font-bold text-slate-900">87%</p>
            <div className="mt-2 w-full bg-slate-100 rounded-full h-1.5">
              <div className="bg-green-500 h-1.5 rounded-full" style={{ width: "87%" }} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-5 border border-green-100 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <p className="text-sm text-green-700 font-medium">Compliant</p>
            </div>
            <p className="text-3xl font-bold text-green-700">{green}</p>
            <p className="text-xs text-green-600 mt-1">items in order</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-5 border border-amber-100 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <p className="text-sm text-amber-700 font-medium">Attention</p>
            </div>
            <p className="text-3xl font-bold text-amber-700">{amber}</p>
            <p className="text-xs text-amber-600 mt-1">items need attention</p>
          </div>
          <div className="bg-red-50 rounded-xl p-5 border border-red-100 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <XCircle className="w-4 h-4 text-red-500" />
              <p className="text-sm text-red-700 font-medium">Critical</p>
            </div>
            <p className="text-3xl font-bold text-red-700">{red}</p>
            <p className="text-xs text-red-600 mt-1">require immediate action</p>
          </div>
        </div>

        {/* Tables */}
        <div className="space-y-6">
          {items.map(({ category, rows }) => (
            <div key={category} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 bg-slate-50">
                <h2 className="font-semibold text-slate-900">{category}</h2>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
                    <th className="px-5 py-3 font-medium">Item</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium">Expiry</th>
                    <th className="px-5 py-3 font-medium">Owner</th>
                    <th className="px-5 py-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {rows.map(({ name, desc, status, statusLabel, expiry, owner, action }) => {
                    const cfg = statusConfig[status as keyof typeof statusConfig];
                    const Icon = cfg.icon;
                    return (
                      <tr key={name} className={`hover:bg-slate-50 transition-colors ${status === "red" ? "bg-red-50/30" : ""}`}>
                        <td className="px-5 py-4">
                          <p className="font-medium text-slate-900">{name}</p>
                          <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
                        </td>
                        <td className="px-5 py-4">
                          <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.badge}`}>
                            <Icon className="w-3 h-3" />
                            {statusLabel}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-slate-600">{expiry}</td>
                        <td className="px-5 py-4 text-slate-600">{owner}</td>
                        <td className="px-5 py-4">
                          <button className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800">
                            {action} <ExternalLink className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
