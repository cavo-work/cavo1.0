import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, Send } from "lucide-react";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reportName: string;
  clientName: string;
  reportMonth?: string; // e.g. "January 2026"
}

// Sample data per month so each report looks different
const monthData: Record<string, {
  clicks: string; clicksDelta: string;
  impressions: string; impressionsDelta: string;
  ctr: string; ctrDelta: string;
  avgPos: string; avgPosDelta: string;
  sessions: string; sessionsDelta: string;
  users: string; usersDelta: string;
  bounce: string; bounceDelta: string;
  conversions: string; conversionsDelta: string;
  chartBars: number[];
  chartLabels: string[];
  narrative: string;
  takeaway: string;
  topKeyword: string;
  tasksDone: string; fromAudit: string; manual: string; openTasks: string;
  completedTask: string; completedTaskDetail: string; completedDate: string;
  nextMonth: string;
}> = {
  "January 2026": {
    clicks: "4,218", clicksDelta: "↑ 12% vs December",
    impressions: "38.4k", impressionsDelta: "↑ 8% vs December",
    ctr: "11.0%", ctrDelta: "↑ 0.4pp",
    avgPos: "14.3", avgPosDelta: "↑ 2.1 places",
    sessions: "6,840", sessionsDelta: "↑ 9% vs prev.",
    users: "5,210", usersDelta: "↑ 7% vs prev.",
    bounce: "48.2%", bounceDelta: "↓ 3.1pp improving",
    conversions: "142", conversionsDelta: "↑ 18% vs prev.",
    chartBars: [47, 55, 62, 71, 82, 100],
    chartLabels: ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"],
    narrative: "January was a strong month. Organic clicks grew 12% to 4,218 — the highest monthly total since tracking began. The homepage drives the most traffic (1,420 clicks) while /delivery has high impressions (7,100) but a low CTR of 7.6%, signalling an opportunity to improve its meta title and description.",
    takeaway: "January was the strongest month on record. Clicks reached 4,218 — up 12% — driven by florist dublin entering the top 5 for the first time. Conversions rose 18% to 142. Three technical issues flagged in the audit need attention in February.",
    topKeyword: "florist dublin",
    tasksDone: "1", fromAudit: "1", manual: "0", openTasks: "5",
    completedTask: "Fix missing meta descriptions on 4 pages",
    completedTaskDetail: "Added custom descriptions to /flowers/birthday, /flowers/sympathy, /faq, /contact",
    completedDate: "✓ 12 Jan",
    nextMonth: "February",
  },
  "December 2025": {
    clicks: "3,764", clicksDelta: "↑ 6% vs November",
    impressions: "35.5k", impressionsDelta: "↑ 4% vs November",
    ctr: "10.6%", ctrDelta: "↑ 0.2pp",
    avgPos: "16.4", avgPosDelta: "↑ 1.3 places",
    sessions: "6,280", sessionsDelta: "↑ 5% vs prev.",
    users: "4,870", usersDelta: "↑ 4% vs prev.",
    bounce: "51.3%", bounceDelta: "↓ 1.8pp improving",
    conversions: "120", conversionsDelta: "↑ 10% vs prev.",
    chartBars: [40, 47, 55, 62, 71, 100],
    chartLabels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    narrative: "December saw steady growth with holiday-related searches boosting traffic. Organic clicks grew 6% to 3,764. The /christmas-flowers page drove 890 clicks and was the top landing page for the month.",
    takeaway: "December continued the upward trend with 3,764 clicks — up 6%. Holiday keywords like christmas flowers dublin performed well. Conversions hit 120, up 10%. Two audit issues were resolved.",
    topKeyword: "christmas flowers dublin",
    tasksDone: "2", fromAudit: "2", manual: "0", openTasks: "6",
    completedTask: "Optimise image alt tags across product pages",
    completedTaskDetail: "Updated 23 images with descriptive alt text on /flowers/birthday, /flowers/christmas, /flowers/roses",
    completedDate: "✓ 8 Dec",
    nextMonth: "January",
  },
  "November 2025": {
    clicks: "3,552", clicksDelta: "↑ 9% vs October",
    impressions: "34.1k", impressionsDelta: "↑ 7% vs October",
    ctr: "10.4%", ctrDelta: "↑ 0.3pp",
    avgPos: "17.7", avgPosDelta: "↑ 0.8 places",
    sessions: "5,980", sessionsDelta: "↑ 6% vs prev.",
    users: "4,680", usersDelta: "↑ 5% vs prev.",
    bounce: "53.1%", bounceDelta: "↓ 1.2pp improving",
    conversions: "109", conversionsDelta: "↑ 8% vs prev.",
    chartBars: [38, 40, 47, 55, 62, 100],
    chartLabels: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    narrative: "November showed encouraging growth ahead of the holiday season. Organic clicks rose 9% to 3,552 as new blog content indexed well. The /blog/autumn-arrangements page generated 340 clicks in its first full month.",
    takeaway: "November clicks reached 3,552 — up 9% — as seasonal content gained traction. wedding flowers ireland held steady at position 11. Conversions grew 8% to 109. One critical audit issue remains from October.",
    topKeyword: "autumn flowers dublin",
    tasksDone: "1", fromAudit: "0", manual: "1", openTasks: "7",
    completedTask: "Create blog post targeting 'autumn flower arrangements'",
    completedTaskDetail: "Published 1,200-word guide with internal links to /flowers/seasonal and /delivery",
    completedDate: "✓ 15 Nov",
    nextMonth: "December",
  },
};

