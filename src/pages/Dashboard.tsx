import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppTopbar } from "@/components/AppTopbar";
import { AddProjectDialog } from "@/components/project/AddProjectDialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Plus,
  ChevronRight,
  Globe,
  CheckSquare,
  Search,
  FileText,
  Clock,
} from "lucide-react";
import { ReportPreviewDialog } from "@/components/project/tabs/reports/ReportPreviewDialog";

/* ─── Dummy data matching design ─── */

const stats = [
  { icon: Globe, label: "Active projects", value: "4", sub: "of 7 available on plan" },
  { icon: CheckSquare, label: "Open tasks", value: "7", sub: "2 overdue across clients", subColor: "text-coral" },
  { icon: Search, label: "Audit issues", value: "14", sub: "3 critical need attention", subColor: "text-coral" },
  { icon: FileText, label: "Reports this month", value: "3", sub: "1 due in 9 days", subColor: "text-coral" },
];

const projects = [
  {
    id: "bloom",
    name: "Bloom & Co",
    url: "bloomandco.ie",
    status: "green" as const,
    openTasks: { label: "3 tasks", color: "text-coral" },
    auditIssues: { label: "3 critical", color: "text-coral" },
    lastReport: "Jan 2026 · Opened",
    nextReport: "1 Mar",
    nextReportColor: "",
    auditedDate: "Audited 18 Feb",
  },
  {
    id: "lumen",
    name: "Lumen Digital",
    url: "lumendigital.co.uk",
    status: "green" as const,
    openTasks: { label: "1 task", color: "text-coral" },
    auditIssues: { label: "6 warnings", color: "text-amber-500" },
    lastReport: "Jan 2026 · Delivered",
    nextReport: "1 Mar",
    nextReportColor: "",
    auditedDate: "Audited 15 Feb",
  },
  {
    id: "korta",
    name: "Korta Studio",
    url: "kortastudio.se",
    status: "amber" as const,
    openTasks: { label: "2 tasks", color: "text-coral" },
    auditIssues: { label: "No audit yet", color: "text-zinc-400" },
    lastReport: "Not sent yet",
    nextReport: "Due 28 Feb",
    nextReportColor: "text-coral",
    auditedDate: "Audit overdue",
    auditOverdue: true,
  },
  {
    id: "hazel",
    name: "Hazel & Horn",
    url: "hazelandhorn.com",
    status: "green" as const,
    openTasks: { label: "1 task", color: "text-coral" },
    auditIssues: { label: "All clear", color: "text-green" },
    lastReport: "Jan 2026 · Opened",
    nextReport: "1 Mar",
    nextReportColor: "",
    auditedDate: "Audited 10 Feb",
  },
];

const openTasks = [
  { title: "Fix 3 broken internal links", project: "Bloom & Co", projectId: "bloom", source: "from audit", dotColor: "bg-coral", date: "Overdue", dateColor: "text-coral bg-red-50" },
  { title: "Run first audit — site not yet crawled", project: "Korta Studio", projectId: "korta", source: "manual", dotColor: "bg-green", date: "Overdue", dateColor: "text-coral bg-red-50" },
  { title: "Add schema markup to product pages", project: "Bloom & Co", projectId: "bloom", source: "manual", dotColor: "bg-coral", date: "Today", dateColor: "text-coral bg-red-50" },
  { title: "Update homepage title tag", project: "Lumen Digital", projectId: "lumen", source: "from audit", dotColor: "bg-blue", date: "Feb 25", dateColor: "text-zinc-500 bg-zinc-100" },
  { title: "Build links to /services page", project: "Hazel & Horn", projectId: "hazel", source: "manual", dotColor: "bg-coral", date: "Mar 1", dateColor: "text-zinc-500 bg-zinc-100" },
];

