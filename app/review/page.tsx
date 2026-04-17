import Nav from "@/components/Nav";
import { CheckCircle, Clock, FileText, MessageSquare, User, Award, ChevronRight, ThumbsUp, AlertCircle } from "lucide-react";

const steps = ["Draft", "Submitted", "In Review", "Approved"];
const currentStep = 2;

const comments = [
  {
    author: "David Marsh",
    role: "NEBOSH Certified Reviewer",
    time: "2 hours ago",
    text: "Section 3.2 looks good overall. Please add more specific control measures for the confined space entry procedure — ensure the gas testing protocol and rescue arrangements are documented.",
    type: "change",
  },
  {
    author: "David Marsh",
    role: "NEBOSH Certified Reviewer",
    time: "3 hours ago",
    text: "Initial review commenced. The risk assessment matrix is well structured. I will work through the method statement sections now.",
    type: "info",
  },
  {
    author: "System",
    role: "",
    time: "5 hours ago",
    text: "Document submitted for expert review. Assigned to David Marsh (NEBOSH Certified).",
    type: "system",
  },
];

export default function ReviewPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Expert Review</h1>
          <p className="text-slate-500 text-sm mt-1">Track the review status of your submitted RAMS documents.</p>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Status + Comments */}
          <div className="col-span-2 space-y-6">
            {/* Status progression */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-semibold text-slate-900">RAMS — Roofing Works, Canary Wharf</h2>
                <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full">In Review</span>
              </div>
              <p className="text-sm text-slate-500 mb-6">Document ref: RAMS-2025-0047 · Submitted 17 Apr 2025</p>

              {/* Step tracker */}
              <div className="flex items-center">
                {steps.map((step, i) => (
                  <div key={step} className="flex items-center flex-1 last:flex-none">
                    <div className="flex flex-col items-center">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold border-2 ${
                        i < currentStep ? "bg-blue-600 border-blue-600 text-white"
                        : i === currentStep ? "bg-amber-500 border-amber-500 text-white"
                        : "bg-white border-slate-200 text-slate-400"
                      }`}>
                        {i < currentStep ? <CheckCircle className="w-5 h-5" /> : i === currentStep ? <Clock className="w-5 h-5" /> : i + 1}
                      </div>
                      <span className={`text-xs mt-2 font-medium ${i <= currentStep ? "text-slate-900" : "text-slate-400"}`}>{step}</span>
                    </div>
                    {i < steps.length - 1 && (
                      <div className={`flex-1 h-0.5 mx-1 mb-5 ${i < currentStep ? "bg-blue-600" : "bg-slate-200"}`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Comments */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between p-5 border-b border-slate-100">
                <h2 className="font-semibold text-slate-900">Review Comments</h2>
                <span className="text-xs text-slate-400">3 comments</span>
              </div>
              <div className="divide-y divide-slate-50 p-5 space-y-5">
                {comments.map(({ author, role, time, text, type }, i) => (
                  <div key={i} className={`flex gap-3 ${i > 0 ? "pt-5" : ""}`}>
                    {type === "system" ? (
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4 text-slate-400" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
                        DM
                      </div>
                    )}
                    <div className="flex-1">
                      {type !== "system" && (
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-semibold text-slate-900">{author}</span>
                          <span className="text-xs text-slate-400">{role}</span>
                        </div>
                      )}
                      <p className={`text-sm leading-relaxed ${type === "system" ? "text-slate-400 italic" : "text-slate-700"}`}>{text}</p>
                      {type === "change" && (
                        <span className="inline-flex items-center gap-1 mt-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                          <AlertCircle className="w-3 h-3" /> Change requested
                        </span>
                      )}
                      <p className="text-xs text-slate-400 mt-1.5">{time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-5 border-t border-slate-100">
                <textarea
                  rows={3}
                  placeholder="Reply to reviewer..."
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                <div className="flex justify-end mt-2">
                  <button className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" /> Send Reply
                  </button>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-green-600 text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-green-700 transition-colors">
                <ThumbsUp className="w-4 h-4" />
                Approve Document
              </button>
              <button className="flex items-center gap-2 bg-white text-slate-700 font-medium px-5 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
                <AlertCircle className="w-4 h-4" />
                Request Changes
              </button>
            </div>
          </div>

          {/* Reviewer info */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <h2 className="font-semibold text-slate-900 mb-4">Assigned Reviewer</h2>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                  DM
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">David Marsh</p>
                  <p className="text-xs text-slate-500">Senior H&S Consultant</p>
                </div>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  <span className="text-xs text-slate-600">NEBOSH NGC Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span className="text-xs text-slate-600">IOSH Member</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span className="text-xs text-slate-600">15+ years experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span className="text-xs text-slate-600">247 docs reviewed</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Avg. turnaround</span>
                  <span className="font-semibold text-slate-900">18 hours</span>
                </div>
                <div className="flex items-center justify-between text-xs mt-1.5">
                  <span className="text-slate-500">Satisfaction</span>
                  <span className="font-semibold text-green-600">98%</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <h2 className="font-semibold text-slate-900 mb-3">Timeline</h2>
              <div className="space-y-3">
                {[
                  { label: "Submitted", time: "17 Apr, 09:00", done: true },
                  { label: "Assigned", time: "17 Apr, 09:05", done: true },
                  { label: "Review started", time: "17 Apr, 11:30", done: true },
                  { label: "Awaiting response", time: "17 Apr, 13:45", done: false },
                  { label: "Final approval", time: "Est. 18 Apr", done: false },
                ].map(({ label, time, done }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${done ? "bg-blue-500" : "bg-slate-200"}`} />
                    <div className="flex items-center justify-between flex-1">
                      <span className={`text-xs ${done ? "text-slate-700" : "text-slate-400"}`}>{label}</span>
                      <span className="text-xs text-slate-400">{time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <p className="text-xs text-blue-700 font-medium mb-1">Estimated Approval</p>
              <p className="text-sm text-blue-900 font-semibold">Tomorrow by 12:00</p>
              <p className="text-xs text-blue-600 mt-1">Based on reviewer availability</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
