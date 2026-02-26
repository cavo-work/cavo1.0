import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { AppTopbar } from "@/components/AppTopbar";
import { Button } from "@/components/ui/button";
import { 
  Globe, 
  BarChart3, 
  LineChart, 
  Key, 
  ShieldAlert, 
  CheckSquare, 
  MessageSquare, 
  FileText, 
  HardDrive,
} from "lucide-react";
import { GoogleConnectButton } from "@/components/project/GoogleConnectButton";
import { supabase } from "@/integrations/supabase/client";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ProjectOverview } from "@/components/project/ProjectOverview";
import { GscDataTab } from "@/components/project/tabs/GscDataTab";
import { Ga4DataTab } from "@/components/project/tabs/Ga4DataTab";
import { KeywordsTab } from "@/components/project/tabs/KeywordsTab";
import { AuditTab } from "@/components/project/tabs/AuditTab";
import { TasksTab } from "@/components/project/tabs/TasksTab";
import { AiAssistantTab } from "@/components/project/tabs/AiAssistantTab";
import { ReportsTab } from "@/components/project/tabs/ReportsTab";
import { DriveTab } from "@/components/project/tabs/DriveTab";
import type { Tables } from "@/integrations/supabase/types";
import { Task, initialTasks } from "@/components/project/tabs/tasks/types";

type Project = Tables<"projects">;

/* Sample projects for demo/preview when no DB record exists */
const sampleProjects: Record<string, { client_name: string; website_url: string; drive_folder_url: string | null }> = {
  bloom: { client_name: "Bloom & Co", website_url: "bloomandco.ie", drive_folder_url: "https://drive.google.com/drive/folders/example-bloom" },
  lumen: { client_name: "Lumen Digital", website_url: "lumendigital.co.uk", drive_folder_url: "https://drive.google.com/drive/folders/example-lumen" },
  korta: { client_name: "Korta Studio", website_url: "kortastudio.se", drive_folder_url: "https://drive.google.com/drive/folders/example-korta" },
  hazel: { client_name: "Hazel & Horn", website_url: "hazelandhorn.com", drive_folder_url: null },
};

