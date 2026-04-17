import Nav from "@/components/Nav";
import { Download, Printer, ShieldCheck } from "lucide-react";

export default function DocumentPage() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Nav />
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Document Output</h1>
            <p className="text-slate-500 text-sm mt-1">RAMS-2025-0047 — Approved 18 April 2025</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 text-sm text-slate-600 border border-slate-300 bg-white px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors">
              <Printer className="w-4 h-4" />
              Print
            </button>
            <button className="flex items-center gap-2 text-sm text-white bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="w-4 h-4" />
              Download PDF
            </button>
          </div>
        </div>

        {/* PDF-style document */}
        <div className="bg-white shadow-xl rounded-lg overflow-hidden">
          {/* Header bar */}
          <div className="bg-blue-700 text-white px-10 py-6 flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-6 h-6" />
                <span className="text-lg font-bold tracking-wide">SiteReady</span>
              </div>
              <h1 className="text-2xl font-bold mb-1">Risk Assessment & Method Statement</h1>
              <p className="text-blue-200 text-sm">Document Reference: RAMS-2025-0047</p>
            </div>
            <div className="text-right text-sm text-blue-200">
              <p>Version: 1.0</p>
              <p>Date: 17 April 2025</p>
              <p>Status: <span className="text-green-300 font-semibold">Approved</span></p>
            </div>
          </div>

          <div className="px-10 py-8 space-y-8">
            {/* Project info table */}
            <section>
              <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
                <tbody>
                  {[
                    ["Project Name", "Manchester City Centre Refurbishment"],
                    ["Location", "Canary Wharf, London, E14 5AB"],
                    ["Principal Contractor", "Apex Construction Ltd"],
                    ["Subcontractor", "J. Davies Roofing Ltd"],
                    ["Site Manager", "Tom Hughes"],
                    ["H&S Contact", "James Davies — 07700 900123"],
                    ["Works Duration", "8 April 2025 — 30 May 2025"],
                    ["CDM Ref", "CDM-2025-MCR-014"],
                  ].map(([label, value], i) => (
                    <tr key={label} className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                      <td className="px-4 py-2.5 font-medium text-slate-700 w-48 border-r border-slate-200">{label}</td>
                      <td className="px-4 py-2.5 text-slate-900">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            {/* Scope */}
            <section>
              <h2 className="text-lg font-bold text-slate-900 border-b-2 border-blue-600 pb-2 mb-4">1. Scope of Works</h2>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                This RAMS covers the installation of flat roofing membranes and associated works at the above location. All works will be carried out in accordance with BS 6229:2003, BS EN 13956, and all relevant CDM 2015 regulations.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                Works include: removal of existing roof covering, inspection and repair of roof deck, installation of vapour control layer, insulation boards, single-ply membrane, and all associated upstands, flashings, and drainage outlets.
              </p>
            </section>

            {/* Risk Assessment */}
            <section>
              <h2 className="text-lg font-bold text-slate-900 border-b-2 border-blue-600 pb-2 mb-4">2. Risk Assessment</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-slate-800 text-white">
                      <th className="px-4 py-3 text-left font-semibold">Hazard</th>
                      <th className="px-4 py-3 text-left font-semibold">Persons at Risk</th>
                      <th className="px-4 py-3 text-center font-semibold">Initial Risk</th>
                      <th className="px-4 py-3 text-left font-semibold">Control Measures</th>
                      <th className="px-4 py-3 text-center font-semibold">Residual Risk</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        hazard: "Working at Height",
                        persons: "Operatives, public",
                        initial: "HIGH",
                        controls: "Edge protection, harnesses, exclusion zones, daily inspections",
                        residual: "MEDIUM",
                        initialColor: "bg-red-100 text-red-700",
                        residualColor: "bg-amber-100 text-amber-700",
                      },
                      {
                        hazard: "Manual Handling",
                        persons: "Operatives",
                        initial: "MEDIUM",
                        controls: "Mechanical handling, team lifts, training records on site",
                        residual: "LOW",
                        initialColor: "bg-amber-100 text-amber-700",
                        residualColor: "bg-green-100 text-green-700",
                      },
                      {
                        hazard: "Falling Objects",
                        persons: "Public, operatives below",
                        initial: "HIGH",
                        controls: "Toeboards, debris netting, exclusion zone, hard hat zone",
                        residual: "MEDIUM",
                        initialColor: "bg-red-100 text-red-700",
                        residualColor: "bg-amber-100 text-amber-700",
                      },
                      {
                        hazard: "Dust / Particles",
                        persons: "Operatives",
                        initial: "MEDIUM",
                        controls: "FFP2 masks, on-tool extraction, area dampened before sweeping",
                        residual: "LOW",
                        initialColor: "bg-amber-100 text-amber-700",
                        residualColor: "bg-green-100 text-green-700",
                      },
                    ].map(({ hazard, persons, initial, controls, residual, initialColor, residualColor }, i) => (
                      <tr key={hazard} className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                        <td className="px-4 py-3 font-medium text-slate-900">{hazard}</td>
                        <td className="px-4 py-3 text-slate-600">{persons}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${initialColor}`}>{initial}</span>
                        </td>
                        <td className="px-4 py-3 text-slate-600 text-xs leading-relaxed">{controls}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${residualColor}`}>{residual}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Control Measures */}
            <section>
              <h2 className="text-lg font-bold text-slate-900 border-b-2 border-blue-600 pb-2 mb-4">3. Control Measures & PPE</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-slate-800 mb-2 text-sm">Mandatory PPE</h3>
                  <ul className="space-y-1.5">
                    {["Safety helmet (EN 397)", "Hi-vis vest (EN ISO 20471)", "Safety footwear (EN ISO 20345 S1P)", "Fall arrest harness (EN 361)", "Safety glasses (EN 166)", "Dust mask FFP2 (when required)"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 mb-2 text-sm">Emergency Arrangements</h3>
                  <div className="bg-red-50 border border-red-100 rounded-lg p-3 space-y-1.5 text-sm">
                    <p><span className="font-medium text-slate-700">First Aider:</span> <span className="text-slate-600">James Davies — 07700 900123</span></p>
                    <p><span className="font-medium text-slate-700">Nearest A&E:</span> <span className="text-slate-600">Manchester Royal Infirmary</span></p>
                    <p><span className="font-medium text-slate-700">Assembly Point:</span> <span className="text-slate-600">Car park, north entrance</span></p>
                    <p className="text-red-700 font-medium text-xs mt-2">Emergency: STOP WORK → CALL 999 → Notify site manager</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Signature block */}
            <section className="border-t-2 border-slate-200 pt-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">4. Authorisation & Signatures</h2>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { role: "Prepared by", name: "James Davies", cert: "Director, J. Davies Roofing Ltd", signed: true },
                  { role: "Reviewed by", name: "David Marsh", cert: "NEBOSH NGC, IOSH Member", signed: true },
                  { role: "Site Manager", name: "Tom Hughes", cert: "SMSTS Certified", signed: false },
                ].map(({ role, name, cert, signed }) => (
                  <div key={role} className="border border-slate-200 rounded-lg p-4">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">{role}</p>
                    <p className="font-semibold text-slate-900 text-sm">{name}</p>
                    <p className="text-xs text-slate-500 mb-3">{cert}</p>
                    <div className="border-b-2 border-slate-300 h-10 mb-2 flex items-end">
                      {signed && <span className="text-blue-600 text-sm italic font-medium mb-1">J. Davies</span>}
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-slate-400">Signature</p>
                      {signed ? (
                        <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" /> Signed 18 Apr
                        </span>
                      ) : (
                        <span className="text-xs text-amber-600 font-medium">Pending</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-4 text-center">All operatives must sign the site induction register before commencing work.</p>
            </section>
          </div>

          {/* Footer */}
          <div className="bg-slate-50 border-t border-slate-200 px-10 py-4 flex items-center justify-between text-xs text-slate-400">
            <span>RAMS-2025-0047 · v1.0 · Generated by SiteReady</span>
            <span>Approved 18 April 2025 by David Marsh (NEBOSH)</span>
            <span>Page 1 of 1</span>
          </div>
        </div>
      </div>
    </div>
  );
}
