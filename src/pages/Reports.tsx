import { useState, useEffect, useMemo } from "react";
import { AppTopbar } from "@/components/AppTopbar";
import { Button } from "@/components/ui/button";
import { FileText, Plus, Search, Filter, Calendar, ChevronDown } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { format } from "date-fns";
import type { Tables } from "@/integrations/supabase/types";
import { Card } from "@/components/ui/card";
import { ReportGenerateWizard } from "@/components/project/tabs/reports/ReportGenerateWizard";
import { ReportPreviewDialog } from "@/components/project/tabs/reports/ReportPreviewDialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Report = Tables<"reports">;
type Project = Tables<"projects">;

const demoReports = [
  { id: "1", name: "Hazel & Horn — January 2026", sub: "Sent 19 Feb · client@hazelandhorn.com · PDF attached", status: "Opened", clientName: "Hazel & Horn", month: "January 2026" },
  { id: "2", name: "Hazel & Horn — December 2025", sub: "Sent 2 Jan · client@hazelandhorn.com · PDF attached", status: "Delivered", clientName: "Hazel & Horn", month: "December 2025" },
  { id: "3", name: "Bloom & Co — January 2026", sub: "Sent 18 Feb · hello@bloomandco.ie · PDF attached", status: "Opened", clientName: "Bloom & Co", month: "January 2026" },
  { id: "4", name: "Hazel & Horn — November 2025", sub: "Sent 1 Dec · client@hazelandhorn.com · PDF attached", status: "Delivered", clientName: "Hazel & Horn", month: "November 2025" },
  { id: "5", name: "Bloom & Co — December 2025", sub: "Sent 3 Jan · hello@bloomandco.ie · PDF attached", status: "Delivered", clientName: "Bloom & Co", month: "December 2025" },
];

const demoScheduled = [
  { clientName: "Hazel & Horn", website: "hazelandhorn.com", sendDay: 1, email: "client@hazelandhorn.com", enabled: true, type: "monthly" as const, label: "Monthly report" },
  { clientName: "Bloom & Co", website: "bloomandco.ie", sendDay: 1, email: "hello@bloomandco.ie", enabled: true, type: "monthly" as const, label: "Monthly report" },
  { clientName: "Hazel & Horn", website: "hazelandhorn.com", sendDay: 15, email: "client@hazelandhorn.com", enabled: true, type: "custom" as const, label: "Mid-month keyword update" },
  { clientName: "Bloom & Co", website: "bloomandco.ie", sendDay: 10, email: "hello@bloomandco.ie", enabled: false, type: "custom" as const, label: "Quarterly deep-dive" },
];

const badgeStyles: Record<string, string> = {
  Opened: "bg-blue-50 text-blue-600",
  Delivered: "bg-green-50 text-green-600",
  Draft: "bg-zinc-100 text-zinc-500",
};