const defaultMonth = "January 2026";

function getMonthFromReportName(reportName: string): string {
  // Extract "January 2026" from "Hazel & Horn — January 2026"
  const match = reportName.match(/—\s*(.+)$/);
  return match ? match[1].trim() : defaultMonth;
}

export function ReportPreviewDialog({ open, onOpenChange, reportName, clientName, reportMonth }: Props) {
  const month = reportMonth || getMonthFromReportName(reportName);
  const data = monthData[month] || monthData[defaultMonth];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[860px] max-h-[90vh] p-0 overflow-hidden flex flex-col gap-0">
        {/* Toolbar */}
        <div className="bg-white border-b border-[#f4f4f4] px-5 py-3 flex items-center justify-between shrink-0">
          <div>
            <h3 className="text-[14px] font-bold text-zinc-500">{reportName}</h3>
            <p className="text-[12px] text-zinc-400">PDF preview</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-8 text-[12.5px] text-zinc-500 border-zinc-200 gap-1.5"
              onClick={() => toast.success("Report PDF downloaded")}>
              <Download className="h-3.5 w-3.5" /> Download PDF
            </Button>
            <Button size="sm" className="h-8 bg-coral hover:bg-coral-light text-white text-[12.5px] gap-1.5"
              onClick={() => toast.success("Report sent to client")}>
              <Send className="h-3.5 w-3.5" /> Send to client
            </Button>
          </div>
        </div>

        {/* PDF Preview */}
        <div className="flex-1 overflow-y-auto bg-[#E8EAF0] p-8">
          {/* Page 1 */}
          <div className="max-w-[794px] mx-auto bg-white rounded shadow-lg mb-8 overflow-hidden relative">
            <span className="absolute top-3 right-3.5 text-[9px] text-zinc-300 tracking-wide">Page 1 of 3</span>
            <div className="border-b border-[#f4f4f4]">
              <div className="h-1 bg-gradient-to-r from-coral via-coral-light to-[#FAD0C8]" />
              <div className="px-[52px] pt-8 pb-7">
                <div className="flex justify-between items-start mb-7">
                  <div className="text-[15px] font-bold text-[#1F3864] uppercase tracking-wide">cav<span className="text-coral">o</span></div>
                  <div className="text-right">
                    <div className="text-[9.5px] font-semibold text-zinc-400 uppercase tracking-wider mb-0.5">Prepared by</div>
                    <div className="text-[12.5px] font-medium text-zinc-500">Sarah Mitchell</div>
                  </div>
                </div>
                <div className="flex items-end justify-between">
                  <div className="text-[30px] font-bold text-zinc-900 tracking-tight leading-none">
                    {clientName}<span className="inline-block w-1.5 h-1.5 rounded-full bg-coral ml-1 mb-1.5 align-bottom" />
                  </div>
                  <div className="text-right">
                    <div className="text-[13.5px] font-semibold text-zinc-700">SEO Performance Report</div>
                    <div className="text-[12px] text-zinc-400">{month}</div>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  {[
                    { label: "Google Search Console", cls: "bg-blue-50 text-blue-600 border-blue-200" },
                    { label: "Google Analytics 4", cls: "bg-amber-50 text-amber-700 border-amber-200" },
                    { label: "Keywords & Audit", cls: "bg-violet-50 text-violet-600 border-violet-200" },
                  ].map(t => (
                    <span key={t.label} className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold border ${t.cls}`}>
                      <span className="w-[5px] h-[5px] rounded-full bg-current opacity-70" />{t.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-[52px] py-9">
              <SectionTitle>Summary</SectionTitle>
              <div className="bg-[#F4F6FB] border border-[#D8DFF0] border-l-[3px] border-l-[#1F3864] rounded-lg p-4 mb-6">
                <div className="text-[11px] font-bold text-[#1F3864] uppercase tracking-wide mb-1.5">Key takeaway</div>
                <div className="text-[12.5px] text-zinc-500 leading-relaxed">{data.takeaway}</div>
              </div>

              <SectionTitle>Search Performance (Google Search Console)</SectionTitle>
              <div className="grid grid-cols-4 gap-2.5 mb-4">
                {[
                  { label: "Clicks", val: data.clicks, delta: data.clicksDelta },
                  { label: "Impressions", val: data.impressions, delta: data.impressionsDelta },
                  { label: "Avg. CTR", val: data.ctr, delta: data.ctrDelta },
                  { label: "Avg. position", val: data.avgPos, delta: data.avgPosDelta },
                ].map(m => (
                  <div key={m.label} className="bg-zinc-50 border border-[#f4f4f4] rounded-lg p-3">
                    <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wide mb-1">{m.label}</div>
                    <div className="text-[22px] font-bold text-zinc-900 tracking-tight leading-none mb-1">{m.val}</div>
                    <div className="text-[11px] font-medium text-green-600">{m.delta}</div>
                  </div>
                ))}
              </div>

              <div className="bg-zinc-50 border border-[#f4f4f4] rounded-lg p-3.5 mb-4">
                <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wide mb-2.5">Monthly clicks — last 6 months</div>
                <div className="flex items-end gap-[5px] h-[60px]">
                  {data.chartBars.map((h, i) => (
                    <div key={i} className={`flex-1 rounded-t-sm ${i === 5 ? "bg-coral" : "bg-zinc-200"}`} style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="flex gap-[5px] mt-1.5">
                  {data.chartLabels.map(m => (
                    <div key={m} className="flex-1 text-center text-[8.5px] text-zinc-400">{m}</div>
                  ))}
                </div>
              </div>

              <p className="text-[12.5px] text-zinc-500 leading-relaxed">{data.narrative}</p>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-[38px] bg-zinc-50 border-t border-[#f4f4f4] flex items-center justify-between px-[52px]">
              <span className="text-[10px] text-zinc-400">bloomandco.ie · {month} · Confidential</span>
              <span className="text-[10px] font-bold text-[#1F3864] uppercase tracking-wider">Powered by cav<span className="text-coral">o</span></span>
            </div>
          </div>

          {/* Page 2 */}
          <div className="max-w-[794px] mx-auto bg-white rounded shadow-lg mb-8 overflow-hidden relative">
            <span className="absolute top-3 right-3.5 text-[9px] text-zinc-300 tracking-wide">Page 2 of 3</span>
            <PageHeader clientName={clientName} month={month} />
            <div className="px-[52px] py-7">
              <SectionTitle>Website Traffic (Google Analytics 4)</SectionTitle>
              <div className="grid grid-cols-4 gap-2.5 mb-4">
                {[
                  { label: "Sessions", val: data.sessions, delta: data.sessionsDelta },
                  { label: "Users", val: data.users, delta: data.usersDelta },
                  { label: "Bounce rate", val: data.bounce, delta: data.bounceDelta },
                  { label: "Conversions", val: data.conversions, delta: data.conversionsDelta },
                ].map(m => (
                  <div key={m.label} className="bg-zinc-50 border border-[#f4f4f4] rounded-lg p-3">
                    <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wide mb-1">{m.label}</div>
                    <div className="text-[22px] font-bold text-zinc-900 tracking-tight leading-none mb-1">{m.val}</div>
                    <div className="text-[11px] font-medium text-green-600">{m.delta}</div>
                  </div>
                ))}
              </div>

              <SectionTitle>Keyword Positions</SectionTitle>
              <table className="w-full border-collapse text-[12px] mb-3">
                <thead>
                  <tr>
                    {["Keyword", "Vol./mo", "Difficulty", "Position", "Change"].map(h => (
                      <th key={h} className={`text-left text-[9.5px] font-bold text-zinc-400 uppercase tracking-wide py-2 px-2.5 border-b-[1.5px] border-[#f4f4f4] ${h !== "Keyword" ? "text-right" : ""}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { kw: "florist dublin", vol: "2,400", diff: 72, diffCls: "bg-red-50 text-red-600", pos: 4, posCls: "text-green-600 font-bold", change: "↑ 3", changeCls: "text-green-600" },
                    { kw: "flower delivery dublin", vol: "1,600", diff: 68, diffCls: "bg-red-50 text-red-600", pos: 18, posCls: "text-amber-600 font-bold", change: "↑ 2", changeCls: "text-green-600" },
                    { kw: "birthday bouquet delivery", vol: "1,100", diff: 28, diffCls: "bg-green-50 text-green-600", pos: 22, posCls: "text-amber-600 font-bold", change: "↑ 5", changeCls: "text-green-600" },
                    { kw: "wedding flowers ireland", vol: "880", diff: 54, diffCls: "bg-amber-50 text-amber-600", pos: 11, posCls: "text-amber-600 font-bold", change: "→", changeCls: "text-zinc-400" },
                    { kw: "corporate flowers dublin", vol: "650", diff: 33, diffCls: "bg-green-50 text-green-600", pos: 15, posCls: "text-amber-600 font-bold", change: "↑ 1", changeCls: "text-green-600" },
                    { kw: "sympathy flowers ireland", vol: "590", diff: 41, diffCls: "bg-amber-50 text-amber-600", pos: 31, posCls: "text-zinc-400 font-semibold", change: "↓ 4", changeCls: "text-red-600" },
                  ].map(r => (
                    <tr key={r.kw}>
                      <td className="py-2 px-2.5 border-b border-[#f4f4f4] text-zinc-600">{r.kw}</td>
                      <td className="py-2 px-2.5 border-b border-[#f4f4f4] text-right tabular-nums text-zinc-600">{r.vol}</td>
                      <td className="py-2 px-2.5 border-b border-[#f4f4f4] text-right"><span className={`inline-block px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${r.diffCls}`}>{r.diff}</span></td>
                      <td className={`py-2 px-2.5 border-b border-[#f4f4f4] text-right ${r.posCls}`}>{r.pos}</td>
                      <td className={`py-2 px-2.5 border-b border-[#f4f4f4] text-right text-[11px] ${r.changeCls}`}>{r.change}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <SectionTitle>Technical Audit Summary</SectionTitle>
              <div className="flex gap-2.5 mb-3.5">
                {[
                  { label: "Critical", val: "3", color: "text-red-600" },
                  { label: "Warnings", val: "8", color: "text-amber-600" },
                  { label: "Info", val: "4", color: "text-blue-600" },
                  { label: "Audited", val: "18 Feb", color: "text-green-600", small: true },
                ].map(m => (
                  <div key={m.label} className="flex-1 bg-zinc-50 border border-[#f4f4f4] rounded-lg p-3 text-center">
                    <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wide mb-1">{m.label}</div>
                    <div className={`${m.small ? "text-[14px]" : "text-[22px]"} font-bold tracking-tight leading-none ${m.color}`}>{m.val}</div>
                  </div>
                ))}
              </div>
              {[
                { dot: "bg-red-600", title: "3 broken internal links", desc: "Pages on /flowers/seasonal, /blog/spring-2025, and /delivery link to 404 URLs." },
                { dot: "bg-red-600", title: "Homepage images not compressed", desc: "6 images over 500KB are slowing page load. Core Web Vitals scores are affected." },
                { dot: "bg-amber-500", title: "/delivery page meta title missing target keyword", desc: "The page ranks position 19.4 for \"flower delivery dublin\" but the meta title doesn't include the phrase." },
              ].map(issue => (
                <div key={issue.title} className="flex gap-3 py-2.5 border-b border-[#f4f4f4] last:border-b-0">
                  <div className={`w-2 h-2 rounded-full ${issue.dot} mt-1 shrink-0`} />
                  <div>
                    <div className="text-[12.5px] font-semibold text-zinc-700 mb-0.5">{issue.title}</div>
                    <div className="text-[11.5px] text-zinc-400 leading-relaxed">{issue.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Page 3 */}
          <div className="max-w-[794px] mx-auto bg-white rounded shadow-lg overflow-hidden relative">
            <span className="absolute top-3 right-3.5 text-[9px] text-zinc-300 tracking-wide">Page 3 of 3</span>
            <PageHeader clientName={clientName} month={month} />
            <div className="px-[52px] py-7">
              <SectionTitle>Work Completed — {month}</SectionTitle>
              <div className="flex gap-2.5 mb-4">
                {[
                  { label: "Tasks done", val: data.tasksDone, color: "text-green-600" },
                  { label: "From audit", val: data.fromAudit, color: "text-coral" },
                  { label: "Manual", val: data.manual, color: "text-zinc-400" },
                  { label: "Open tasks", val: data.openTasks, color: "text-blue-600" },
                ].map(m => (
                  <div key={m.label} className="flex-1 bg-zinc-50 border border-[#f4f4f4] rounded-lg p-3 text-center">
                    <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wide mb-1">{m.label}</div>
                    <div className={`text-[22px] font-bold tracking-tight leading-none ${m.color}`}>{m.val}</div>
                  </div>
                ))}
              </div>

              <div className="bg-zinc-50 border border-[#f4f4f4] rounded-lg px-3.5 py-1 mb-4">
                <div className="flex items-start gap-2.5 py-2.5">
                  <div className="w-[18px] h-[18px] rounded-full bg-green-600 flex items-center justify-center shrink-0 mt-0.5">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-[12.5px] font-semibold text-zinc-700 mb-0.5">{data.completedTask}</div>
                    <div className="text-[11px] text-zinc-400 flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded text-[9.5px] font-semibold bg-coral-bg text-coral">from audit</span>
                      <span>·</span>
                      <span>{data.completedTaskDetail}</span>
                    </div>
                  </div>
                  <span className="text-[11px] text-green-600 font-medium whitespace-nowrap">{data.completedDate}</span>
                </div>
              </div>

              <SectionTitle>Priorities for {data.nextMonth}</SectionTitle>
              {[
                { num: 1, title: "Fix 3 broken internal links (overdue)", desc: "Update or remove links pointing to 404 pages. Broken links slow Google's crawl and can delay indexing of new content." },
                { num: 2, title: "Compress homepage images & switch to WebP", desc: "Convert 6 images over 500KB to WebP. This will improve Core Web Vitals and page load speed." },
                { num: 3, title: `Build a landing page for "${data.topKeyword}"`, desc: "A dedicated page targeting this keyword could push it into the top 10 and drive significantly more organic traffic." },
              ].map(s => (
                <div key={s.num} className="flex gap-3 py-2.5 border-b border-[#f4f4f4] last:border-b-0">
                  <div className="w-5 h-5 rounded-full bg-[#1F3864] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">{s.num}</div>
                  <div>
                    <div className="text-[12.5px] font-semibold text-zinc-700 mb-0.5">{s.title}</div>
                    <div className="text-[11.5px] text-zinc-400 leading-relaxed">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-3.5">
      <span className="text-[11px] font-bold text-coral uppercase tracking-wider">{children}</span>
      <div className="flex-1 h-px bg-[#f4f4f4]" />
    </div>
  );
}

function PageHeader({ clientName, month }: { clientName: string; month: string }) {
  return (
    <div className="bg-white border-b border-[#f4f4f4] relative">
      <div className="h-[3px] bg-gradient-to-r from-coral via-coral-light to-[#FAD0C8]" />
      <div className="px-[52px] h-12 flex items-center justify-between">
        <div className="text-[13px] font-bold text-[#1F3864] uppercase tracking-wider">cav<span className="text-coral">o</span></div>
        <div className="text-[12.5px] font-semibold text-zinc-700">{clientName}</div>
        <div className="text-[11px] text-zinc-400">SEO Report · {month}</div>
      </div>
    </div>
  );
}
