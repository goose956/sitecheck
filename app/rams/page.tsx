"use client";
import Nav from "@/components/Nav";
import { useState } from "react";
import { FileText, Loader2, Download, Send } from "lucide-react";

const hazardOptions = [
  "Working at height",
  "Manual handling",
  "Electrical hazards",
  "Falling objects",
  "Dust and particles",
  "Noise exposure",
  "Chemical substances",
  "Moving plant and machinery",
  "Confined spaces",
  "Hot work / welding",
];

const jobTypes = ["Roofing", "Electrical", "Scaffolding", "Groundworks", "Plumbing", "Painting & Decorating", "Demolition", "Concrete Works", "Cladding", "Drainage"];

const mockDocument = `RISK ASSESSMENT & METHOD STATEMENT

Document Reference: RAMS-2025-0047
Project: Manchester City Centre Refurbishment
Prepared by: J. Davies Roofing Ltd
Date: 17 April 2025
Version: 1.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. SCOPE OF WORKS

This RAMS covers the installation of flat roofing membranes and associated works at Manchester City Centre, including all preparatory and finishing activities. Works will be carried out in accordance with British Standards BS 6229:2003 and all relevant CDM 2015 regulations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. RISK ASSESSMENT

HAZARD: Working at Height
Risk Level: HIGH
Likelihood: 3 | Severity: 4 | Risk Rating: 12

Control Measures:
• Edge protection (scaffold handrail) installed before works commence
• All operatives to wear harness and be clipped to anchor point
• No lone working permitted at height
• Daily pre-use inspection of all fall arrest equipment
• Exclusion zone below all areas of work at height

Residual Risk: MEDIUM (6)

─────────────────────────────────────────

HAZARD: Manual Handling
Risk Level: MEDIUM
Likelihood: 3 | Severity: 2 | Risk Rating: 6

Control Measures:
• Mechanical handling equipment used for loads over 25kg
• Team lifts for heavy or awkward loads
• Manual handling training records to be held on site
• Materials stored at working height where possible

Residual Risk: LOW (3)

─────────────────────────────────────────

HAZARD: Falling Objects
Risk Level: HIGH
Likelihood: 3 | Severity: 4 | Risk Rating: 12

Control Measures:
• Full exclusion zone established below working area
• Toeboards and debris netting installed at all levels
• All tools and materials secured or tethered
• Public access routes signed and barrier-protected
• Hard hat zone enforced for all persons below

Residual Risk: MEDIUM (6)

─────────────────────────────────────────

HAZARD: Dust and Particles
Risk Level: MEDIUM
Likelihood: 4 | Severity: 2 | Risk Rating: 8

Control Measures:
• FFP2 dust masks worn during cutting and grinding
• On-tool extraction used on all power tools
• Work area dampened down before sweeping
• Regular COSHH assessment reviews

Residual Risk: LOW (3)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. METHOD STATEMENT

3.1 Pre-Commencement
- Site induction for all operatives
- Review and sign this RAMS document
- Inspect all plant, equipment, and PPE
- Confirm emergency procedures and first aid location

3.2 Sequence of Works
Step 1: Erect and inspect scaffold / edge protection
Step 2: Remove existing roof covering and dispose off-site
Step 3: Inspect and prepare roof deck — repair any defects
Step 4: Install vapour control layer, fully bonded
Step 5: Install insulation boards to falls — adhere and mechanically fix
Step 6: Install single-ply membrane, fully adhered
Step 7: Dress all upstands, flashings, and outlets
Step 8: Final inspection and QA sign-off
Step 9: Clear and clean site

3.3 PPE Requirements
• Safety helmet (EN 397)
• High-visibility vest (EN ISO 20471)
• Safety footwear (EN ISO 20345 S1P)
• Fall arrest harness (EN 361)
• Safety glasses (EN 166)
• Dust mask FFP2 (when required)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. EMERGENCY PROCEDURES

First Aider: James Davies | 07700 900123
Nearest A&E: Manchester Royal Infirmary
Assembly Point: Car park entrance, north side
Site Manager: Tom Hughes | 07700 900456

In the event of an emergency: STOP WORK — CALL 999 — Notify site manager immediately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. SIGNATURES

Prepared by: ___________________________  Date: __________

Reviewed by: ___________________________  Date: __________

Site Manager: ___________________________  Date: __________

All operatives must sign the site induction register confirming they have read and understood this RAMS.`;

export default function RamsPage() {
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [jobType, setJobType] = useState("");
  const [selectedHazards, setSelectedHazards] = useState<string[]>([]);

  function toggleHazard(h: string) {
    setSelectedHazards((prev) => prev.includes(h) ? prev.filter((x) => x !== h) : [...prev, h]);
  }

  function handleGenerate() {
    if (!projectName || !jobType || selectedHazards.length === 0) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setGenerated(true);
    }, 2000);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">RAMS Generator</h1>
          <p className="text-slate-500 text-sm mt-1">Fill in the project details to generate a compliant RAMS document.</p>
        </div>

        <div className="grid grid-cols-5 gap-6 h-[calc(100vh-220px)]">
          {/* Form */}
          <div className="col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
            <div className="p-5 border-b border-slate-100">
              <h2 className="font-semibold text-slate-900">Project Details</h2>
            </div>
            <div className="p-5 flex-1 overflow-y-auto space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Project Name</label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g. Manchester City Centre Refurbishment"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Job Type</label>
                <select
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="">Select job type...</option>
                  {jobTypes.map((j) => <option key={j}>{j}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Hazards Present</label>
                <div className="space-y-2">
                  {hazardOptions.map((h) => (
                    <label key={h} className="flex items-center gap-2.5 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedHazards.includes(h)}
                        onChange={() => toggleHazard(h)}
                        className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-slate-700 group-hover:text-slate-900">{h}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Additional Notes</label>
                <textarea
                  rows={3}
                  placeholder="Any site-specific requirements or constraints..."
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>
            </div>

            <div className="p-5 border-t border-slate-100">
              <button
                onClick={handleGenerate}
                disabled={loading || !projectName || !jobType || selectedHazards.length === 0}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating RAMS...
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4" />
                    Generate RAMS
                  </>
                )}
              </button>
              {!projectName || !jobType || selectedHazards.length === 0 ? (
                <p className="text-xs text-slate-400 text-center mt-2">Complete all fields to generate</p>
              ) : null}
            </div>
          </div>

          {/* Preview */}
          <div className="col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h2 className="font-semibold text-slate-900">Document Preview</h2>
              {generated && (
                <div className="flex gap-2">
                  <button className="flex items-center gap-1.5 text-sm text-slate-600 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors">
                    <Download className="w-4 h-4" />
                    Export PDF
                  </button>
                  <button className="flex items-center gap-1.5 text-sm text-white bg-blue-600 px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors">
                    <Send className="w-4 h-4" />
                    Submit for Review
                  </button>
                </div>
              )}
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-slate-400">
                  <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
                  <p className="text-sm font-medium">Generating your RAMS document...</p>
                  <p className="text-xs">Applying hazard controls and method statement</p>
                </div>
              ) : generated ? (
                <pre className="text-xs text-slate-700 font-mono leading-relaxed whitespace-pre-wrap">{mockDocument}</pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-full gap-3 text-slate-400">
                  <FileText className="w-12 h-12 text-slate-200" />
                  <p className="text-sm font-medium text-slate-500">Your document will appear here</p>
                  <p className="text-xs text-center max-w-xs">Fill in the project details on the left and click Generate RAMS to create your document.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