const recentReports = [
  { title: "Bloom & Co — Jan 2026", date: "Sent 19 Feb", status: "Opened", statusColor: "text-coral bg-red-50", clientName: "Bloom & Co", reportMonth: "January 2026" },
  { title: "Hazel & Horn — Jan 2026", date: "Sent 17 Feb", status: "Opened", statusColor: "text-coral bg-red-50", clientName: "Hazel & Horn", reportMonth: "January 2026" },
  { title: "Lumen Digital — Jan 2026", date: "Sent 2 Feb", status: "Delivered", statusColor: "text-green bg-green-50", clientName: "Lumen Digital", reportMonth: "January 2026" },
  { title: "Korta Studio — Feb 2026", date: "Due 28 Feb", status: "Pending", statusColor: "text-zinc-500 bg-zinc-100", clientName: "Korta Studio", reportMonth: "February 2026" },
];

/* ─── Components ─── */

function StatCard({ icon: Icon, label, value, sub, subColor }: {
  icon: any; label: string; value: string; sub: string; subColor?: string;
}) {
  return (
    <Card className="shadow-sm border-[#f4f4f4]">
      <div className="p-4 px-[18px]">
        <div className="flex items-center gap-1.5 text-[12px] font-medium text-zinc-400 mb-2">
          <Icon className="h-[13px] w-[13px] stroke-zinc-300" />
          {label}
        </div>
        <div className="text-[28px] font-bold tracking-tight text-zinc-500 leading-none mb-1.5">{value}</div>
        <div className={`text-[12px] ${subColor || "text-zinc-400"}`}>{sub}</div>
      </div>
    </Card>
  );
}

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const navigate = useNavigate();
  const statusDot = {
    green: "bg-green",
    amber: "bg-amber-400",
  }[project.status];

  return (
    <Card
      className="shadow-sm border-[#f4f4f4] hover:shadow-md hover:border-zinc-200 transition-all cursor-pointer"
      onClick={() => navigate(`/project/${project.id}`)}
    >
      <div className="p-[18px] px-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-[15px] font-semibold text-zinc-500 tracking-tight leading-none mb-1">{project.name}</h3>
            <p className="text-[12px] text-zinc-400">{project.url}</p>
          </div>
          <div className={`w-2.5 h-2.5 rounded-full mt-0.5 ${statusDot}`} />
        </div>

        {/* Metrics */}
        <div className="space-y-[7px] mb-4">
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="flex items-center gap-2 text-zinc-400">
              <CheckSquare className="h-3 w-3 stroke-zinc-300" /> Open tasks
            </span>
            <span className={`font-semibold ${project.openTasks.color}`}>{project.openTasks.label}</span>
          </div>
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="flex items-center gap-2 text-zinc-400">
              <Search className="h-3 w-3 stroke-zinc-300" /> Audit issues
            </span>
            <span className={`font-semibold ${project.auditIssues.color}`}>{project.auditIssues.label}</span>
          </div>
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="flex items-center gap-2 text-zinc-400">
              <FileText className="h-3 w-3 stroke-zinc-300" /> Last report
            </span>
            <span className="font-medium text-zinc-500">{project.lastReport}</span>
          </div>
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="flex items-center gap-2 text-zinc-400">
              <Clock className="h-3 w-3 stroke-zinc-300" /> Next report
            </span>
            <span className={`font-medium ${project.nextReportColor || "text-zinc-500"}`}>{project.nextReport}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-[#f4f4f4]">
          <span className={`text-[11.5px] ${project.auditOverdue ? "text-coral font-medium" : "text-zinc-400"}`}>
            {project.auditedDate}
          </span>
          <button className="text-[12.5px] font-medium text-coral hover:text-coral-light transition-colors flex items-center gap-0.5">
            Open project <ChevronRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </Card>
  );
}

/* ─── Page ─── */

