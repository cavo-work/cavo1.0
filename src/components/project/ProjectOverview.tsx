import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, CheckSquare, ShieldAlert } from "lucide-react";
import { ProjectInfoCard } from "@/components/project/ProjectInfoCard";
import type { Tables } from "@/integrations/supabase/types";

/* ─── Dummy data matching mockup ─── */

const metrics = [
  { label: "Clicks (30d)", value: "4,218", delta: "↑ 12% vs last month", deltaColor: "text-green-600" },
  { label: "Impressions", value: "38.4k", delta: "↑ 8%", deltaColor: "text-green-600" },
  { label: "Avg. CTR", value: "11.0%", delta: "", deltaColor: "" },
  { label: "Avg. position", value: "14.3", delta: "", deltaColor: "" },
];

const keywords = [
  { keyword: "florist dublin", pos: "4", posColor: "text-green-600", vol: "2,400" },
  { keyword: "wedding flowers", pos: "11", posColor: "text-amber-500", vol: "880" },
  { keyword: "bloom and co", pos: "1", posColor: "text-green-600", vol: "320" },
  { keyword: "flower delivery", pos: "18", posColor: "text-zinc-400", vol: "1,600" },
  { keyword: "sympathy flowers ireland", pos: "31", posColor: "text-zinc-400", vol: "590" },
];

const tasks = [
  { title: "Fix 3 broken internal links from audit", status: "Critical", statusColor: "text-coral bg-red-50" },
  { title: "Add schema markup to product pages", status: "Overdue", statusColor: "text-coral bg-red-50" },
  { title: "Compress homepage images", status: "Info", statusColor: "text-zinc-500 bg-zinc-100" },
];

const auditIssues = [
  { title: "3 broken internal links", severity: "Critical", severityColor: "text-coral bg-red-50" },
  { title: "Missing alt tags on 12 images", severity: "Warning", severityColor: "text-amber-500 bg-amber-50" },
  { title: "No canonical tags on blog posts", severity: "Info", severityColor: "text-zinc-500 bg-zinc-100" },
];

interface ProjectOverviewProps {
  onNavigateTab?: (tab: string) => void;
  project?: Tables<"projects"> | null;
  onProjectUpdate?: (updated: Tables<"projects">) => void;
}

export function ProjectOverview({ onNavigateTab, project, onProjectUpdate }: ProjectOverviewProps) {
  return (
    <div className="max-w-[1200px] mx-auto space-y-5">
      {/* Project details card */}
      {project && onProjectUpdate && (
        <ProjectInfoCard project={project} onUpdate={onProjectUpdate} />
      )}
      {/* Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {metrics.map((m) => (
          <Card key={m.label} className="shadow-sm border-[#f4f4f4]">
            <div className="p-4 px-[18px]">
              <div className="text-[12px] font-medium text-zinc-400 mb-1.5">{m.label}</div>
              <div className="text-[26px] font-bold tracking-tight text-zinc-500 leading-none mb-1">{m.value}</div>
              {m.delta && <div className={`text-[12px] font-medium ${m.deltaColor}`}>{m.delta}</div>}
            </div>
          </Card>
        ))}
      </div>

      {/* Two-column: Clicks chart + Top Keywords */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Clicks chart */}
        <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
          <div className="p-4 border-b border-[#f4f4f4] flex items-center justify-between">
            <h3 className="text-[13px] font-semibold text-zinc-500">Clicks — last 12 weeks</h3>
          </div>
          <div className="p-6 flex items-end gap-1.5 h-[140px]">
            {[40, 55, 48, 65, 45, 80, 55, 90, 70, 85, 60, 95].map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t-[2px] ${i === 11 ? "bg-coral" : "bg-zinc-100"} hover:bg-coral/60 transition-colors`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </Card>

        {/* Top Keywords */}
        <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
          <div className="p-4 border-b border-[#f4f4f4] flex items-center justify-between">
            <h3 className="text-[13px] font-semibold text-zinc-500">Top keywords</h3>
            <button onClick={() => onNavigateTab?.("keywords")} className="text-[12px] font-medium text-coral hover:text-coral-light">See all →</button>
          </div>
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#f4f4f4]">
                <th className="p-3.5 text-zinc-400 font-semibold text-[12px]">Keyword</th>
                <th className="p-3.5 text-zinc-400 font-semibold text-[12px] text-right">Pos.</th>
                <th className="p-3.5 text-zinc-400 font-semibold text-[12px] text-right">Vol.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f4f4f4]">
              {keywords.map((k) => (
                <tr key={k.keyword}>
                  <td className="p-3.5 text-zinc-500">{k.keyword}</td>
                  <td className={`p-3.5 text-right font-semibold ${k.posColor}`}>{k.pos}</td>
                  <td className="p-3.5 text-right font-medium text-zinc-500">{k.vol}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      {/* Two-column: Open Tasks + Recent Audit */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Open Tasks */}
        <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
          <div className="p-4 border-b border-[#f4f4f4] flex items-center justify-between">
            <h3 className="text-[13px] font-semibold text-zinc-500 flex items-center gap-1.5">
              <CheckSquare className="h-3.5 w-3.5 stroke-zinc-400" /> Open tasks
            </h3>
            <button onClick={() => onNavigateTab?.("tasks")} className="text-[12px] font-medium text-coral hover:text-coral-light">See all →</button>
          </div>
          <div className="divide-y divide-[#f4f4f4]">
            {tasks.map((t, i) => (
              <div key={i} className="p-3.5 px-4 flex items-center justify-between hover:bg-zinc-50/50 cursor-pointer transition-colors">
                <span className="text-[13px] text-zinc-500">{t.title}</span>
                <span className={`text-[10.5px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${t.statusColor}`}>{t.status}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Audit */}
        <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
          <div className="p-4 border-b border-[#f4f4f4] flex items-center justify-between">
            <h3 className="text-[13px] font-semibold text-zinc-500 flex items-center gap-1.5">
              <ShieldAlert className="h-3.5 w-3.5 stroke-zinc-400" /> Recent audit
            </h3>
            <button onClick={() => onNavigateTab?.("audit")} className="text-[12px] font-medium text-coral hover:text-coral-light">See all →</button>
          </div>
          <div className="divide-y divide-[#f4f4f4]">
            {auditIssues.map((a, i) => (
              <div key={i} className="p-3.5 px-4 flex items-center justify-between hover:bg-zinc-50/50 cursor-pointer transition-colors">
                <span className="text-[13px] text-zinc-500">{a.title}</span>
                <span className={`text-[10.5px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${a.severityColor}`}>{a.severity}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
