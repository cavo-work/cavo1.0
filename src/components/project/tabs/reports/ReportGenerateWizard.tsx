import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check, ChevronLeft, ChevronRight, Send, Download, RefreshCw, BarChart3, LineChart, Key, ShieldAlert, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  clientName: string;
  clientEmail?: string;
  onReportGenerated?: () => void;
}

const steps = [
  { num: 1, label: "Settings" },
  { num: 2, label: "Generate" },
  { num: 3, label: "Review & edit" },
  { num: 4, label: "Send" },
];

const genSteps = [
  { label: "Fetching GSC data for January 2026", icon: BarChart3 },
  { label: "Fetching GA4 data for January 2026", icon: LineChart },
  { label: "Loading keyword positions", icon: Key },
  { label: "AI writing report narrative", icon: ShieldAlert },
];

const defaultNarratives = {
  overview: "January was a strong month for Bloom & Co. Organic clicks grew 12% compared to December, reaching 4,218 — the highest monthly total since tracking began. Impressions rose 8% to 38,400, and average position improved by 2.1 places to 14.3. These gains reflect the meta description improvements completed in early January starting to show results in search.",
  keywords: "The standout movement this month was florist dublin, which climbed 3 positions to rank 4th — putting Bloom & Co on the first page for the highest-volume keyword in the tracked list (2,400 monthly searches). Birthday bouquet delivery rose 5 places to position 22 and is approaching page 2. Sympathy flowers ireland dropped 4 positions to 31 and should be monitored.",
  next: "Three priorities for February: fix the broken internal links flagged in the audit, compress the homepage images to improve Core Web Vitals, and consider creating a dedicated landing page targeting flower delivery dublin to capture more of the 1,600 monthly searches.",
};