export default function Dashboard() {
  const navigate = useNavigate();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [previewReport, setPreviewReport] = useState<typeof recentReports[0] | null>(null);

  return (
    <div className="flex-1 flex flex-col h-full bg-zinc-50 overflow-hidden">
      <AddProjectDialog open={dialogOpen} onOpenChange={setDialogOpen} />
      <AppTopbar
        title="Dashboard"
        actions={
          <Button
            onClick={() => setDialogOpen(true)}
            className="bg-coral hover:bg-coral-light text-white text-[13px] font-medium h-[32px] px-3.5 gap-1.5 border-none shadow-none"
          >
            <Plus className="h-[14px] w-[14px] stroke-[2.5]" /> Add project
          </Button>
        }
      />

      <main className="flex-1 overflow-y-auto p-7">
        <div className="max-w-[1200px] mx-auto space-y-7">
          {/* Stats row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {stats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>

          {/* Client projects */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[14px] font-semibold text-zinc-600 tracking-tight">Client projects</h2>
              <button onClick={() => setDialogOpen(true)} className="text-[12.5px] font-medium text-coral hover:text-coral-light">+ Add project</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {projects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}

              {/* Add new project card */}
              <div
                onClick={() => setDialogOpen(true)}
                className="group border-[1.5px] border-dashed border-zinc-200 rounded-lg bg-white flex flex-col items-center justify-center p-8 gap-2.5 cursor-pointer hover:border-coral hover:bg-coral/5 transition-all"
              >
                <div className="w-9 h-9 rounded-full bg-zinc-50 flex items-center justify-center group-hover:bg-coral/10 transition-all">
                  <Plus className="h-[15px] w-[15px] stroke-zinc-400 stroke-[2] group-hover:stroke-coral" />
                </div>
                <span className="text-[13px] font-medium text-zinc-400 group-hover:text-coral">Add a new project</span>
              </div>
            </div>
          </section>

          {/* Bottom panels: Open tasks + Recent reports */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
            {/* Open tasks */}
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[14px] font-semibold text-zinc-600 tracking-tight">Open tasks</h2>
                <button className="text-[12.5px] font-medium text-coral hover:text-coral-light">View all</button>
              </div>
              <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
                <div className="divide-y divide-[#f4f4f4]">
                  {openTasks.map((t, i) => (
                    <div key={i} className="p-3 px-4 flex items-center gap-3 hover:bg-zinc-50/50 cursor-pointer transition-colors group"
                      onClick={() => navigate(`/project/${t.projectId}?tab=tasks`)}>
                      <div className="w-4 h-4 border-[1.5px] border-zinc-200 rounded flex-shrink-0 group-hover:border-coral transition-colors" />
                      <div className="flex-1 min-w-0">
                        <div className="text-[13px] text-zinc-500 font-medium">{t.title}</div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${t.dotColor}`} />
                          <span className="text-[11px] text-zinc-400">{t.project} · {t.source}</span>
                        </div>
                      </div>
                      <span className="text-[12px] text-zinc-400 font-medium flex-shrink-0 hidden sm:inline">{t.project}</span>
                      <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${t.dateColor}`}>
                        {t.date}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </section>

            {/* Recent reports */}
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[14px] font-semibold text-zinc-600 tracking-tight">Recent reports</h2>
                <button className="text-[12.5px] font-medium text-coral hover:text-coral-light">View all</button>
              </div>
              <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
                <div className="divide-y divide-[#f4f4f4]">
                  {recentReports.map((r, i) => (
                    <div key={i} className="p-3 px-4 flex items-center gap-3 hover:bg-zinc-50/50 cursor-pointer transition-colors"
                      onClick={() => setPreviewReport(r)}>
                      <div className="w-[30px] h-[30px] bg-zinc-50 rounded-[5px] flex items-center justify-center shrink-0">
                        <FileText className="h-[14px] w-[14px] stroke-zinc-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[13px] font-medium text-zinc-500 truncate">{r.title}</div>
                        <div className="text-[11px] text-zinc-400 mt-0.5">{r.date}</div>
                      </div>
                      <span className={`text-[10.5px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${r.statusColor}`}>
                        {r.status}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </section>
          </div>
        </div>
      </main>

      {previewReport && (
        <ReportPreviewDialog
          open={!!previewReport}
          onOpenChange={(open) => { if (!open) setPreviewReport(null); }}
          reportName={previewReport.title}
          clientName={previewReport.clientName}
          reportMonth={previewReport.reportMonth}
        />
      )}
    </div>
  );
}
