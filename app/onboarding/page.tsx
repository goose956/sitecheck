"use client";
import Nav from "@/components/Nav";
import { useState } from "react";
import { CheckCircle, ChevronRight, Upload } from "lucide-react";

const trades = ["Roofing", "Electrical", "Scaffolding", "Plumbing", "Groundworks", "Painting & Decorating", "Demolition", "Carpentry", "HVAC", "Cladding", "Drainage", "Steel Erection"];
const accreditations = ["CHAS", "Constructionline", "SafeContractor", "SSIP", "ISO 9001", "ISO 14001", "FORS", "Achilles UVDB"];
const steps = ["Trade", "Team Size", "Accreditations", "Documents"];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [trade, setTrade] = useState("");
  const [employees, setEmployees] = useState("");
  const [selectedAccred, setSelectedAccred] = useState<string[]>([]);
  const [uploaded, setUploaded] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  function toggleAccred(a: string) {
    setSelectedAccred((prev) => prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]);
  }

  function fakeUpload(file: string) {
    setUploaded((prev) => prev.includes(file) ? prev : [...prev, file]);
  }

  if (done) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Nav />
        <div className="max-w-lg mx-auto px-6 py-24 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-3">Setup complete!</h1>
          <p className="text-slate-500 mb-8">Your account is ready. Head to the dashboard to generate your first RAMS document.</p>
          <a href="/dashboard" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-blue-700 transition-colors">
            Go to Dashboard <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />
      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold text-slate-900">Set up your account</h1>
          <p className="text-slate-500 mt-2 text-sm">Takes about 2 minutes. You can update everything later.</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  i < step ? "bg-blue-600 text-white"
                  : i === step ? "bg-blue-600 text-white ring-4 ring-blue-100"
                  : "bg-white border-2 border-slate-200 text-slate-400"
                }`}>
                  {i < step ? <CheckCircle className="w-4 h-4" /> : i + 1}
                </div>
                <span className={`text-xs mt-1.5 font-medium ${i <= step ? "text-slate-900" : "text-slate-400"}`}>{s}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 mb-5 ${i < step ? "bg-blue-600" : "bg-slate-200"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step panels */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          {step === 0 && (
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-1">What is your primary trade?</h2>
              <p className="text-sm text-slate-500 mb-6">This helps us pre-configure RAMS templates for your work type.</p>
              <div className="grid grid-cols-3 gap-2.5">
                {trades.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTrade(t)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium border transition-colors text-left ${
                      trade === t ? "bg-blue-50 border-blue-500 text-blue-700" : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-1">How many employees do you have?</h2>
              <p className="text-sm text-slate-500 mb-6">This helps us recommend the right plan and set up your team correctly.</p>
              <div className="space-y-3">
                {["Just me (sole trader)", "2–5 employees", "6–15 employees", "16–50 employees", "51–200 employees", "200+ employees"].map((opt) => (
                  <label key={opt} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${employees === opt ? "bg-blue-50 border-blue-500" : "bg-white border-slate-200 hover:border-slate-300"}`}>
                    <input
                      type="radio"
                      name="employees"
                      value={opt}
                      checked={employees === opt}
                      onChange={() => setEmployees(opt)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className={`text-sm font-medium ${employees === opt ? "text-blue-700" : "text-slate-700"}`}>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-1">Which accreditations do you hold?</h2>
              <p className="text-sm text-slate-500 mb-6">Select all that apply. We will remind you before they expire.</p>
              <div className="grid grid-cols-2 gap-3">
                {accreditations.map((a) => (
                  <label key={a} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${selectedAccred.includes(a) ? "bg-blue-50 border-blue-500" : "bg-white border-slate-200 hover:border-slate-300"}`}>
                    <input
                      type="checkbox"
                      checked={selectedAccred.includes(a)}
                      onChange={() => toggleAccred(a)}
                      className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span className={`text-sm font-medium ${selectedAccred.includes(a) ? "text-blue-700" : "text-slate-700"}`}>{a}</span>
                  </label>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-4">None yet? No problem — you can add them later from the Compliance Tracker.</p>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-1">Upload your documents</h2>
              <p className="text-sm text-slate-500 mb-6">Upload your insurance certificates and accreditation certificates. PDF, JPG, or PNG accepted.</p>
              <div className="space-y-4">
                {["Public Liability Insurance", "Employers Liability Insurance", "CHAS Certificate", "Constructionline Certificate"].map((doc) => {
                  const isUploaded = uploaded.includes(doc);
                  return (
                    <div key={doc} className={`flex items-center justify-between p-4 rounded-xl border ${isUploaded ? "bg-green-50 border-green-200" : "bg-slate-50 border-slate-200"}`}>
                      <div className="flex items-center gap-3">
                        {isUploaded ? (
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        ) : (
                          <Upload className="w-5 h-5 text-slate-400 flex-shrink-0" />
                        )}
                        <div>
                          <p className="text-sm font-medium text-slate-900">{doc}</p>
                          {isUploaded && <p className="text-xs text-green-600 mt-0.5">Uploaded successfully</p>}
                        </div>
                      </div>
                      <button
                        onClick={() => fakeUpload(doc)}
                        className={`text-sm font-medium px-4 py-2 rounded-lg transition-colors ${isUploaded ? "text-green-600 bg-green-100 cursor-default" : "text-blue-600 bg-blue-50 hover:bg-blue-100"}`}
                        disabled={isUploaded}
                      >
                        {isUploaded ? "Done" : "Upload"}
                      </button>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-slate-400 mt-4">You can skip this step and upload later from the Compliance Tracker.</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="text-sm text-slate-500 px-4 py-2 rounded-lg hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            Back
          </button>
          <div className="flex items-center gap-1.5">
            {steps.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${i === step ? "bg-blue-600" : i < step ? "bg-blue-300" : "bg-slate-200"}`} />
            ))}
          </div>
          {step < steps.length - 1 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              disabled={step === 0 && !trade}
              className="flex items-center gap-2 bg-blue-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => setDone(true)}
              className="flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-green-700 transition-colors"
            >
              Finish Setup <CheckCircle className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