const baseTabs = [
  { id: "overview", label: "Overview", icon: Globe },
  { id: "gsc-data", label: "GSC Data", icon: BarChart3 },
  { id: "ga4-data", label: "GA4 Data", icon: LineChart },
  { id: "keywords", label: "Keywords", icon: Key },
  { id: "audit", label: "Audit", icon: ShieldAlert },
  { id: "tasks", label: "Tasks", icon: CheckSquare },
  { id: "ai-assistant", label: "AI Assistant", icon: MessageSquare },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "drive", label: "Drive", icon: HardDrive },
];

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const initialTab = searchParams.get("tab") || "overview";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [openReportWizard, setOpenReportWizard] = useState(false);




  const handleCreateTaskFromAudit = useCallback((title: string, notes: string) => {
    const task: Task = {
      id: crypto.randomUUID(),
      title,
      status: "todo",
      source: "audit",
      createdDate: new Date().toLocaleDateString("en-IE", { month: "short", day: "numeric" }),
      dueDate: "",
      notes,
      overdue: false,
    };
    setTasks((prev) => [task, ...prev]);
  }, []);

  useEffect(() => {
    if (!id) return;
    // Check if id is a valid UUID format
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
    if (isUuid) {
      supabase
        .from("projects")
        .select("*")
        .eq("id", id)
        .maybeSingle()
        .then(({ data }) => {
          setProject(data);
          setLoading(false);
        });
    } else {
      // Use sample data for demo slugs
      const sample = sampleProjects[id];
      if (sample) {
        setProject({ client_name: sample.client_name, website_url: sample.website_url, drive_folder_url: sample.drive_folder_url } as Project);
      }
      setLoading(false);
    }
  }, [id]);

  if (loading) return <div className="p-8 text-zinc-400">Loading...</div>;
  if (!project) return <div className="p-8 text-zinc-400">Project not found</div>;

  return (
    <div className="flex-1 flex flex-col h-full bg-zinc-50 overflow-hidden">
      <AppTopbar 
        title={
          <div className="flex items-center gap-2">
            <span className="text-zinc-400 cursor-pointer hover:text-zinc-500 font-medium" onClick={() => navigate("/dashboard")}>Dashboard</span>
            <span className="text-zinc-300">/</span>
            <span className="text-zinc-500 font-semibold">{project.client_name}</span>
          </div>
        }
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-8 border-[#f4f4f4] text-zinc-500 font-medium text-[13px] hover:bg-zinc-50">
              Run audit
            </Button>
            <Button size="sm" className="h-8 bg-coral hover:bg-coral-light text-white font-medium text-[13px] shadow-none"
              onClick={() => { setActiveTab("reports"); setOpenReportWizard(true); }}>
              Generate report
            </Button>
          </div>
        }
      />

      {/* Project header + tabs */}
      <div className="bg-white border-b border-[#f4f4f4]">
        <div className="px-7 pt-5 pb-0">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-[38px] h-[38px] bg-coral-bg border border-[#f4f4f4] rounded-lg flex items-center justify-center text-coral">
              <Globe className="h-[18px] w-[18px] stroke-[1.8]" />
            </div>
            <div>
              <h2 className="text-[18px] font-bold text-zinc-500 tracking-tight leading-none mb-0.5">{project.client_name}</h2>
              <p className="text-[13px] text-zinc-400">{project.website_url}</p>
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <div className="bg-green-50 text-green-600 text-[11px] font-medium px-2.5 py-1 rounded-full flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" /> GSC connected
              </div>
              <div className="bg-green-50 text-green-600 text-[11px] font-medium px-2.5 py-1 rounded-full flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" /> GA4 connected
              </div>
              <GoogleConnectButton />
              <div className="bg-zinc-100 text-zinc-500 text-[11px] font-medium px-2.5 py-1 rounded-full">
                Audited 18 Feb
              </div>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="px-7">
            <TabsList className="bg-transparent h-auto p-0 flex gap-0 border-none justify-start overflow-x-auto">
              {baseTabs.map(tab => {
                const openTaskCount = tasks.filter(t => t.status === "todo" || t.status === "in_progress").length;
                const count = tab.id === "audit" ? 11 : tab.id === "tasks" ? openTaskCount : undefined;
                return (
                <TabsTrigger 
                  key={tab.id}
                  value={tab.id}
                  className="px-4 py-2.5 text-[13px] font-medium text-zinc-400 rounded-none border-b-2 border-transparent data-[state=active]:border-coral data-[state=active]:text-coral data-[state=active]:bg-transparent data-[state=active]:shadow-none hover:text-zinc-500 transition-all gap-1.5"
                >
                  <tab.icon className="h-3.5 w-3.5" />
                  {tab.label}
                  {count != null && count > 0 && (
                    <span className="text-[10px] font-bold bg-zinc-100 text-zinc-400 px-1.5 py-0.5 rounded-full ml-0.5 data-[state=active]:bg-coral-bg data-[state=active]:text-coral">
                      {count}
                    </span>
                  )}
                </TabsTrigger>
                );
              })}
            </TabsList>
          </div>

          <div className="h-[calc(100vh-210px)] overflow-y-auto p-7 bg-zinc-50">
            <TabsContent value="overview" className="mt-0"><ProjectOverview onNavigateTab={setActiveTab} project={project} onProjectUpdate={setProject} /></TabsContent>
            <TabsContent value="gsc-data" className="mt-0"><GscDataTab /></TabsContent>
            <TabsContent value="ga4-data" className="mt-0"><Ga4DataTab /></TabsContent>
            <TabsContent value="keywords" className="mt-0"><KeywordsTab /></TabsContent>
            <TabsContent value="audit" className="mt-0"><AuditTab onCreateTask={handleCreateTaskFromAudit} /></TabsContent>
            <TabsContent value="tasks" className="mt-0"><TasksTab tasks={tasks} onTasksChange={setTasks} /></TabsContent>
            <TabsContent value="ai-assistant" className="mt-0"><AiAssistantTab /></TabsContent>
            <TabsContent value="reports" className="mt-0"><ReportsTab openWizard={openReportWizard} onWizardOpened={() => setOpenReportWizard(false)} /></TabsContent>
            <TabsContent value="drive" className="mt-0"><DriveTab projectId={id} driveFolderUrl={project.drive_folder_url} /></TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