export function ReportGenerateWizard({ open, onOpenChange, clientName, clientEmail = "client@example.com", onReportGenerated }: Props) {
  const [currentStep, setCurrentStep] = useState(1);
  const [genProgress, setGenProgress] = useState(-1); // -1 = not started, 0-3 = step index
  const [narratives, setNarratives] = useState(defaultNarratives);
  const [sent, setSent] = useState(false);
  const [dateFrom, setDateFrom] = useState("2026-01-01");
  const [dateTo, setDateTo] = useState("2026-01-31");
  const [reportType, setReportType] = useState("monthly");

  // Reset on open
  useEffect(() => {
    if (open) {
      setCurrentStep(1);
      setGenProgress(-1);
      setNarratives(defaultNarratives);
      setSent(false);
    }
  }, [open]);

  // Generation simulation
  const runGeneration = useCallback(() => {
    setGenProgress(0);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < 4) {
        setGenProgress(step);
      } else {
        clearInterval(interval);
        setGenProgress(4); // done
        setTimeout(() => setCurrentStep(3), 600);
      }
    }, 1200);
  }, []);

  const handleNext = () => {
    if (currentStep === 1) {
      setCurrentStep(2);
      setTimeout(runGeneration, 300);
    } else if (currentStep === 4) {
      // Send
      setSent(true);
      toast.success(`Report sent to ${clientEmail}`);
      onReportGenerated?.();
    }
  };

  const handleBack = () => {
    if (currentStep > 1 && currentStep !== 2) setCurrentStep(currentStep - 1);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[900px] max-h-[90vh] p-0 overflow-hidden flex flex-col gap-0">
        {/* Step progress bar */}
        <div className="bg-white border-b border-[#f4f4f4] px-6 flex items-center gap-0 shrink-0">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div className="flex items-center gap-2 py-3.5 px-3">
                <div className={`w-[22px] h-[22px] rounded-full flex items-center justify-center text-[11px] font-bold ${
                  s.num < currentStep ? "bg-green-500 text-white" :
                  s.num === currentStep ? "bg-coral text-white" :
                  "bg-zinc-200 text-zinc-500"
                }`}>
                  {s.num < currentStep ? <Check className="h-3 w-3" /> : s.num}
                </div>
                <span className={`text-[13px] font-medium ${
                  s.num < currentStep ? "text-zinc-500" :
                  s.num === currentStep ? "text-zinc-900 font-semibold" :
                  "text-zinc-400"
                }`}>{s.label}</span>
              </div>
              {i < steps.length - 1 && <span className="text-zinc-300 text-[13px] px-1">›</span>}
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-zinc-50">
          {/* Step 1: Settings */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-[17px] font-bold text-zinc-500 tracking-tight mb-1">Report settings</h2>
              <p className="text-[13.5px] text-zinc-400 mb-6">Choose the reporting period and what to include. AI will write the narrative automatically.</p>

              <div className="grid grid-cols-2 gap-5 max-w-[640px] mb-7">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-medium text-zinc-500">Date from</label>
                  <Input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="border-zinc-300 text-[13.5px]" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-medium text-zinc-500">Date to</label>
                  <Input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="border-zinc-300 text-[13.5px]" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-medium text-zinc-500">Report type</label>
                  <Select value={reportType} onValueChange={setReportType}>
                    <SelectTrigger className="border-zinc-300 text-[13.5px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly report</SelectItem>
                      <SelectItem value="quarterly">Quarterly report</SelectItem>
                      <SelectItem value="on_demand">On-demand report</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-medium text-zinc-500">Client email</label>
                  <Input type="email" value={clientEmail} readOnly className="border-zinc-300 text-[13.5px]" />
                  <span className="text-[11.5px] text-zinc-400">Report PDF will be sent to this address</span>
                </div>
              </div>

              <div className="bg-white border border-[#f4f4f4] rounded-xl p-5 max-w-[640px]">
                <h3 className="text-[13.5px] font-semibold text-zinc-500 mb-3.5">What will be included</h3>
                {[
                  { icon: BarChart3, color: "text-blue-600 bg-blue-50", label: "Google Search Console data — clicks, impressions, CTR, position", status: "Connected ✓" },
                  { icon: LineChart, color: "text-amber-600 bg-amber-50", label: "Google Analytics 4 — sessions, users, bounce rate, conversions", status: "Connected ✓" },
                  { icon: Key, color: "text-coral bg-coral-bg", label: "Keyword positions — 6 tracked keywords with movement", status: "Ready ✓" },
                  { icon: ShieldAlert, color: "text-amber-600 bg-amber-50", label: "Audit summary — 3 critical issues, 8 warnings from last crawl", status: "Audited 18 Feb ✓" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 py-2 border-b border-[#f4f4f4] last:border-b-0">
                    <div className={`w-7 h-7 rounded flex items-center justify-center shrink-0 ${item.color}`}>
                      <item.icon className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-[13px] text-zinc-500 flex-1">{item.label}</span>
                    <span className="text-[12px] text-green-600 font-medium">{item.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Generating */}
          {currentStep === 2 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-12 h-12 border-3 border-zinc-200 border-t-coral rounded-full animate-spin mb-6" 
                   style={{ borderWidth: 3, borderTopColor: genProgress >= 4 ? '#16A34A' : undefined }} />
              <div className="text-[18px] font-bold text-zinc-500 tracking-tight mb-2">
                {genProgress >= 4 ? "Report ready" : genProgress >= 0 ? genSteps[Math.min(genProgress, 3)].label + "…" : "Preparing…"}
              </div>
              <div className="text-[14px] text-zinc-400 mb-8">
                {genProgress >= 4 ? "All data fetched and narrative written" : "This usually takes 15–30 seconds"}
              </div>
              <div className="flex flex-col gap-2 w-full max-w-[340px]">
                {genSteps.map((gs, i) => {
                  const status = genProgress > i ? "done" : genProgress === i ? "running" : "pending";
                  return (
                    <div key={i} className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-white border border-[#f4f4f4] text-left`}>
                      {status === "done" ? (
                        <Check className="h-4 w-4 text-green-500 shrink-0" />
                      ) : status === "running" ? (
                        <Loader2 className="h-4 w-4 text-coral animate-spin shrink-0" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border-2 border-zinc-200 shrink-0" />
                      )}
                      <span className={`text-[13px] font-medium ${
                        status === "done" ? "text-zinc-400" : status === "running" ? "text-zinc-500" : "text-zinc-300"
                      }`}>{gs.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: Review & Edit */}
          {currentStep === 3 && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-[17px] font-bold text-zinc-500 tracking-tight mb-0.5">Review & edit</h2>
                  <p className="text-[13px] text-zinc-400">AI has written the narrative. Edit any section before sending.</p>
                </div>
                <div className="flex items-center gap-1.5 text-[12px] text-zinc-400">
                  <Check className="h-3.5 w-3.5" /> AI narrative generated
                </div>
              </div>
              <div className="grid grid-cols-[1fr_320px] gap-5 items-start">
                {/* Document preview */}
                <div className="bg-white border border-[#f4f4f4] rounded-xl shadow-sm overflow-hidden">
                  <div className="bg-[#1F3864] px-6 py-5 flex items-center justify-between">
                    <div>
                      <div className="text-[16px] font-bold text-white tracking-tight">cav<span className="text-coral">o</span></div>
                      <div className="text-[12px] text-white/50 mt-0.5">{clientName} · SEO Report · January 2026</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] text-white/40">Prepared by</div>
                      <div className="text-[13px] font-semibold text-white/80">Sarah Mitchell</div>
                    </div>
                  </div>
                  <div className="p-6 space-y-5">
                    {[
                      { label: "Overview", key: "overview" as const },
                      { label: "Keywords", key: "keywords" as const },
                      { label: "Next steps", key: "next" as const },
                    ].map(section => (
                      <div key={section.key} className="pb-5 border-b border-[#f4f4f4] last:border-b-0 last:pb-0">
                        <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider mb-2.5">{section.label}</div>
                        {section.key === "overview" && (
                          <div className="grid grid-cols-4 gap-2.5 mb-3.5">
                            {[
                              { label: "Clicks", val: "4,218", delta: "↑ 12% vs Dec" },
                              { label: "Impressions", val: "38.4k", delta: "↑ 8%" },
                              { label: "Avg. CTR", val: "11.0%", delta: "↑ 0.4pp" },
                              { label: "Avg. position", val: "14.3", delta: "↑ 2.1" },
                            ].map(m => (
                              <div key={m.label} className="bg-zinc-50 border border-[#f4f4f4] rounded-md p-3">
                                <div className="text-[10px] text-zinc-400 font-medium mb-1">{m.label}</div>
                                <div className="text-[18px] font-bold text-zinc-500 tracking-tight leading-none mb-1">{m.val}</div>
                                <div className="text-[11px] text-green-600 font-medium">{m.delta}</div>
                              </div>
                            ))}
                          </div>
                        )}
                        <p className="text-[13px] text-zinc-500 leading-relaxed">{narratives[section.key]}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Edit panel */}
                <div className="bg-white border border-[#f4f4f4] rounded-xl shadow-sm sticky top-0">
                  <div className="px-4 py-3.5 border-b border-[#f4f4f4]">
                    <div className="text-[14px] font-semibold text-zinc-500">Edit narrative</div>
                    <div className="text-[12px] text-zinc-400">Click any section to edit</div>
                  </div>
                  <div className="px-4 py-3.5 space-y-3.5">
                    {[
                      { label: "Overview section", key: "overview" as const },
                      { label: "Keywords section", key: "keywords" as const },
                      { label: "Next steps section", key: "next" as const },
                    ].map(s => (
                      <div key={s.key}>
                        <label className="block text-[12px] font-semibold text-zinc-500 uppercase tracking-wide mb-1.5">{s.label}</label>
                        <Textarea
                          rows={4}
                          value={narratives[s.key]}
                          onChange={e => setNarratives(prev => ({ ...prev, [s.key]: e.target.value }))}
                          className="text-[13px] text-zinc-500 border-zinc-300 resize-y leading-relaxed"
                        />
                      </div>
                    ))}
                    <Button variant="outline" className="w-full text-[12.5px] text-zinc-500 gap-1.5 border-zinc-200 hover:bg-zinc-50"
                      onClick={() => toast.info("AI regenerating narrative…")}>
                      <RefreshCw className="h-3.5 w-3.5" /> Regenerate with AI
                    </Button>
                  </div>
                  <div className="px-4 py-3.5 border-t border-[#f4f4f4] space-y-2">
                    <Button className="w-full bg-coral hover:bg-coral-light text-white text-[13px] font-semibold gap-1.5"
                      onClick={() => setCurrentStep(4)}>
                      Save & continue to send <ChevronRight className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="outline" className="w-full text-[13px] text-zinc-500 gap-1.5 border-zinc-200"
                      onClick={() => toast.success("Report PDF downloaded")}>
                      <Download className="h-3.5 w-3.5" /> Download PDF
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Send */}
          {currentStep === 4 && !sent && (
            <div className="max-w-[560px]">
              <h2 className="text-[17px] font-bold text-zinc-500 tracking-tight mb-1">Send to client</h2>
              <p className="text-[13.5px] text-zinc-400 mb-5">Review the details below, then send. You'll receive a BCC copy.</p>

              <div className="bg-white border border-[#f4f4f4] rounded-xl shadow-sm mb-4 overflow-hidden">
                <div className="px-4 py-3 border-b border-[#f4f4f4] text-[13.5px] font-semibold text-zinc-500">Email details</div>
                {[
                  { label: "To", value: clientEmail, isEmail: true },
                  { label: "BCC", value: "sarah@freelanceseo.co", isEmail: true },
                  { label: "From", value: "reports@cavo.work" },
                  { label: "Subject", value: `SEO Report — ${clientName} — January 2026` },
                  { label: "Attachment", value: `${clientName} — SEO Report January 2026.pdf` },
                ].map(d => (
                  <div key={d.label} className="flex items-center gap-3 px-4 py-3 border-b border-[#f4f4f4] last:border-b-0">
                    <span className="text-[12.5px] text-zinc-400 w-20 shrink-0">{d.label}</span>
                    <span className={`text-[13px] font-medium ${d.isEmail ? "text-blue-600" : "text-zinc-500"}`}>{d.value}</span>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-[#f4f4f4] rounded-xl shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-[#f4f4f4] text-[13.5px] font-semibold text-zinc-500">Also saved to</div>
                <div className="flex items-center gap-3 px-4 py-3 border-b border-[#f4f4f4]">
                  <span className="text-[12.5px] text-zinc-400 w-20 shrink-0">Drive</span>
                  <span className="text-[13px] text-green-600 font-medium">{clientName} — SEO / ✓ PDF uploaded</span>
                </div>
                <div className="flex items-center gap-3 px-4 py-3">
                  <span className="text-[12.5px] text-zinc-400 w-20 shrink-0">Cavo</span>
                  <span className="text-[13px] text-green-600 font-medium">✓ Saved to Reports tab</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Success */}
          {currentStep === 4 && sent && (
            <div className="flex flex-col items-center py-12 text-center">
              <div className="w-14 h-14 bg-green-50 border-2 border-green-200 rounded-full flex items-center justify-center mb-5">
                <Check className="h-6 w-6 text-green-600" />
              </div>
              <h2 className="text-[20px] font-bold text-zinc-500 tracking-tight mb-2">Report sent</h2>
              <p className="text-[14px] text-zinc-400 leading-relaxed max-w-md">
                The January 2026 report for {clientName} has been sent to <strong className="text-zinc-500">{clientEmail}</strong>.<br />
                You have a BCC copy in your inbox. The PDF is saved to their Drive folder and the Reports tab.
              </p>
              <div className="flex gap-2.5 mt-6">
                <Button className="bg-coral hover:bg-coral-light text-white text-[13px] font-semibold" onClick={() => onOpenChange(false)}>
                  View in Reports
                </Button>
                <Button variant="outline" className="text-[13px] text-zinc-500 border-zinc-200" onClick={() => onOpenChange(false)}>
                  Back to project
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom nav */}
        {!(currentStep === 4 && sent) && currentStep !== 3 && (
          <div className="bg-white border-t border-[#f4f4f4] px-6 py-3.5 flex items-center justify-between shrink-0">
            <div>
              {currentStep > 1 && currentStep !== 2 && (
                <Button variant="outline" className="text-[13.5px] text-zinc-500 gap-1.5 border-zinc-200" onClick={handleBack}>
                  <ChevronLeft className="h-3.5 w-3.5" /> Back
                </Button>
              )}
            </div>
            <div className="flex items-center gap-3.5">
              <span className="text-[12.5px] text-zinc-400">Step {currentStep} of 4</span>
              {currentStep !== 2 && (
                <Button className="bg-coral hover:bg-coral-light text-white text-[13.5px] font-semibold gap-1.5" onClick={handleNext}>
                  {currentStep === 4 ? (
                    <>Send report <Send className="h-3.5 w-3.5" /></>
                  ) : (
                    <>Continue <ChevronRight className="h-3.5 w-3.5" /></>
                  )}
                </Button>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