export default function Reports() {
  const { user } = useAuth();
  const [reports, setReports] = useState<Report[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<typeof demoReports[0] | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "scheduled">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterClients, setFilterClients] = useState<string[]>([]);
  const [filterStatuses, setFilterStatuses] = useState<string[]>([]);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    Promise.all([
      supabase.from("reports").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
      supabase.from("projects").select("*").eq("user_id", user.id),
    ]).then(([rRes, pRes]) => {
      setReports(rRes.data || []);
      setProjects(pRes.data || []);
      setLoading(false);
    });
  }, [user]);

  const handleRowClick = (report: typeof demoReports[0]) => {
    setSelectedReport(report);
    setPreviewOpen(true);
  };

  // Build combined list: real DB reports + demo fallback
  const dbReportRows = reports.map(r => {
    const project = projects.find(p => p.id === r.project_id);
    const clientName = project?.client_name || "Unknown";
    const monthLabel = `${format(new Date(r.date_from), "MMMM yyyy")}`;
    const name = `${clientName} — ${monthLabel}`;
    const status = r.sent_to_client ? (r.delivery_status === "opened" ? "Opened" : "Delivered") : "Draft";
    const sub = r.sent_at
      ? `Sent ${format(new Date(r.sent_at), "d MMM")} · ${project?.client_email || ""} · PDF attached`
      : "Draft — not sent yet";
    return { id: r.id, name, sub, status, clientName, month: monthLabel };
  });

  const allReports = dbReportRows.length > 0 ? dbReportRows : demoReports;

  // Get unique clients and statuses for filter
  const uniqueClients = useMemo(() => [...new Set(allReports.map(r => r.clientName))], [allReports]);
  const uniqueStatuses = useMemo(() => [...new Set(allReports.map(r => r.status))], [allReports]);

  // Apply search + filters
  const displayReports = useMemo(() => {
    return allReports.filter(r => {
      const matchesSearch = !searchQuery || r.name.toLowerCase().includes(searchQuery.toLowerCase()) || r.clientName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesClient = filterClients.length === 0 || filterClients.includes(r.clientName);
      const matchesStatus = filterStatuses.length === 0 || filterStatuses.includes(r.status);
      return matchesSearch && matchesClient && matchesStatus;
    });
  }, [allReports, searchQuery, filterClients, filterStatuses]);

  // Scheduled projects
  const scheduledProjects = useMemo(() => {
    if (projects.length > 0) {
      const monthly = projects.map(p => ({
        clientName: p.client_name,
        website: p.website_url,
        sendDay: p.report_send_day,
        email: p.client_email,
        enabled: p.monthly_report_enabled,
        type: "monthly" as const,
        label: "Monthly report",
      }));
      return monthly;
    }
    return demoScheduled;
  }, [projects]);

  const monthlySchedules = useMemo(() => scheduledProjects.filter(s => s.type === "monthly"), [scheduledProjects]);
  const customSchedules = useMemo(() => scheduledProjects.filter(s => s.type === "custom"), [scheduledProjects]);

  const hasActiveFilters = filterClients.length > 0 || filterStatuses.length > 0;

  if (loading) return <div className="p-8 text-muted-foreground">Loading...</div>;

  return (
    <div className="flex-1 flex flex-col h-full bg-muted/30 overflow-hidden">
      <AppTopbar
        title="Reports"
        actions={
          <Button
            className="bg-coral hover:bg-coral-light text-white text-[13px] font-medium h-8 px-3.5 gap-1.5 shadow-none border-none"
            onClick={() => setWizardOpen(true)}
          >
            <Plus className="h-3.5 w-3.5" /> Generate report
          </Button>
        }
      />

      <div className="h-12 border-b border-border bg-background px-7 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-6">
          <button
            onClick={() => setActiveTab("all")}
            className={`text-[13px] font-medium h-12 flex items-center transition-colors ${
              activeTab === "all"
                ? "text-foreground border-b-2 border-coral"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All reports
          </button>
          <button
            onClick={() => setActiveTab("scheduled")}
            className={`text-[13px] font-medium h-12 flex items-center transition-colors ${
              activeTab === "scheduled"
                ? "text-foreground border-b-2 border-coral"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Scheduled
          </button>
        </div>
        {activeTab === "all" && (
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search reports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-8 pl-8 pr-3 bg-muted/50 border border-border rounded-md text-[13px] w-48 focus:outline-none focus:ring-1 focus:ring-coral/20 focus:border-coral transition-all"
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className={`h-8 border-border text-muted-foreground gap-1.5 text-[13px] font-medium ${
                    hasActiveFilters ? "border-coral text-coral" : ""
                  }`}
                >
                  <Filter className="h-3.5 w-3.5" /> Filter
                  {hasActiveFilters && (
                    <span className="ml-1 bg-coral text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                      {filterClients.length + filterStatuses.length}
                    </span>
                  )}
                  <ChevronDown className="h-3 w-3 ml-0.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel className="text-[12px] text-muted-foreground">Client</DropdownMenuLabel>
                {uniqueClients.map(client => (
                  <DropdownMenuCheckboxItem
                    key={client}
                    checked={filterClients.includes(client)}
                    onCheckedChange={(checked) => {
                      setFilterClients(prev =>
                        checked ? [...prev, client] : prev.filter(c => c !== client)
                      );
                    }}
                    className="text-[13px]"
                  >
                    {client}
                  </DropdownMenuCheckboxItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuLabel className="text-[12px] text-muted-foreground">Status</DropdownMenuLabel>
                {uniqueStatuses.map(status => (
                  <DropdownMenuCheckboxItem
                    key={status}
                    checked={filterStatuses.includes(status)}
                    onCheckedChange={(checked) => {
                      setFilterStatuses(prev =>
                        checked ? [...prev, status] : prev.filter(s => s !== status)
                      );
                    }}
                    className="text-[13px]"
                  >
                    {status}
                  </DropdownMenuCheckboxItem>
                ))}
                {hasActiveFilters && (
                  <>
                    <DropdownMenuSeparator />
                    <button
                      onClick={() => { setFilterClients([]); setFilterStatuses([]); }}
                      className="w-full text-[12px] text-coral hover:text-coral-light py-1.5 px-2 text-left"
                    >
                      Clear all filters
                    </button>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>

      <main className="flex-1 overflow-y-auto p-7">
        <div className="max-w-[1000px] mx-auto space-y-4">
          {activeTab === "all" ? (
            <>
              <div className="text-[13px] text-muted-foreground">
                Next automated report: <strong className="text-foreground">1 March 2026</strong> · auto-send enabled
              </div>

              <Card className="shadow-sm border-border overflow-hidden">
                {displayReports.length === 0 ? (
                  <div className="px-4 py-8 text-center text-[13px] text-muted-foreground">
                    No reports match your search or filters.
                  </div>
                ) : (
                  displayReports.map((r, i) => (
                    <div
                      key={r.id || i}
                      onClick={() => handleRowClick(r)}
                      className="flex items-center gap-3 px-4 py-3.5 border-b border-border last:border-b-0 hover:bg-muted/50 cursor-pointer transition-colors"
                    >
                      <div className="w-[34px] h-[34px] rounded-md bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <FileText className="h-4 w-4 text-blue-600 stroke-[1.8]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[13.5px] font-semibold text-muted-foreground truncate">{r.name}</div>
                        <div className="text-[12px] text-muted-foreground/70 mt-0.5">{r.sub}</div>
                      </div>
                      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${badgeStyles[r.status] || ""}`}>
                        {r.status}
                      </span>
                    </div>
                  ))
                )}
              </Card>
            </>
          ) : (
            <>
              <div className="text-[13px] text-muted-foreground">
                Projects with monthly auto-reports enabled. Reports are generated and sent on the configured day each month.
              </div>

              <div className="text-[12px] font-semibold text-muted-foreground uppercase tracking-wider mt-2">Monthly schedules</div>
              <Card className="shadow-sm border-border overflow-hidden">
                {monthlySchedules.length === 0 ? (
                  <div className="px-4 py-8 text-center text-[13px] text-muted-foreground">
                    No projects have monthly reports enabled yet.
                  </div>
                ) : (
                  monthlySchedules.map((p, i) => (
                    <div
                      key={`monthly-${i}`}
                      className="flex items-center gap-3 px-4 py-3.5 border-b border-border last:border-b-0"
                    >
                      <div className="w-[34px] h-[34px] rounded-md bg-green-50 flex items-center justify-center flex-shrink-0">
                        <Calendar className="h-4 w-4 text-green-600 stroke-[1.8]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[13.5px] font-semibold text-foreground truncate">{p.clientName}</div>
                        <div className="text-[12px] text-muted-foreground mt-0.5">
                          {p.label} · sends on day {p.sendDay} each month · {p.email}
                        </div>
                      </div>
                      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${
                        p.enabled ? "bg-green-50 text-green-600" : "bg-zinc-100 text-zinc-500"
                      }`}>
                        {p.enabled ? "Active" : "Paused"}
                      </span>
                    </div>
                  ))
                )}
              </Card>

              <div className="text-[12px] font-semibold text-muted-foreground uppercase tracking-wider mt-4">Custom schedules</div>
              <Card className="shadow-sm border-border overflow-hidden">
                {customSchedules.length === 0 ? (
                  <div className="px-4 py-8 text-center text-[13px] text-muted-foreground">
                    No custom scheduled reports yet.
                  </div>
                ) : (
                  customSchedules.map((p, i) => (
                    <div
                      key={`custom-${i}`}
                      className="flex items-center gap-3 px-4 py-3.5 border-b border-border last:border-b-0"
                    >
                      <div className="w-[34px] h-[34px] rounded-md bg-amber-50 flex items-center justify-center flex-shrink-0">
                        <Calendar className="h-4 w-4 text-amber-600 stroke-[1.8]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[13.5px] font-semibold text-foreground truncate">{p.clientName}</div>
                        <div className="text-[12px] text-muted-foreground mt-0.5">
                          {p.label} · sends on day {p.sendDay} each month · {p.email}
                        </div>
                      </div>
                      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${
                        p.enabled ? "bg-green-50 text-green-600" : "bg-zinc-100 text-zinc-500"
                      }`}>
                        {p.enabled ? "Active" : "Paused"}
                      </span>
                    </div>
                  ))
                )}
              </Card>
            </>
          )}
        </div>
      </main>

      <ReportGenerateWizard
        open={wizardOpen}
        onOpenChange={setWizardOpen}
        clientName="Hazel & Horn"
        clientEmail="client@hazelandhorn.com"
      />

      {selectedReport && (
        <ReportPreviewDialog
          open={previewOpen}
          onOpenChange={setPreviewOpen}
          reportName={selectedReport.name}
          clientName={selectedReport.clientName}
          reportMonth={selectedReport.month}
        />
      )}
    </div>
  );
}
