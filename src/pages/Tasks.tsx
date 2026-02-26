import { useState, useEffect } from "react";
import { AppTopbar } from "@/components/AppTopbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Plus, ChevronDown, ChevronRight, Search, Filter } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";
import { GlobalTaskRow, GlobalTaskRowHeader } from "@/components/tasks/GlobalTaskRow";
import { NotesPanel } from "@/components/project/tabs/tasks/NotesPanel";
import type { Task as LocalTask, TaskStatus, TaskSource } from "@/components/project/tabs/tasks/types";
import { sectionOrder, sectionLabels, sectionDotColors } from "@/components/project/tabs/tasks/types";

type DbTask = Tables<"tasks">;
type Project = Tables<"projects">;

type FilterTab = "open" | "blocked" | "done" | "all";

function toLocalTask(t: DbTask): LocalTask {
  return {
    id: t.id,
    title: t.title,
    status: t.status as TaskStatus,
    source: (t.source || "manual") as TaskSource,
    createdDate: new Date(t.created_at).toLocaleDateString("en-IE", { month: "short", day: "numeric" }),
    dueDate: t.due_date || "",
    notes: t.notes || "",
    overdue: t.due_date ? new Date(t.due_date) < new Date() && t.status !== "done" : false,
  };
}

export default function Tasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<LocalTask[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [taskProjectMap, setTaskProjectMap] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterTab>("open");
  const [collapsed, setCollapsed] = useState<Record<TaskStatus, boolean>>({ in_progress: false, todo: false, blocked: true, done: true });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [projectFilter, setProjectFilter] = useState<string>("all");
  const [notesTask, setNotesTask] = useState<LocalTask | null>(null);
  const [newTask, setNewTask] = useState({ title: "", source: "manual" as TaskSource, dueDate: "", notes: "", projectId: "" });
  const [autoFocusId, setAutoFocusId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      supabase.from("tasks").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
      supabase.from("projects").select("*").eq("user_id", user.id),
    ]).then(([tRes, pRes]) => {
      const dbTasks = tRes.data || [];
      const dbProjects = pRes.data || [];

      if (dbTasks.length > 0) {
        const localTasks = dbTasks.map(toLocalTask);
        const projMap: Record<string, string> = {};
        dbTasks.forEach((t) => { projMap[t.id] = t.project_id; });
        setTasks(localTasks);
        setTaskProjectMap(projMap);
      } else {
        // Fallback demo data
        const demoProjectId = "demo-bloom";
        const demoTasks: LocalTask[] = [
          { id: "d1", title: "Add schema markup to 5 product pages", status: "in_progress", source: "manual", createdDate: "Feb 19", dueDate: "2026-02-23", notes: "Product + LocalBusiness schema on main category pages", overdue: false },
          { id: "d2", title: "Fix 3 broken internal links", status: "todo", source: "audit", createdDate: "Feb 10", dueDate: "2026-02-10", notes: "Affects /flowers/seasonal, /blog/spring-2025, /delivery", overdue: true },
          { id: "d3", title: "Compress homepage images — switch to WebP", status: "todo", source: "audit", createdDate: "Feb 28", dueDate: "2026-02-28", notes: "6 images over 500KB — Core Web Vitals priority", overdue: false },
          { id: "d4", title: "Write content for /flower-delivery-dublin page", status: "todo", source: "manual", createdDate: "Mar 5", dueDate: "2026-03-05", notes: "Target: flower delivery dublin (1,600/mo, pos 18)", overdue: false },
          { id: "d5", title: "Set up canonical tags on blog", status: "done", source: "audit", createdDate: "Feb 10", dueDate: "2026-02-15", notes: "Added to all 12 posts", overdue: false },
          { id: "d6", title: "Add Open Graph tags to service pages", status: "done", source: "manual", createdDate: "Feb 12", dueDate: "2026-02-18", notes: "OG tags on all pages", overdue: false },
          { id: "d7", title: "Review blocked crawl paths", status: "blocked", source: "audit", createdDate: "Feb 14", dueDate: "2026-02-20", notes: "Waiting on dev team — emailed 14 Feb", overdue: true },
        ];
        const projMap: Record<string, string> = {};
        demoTasks.forEach((t) => { projMap[t.id] = demoProjectId; });
        setTasks(demoTasks);
        setTaskProjectMap(projMap);
        if (dbProjects.length === 0) {
          setProjects([{ id: demoProjectId, client_name: "Bloom & Wild", website_url: "https://bloomandwild.ie", client_email: "hello@bloomandwild.ie", user_id: user.id, created_at: new Date().toISOString(), monthly_report_enabled: false, report_send_day: 1, drive_folder_id: null, drive_folder_url: null, ga_property_id: null, google_access_token: null, google_refresh_token: null, google_token_expiry: null, gsc_property: null, last_audit_date: null, target_keywords: null } as Project]);
          setLoading(false);
          return;
        }
      }

      setProjects(dbProjects);
      setLoading(false);
    });
  }, [user]);

  const filteredTasks = tasks.filter((t) => {
    if (filter === "open") return t.status === "todo" || t.status === "in_progress";
    if (filter === "blocked") return t.status === "blocked";
    if (filter === "done") return t.status === "done";
    return true;
  }).filter((t) => {
    if (searchQuery) return t.title.toLowerCase().includes(searchQuery.toLowerCase());
    return true;
  }).filter((t) => {
    if (projectFilter !== "all") return taskProjectMap[t.id] === projectFilter;
    return true;
  });

  const grouped = sectionOrder.reduce((acc, status) => {
    const items = filteredTasks.filter((t) => t.status === status);
    if (items.length > 0) acc[status] = items;
    return acc;
  }, {} as Record<TaskStatus, LocalTask[]>);

  const filterCounts = {
    open: tasks.filter((t) => t.status === "todo" || t.status === "in_progress").length,
    blocked: tasks.filter((t) => t.status === "blocked").length,
    done: tasks.filter((t) => t.status === "done").length,
    all: tasks.length,
  };

  const toggleCollapse = (status: TaskStatus) => setCollapsed((prev) => ({ ...prev, [status]: !prev[status] }));

  const toggleDone = (id: string) => {
    setTasks((prev) => prev.map((t) => {
      if (t.id !== id) return t;
      return { ...t, status: (t.status === "done" ? "todo" : "done") as TaskStatus };
    }));
    const task = tasks.find((t) => t.id === id);
    toast(task?.status === "done" ? "Task reopened" : "Task complete ✓");
  };

  const changeStatus = (id: string, status: TaskStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    toast("Status updated");
  };

  const changeTitle = (id: string, title: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));
  };

  const changeDueDate = (id: string, dueDate: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, dueDate } : t)));
    toast("Due date updated");
  };

  const saveNotes = (id: string, notes: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, notes } : t)));
    toast("Notes saved");
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    toast("Task deleted");
  };

  const handleAddTask = () => {
    if (!newTask.title.trim() || !newTask.projectId) return;
    const id = crypto.randomUUID();
    const task: LocalTask = {
      id,
      title: newTask.title,
      status: "todo",
      source: newTask.source,
      createdDate: new Date().toLocaleDateString("en-IE", { month: "short", day: "numeric" }),
      dueDate: newTask.dueDate,
      notes: newTask.notes,
      overdue: false,
    };
    setTasks((prev) => [task, ...prev]);
    setTaskProjectMap((prev) => ({ ...prev, [id]: newTask.projectId }));
    setNewTask({ title: "", source: "manual", dueDate: "", notes: "", projectId: "" });
    setDialogOpen(false);
    toast("Task added");
  };

  const handleQuickAdd = (status: TaskStatus) => {
    if (projects.length === 0) {
      toast("Create a project first");
      return;
    }
    const id = crypto.randomUUID();
    const task: LocalTask = {
      id,
      title: "New task",
      status,
      source: "manual",
      createdDate: new Date().toLocaleDateString("en-IE", { month: "short", day: "numeric" }),
      dueDate: "",
      notes: "",
      overdue: false,
    };
    setTasks((prev) => [task, ...prev]);
    setTaskProjectMap((prev) => ({ ...prev, [id]: projects[0].id }));
    setCollapsed((prev) => ({ ...prev, [status]: false }));
    setAutoFocusId(id);
    setTimeout(() => setAutoFocusId(null), 500);
  };

  const getProjectName = (taskId: string) => {
    const projId = taskProjectMap[taskId];
    const proj = projects.find((p) => p.id === projId);
    return proj?.client_name || "—";
  };

  if (loading) return <div className="p-8 text-zinc-400 text-[13px]">Loading tasks…</div>;

  return (
    <div className="flex-1 flex flex-col h-full bg-zinc-50 overflow-hidden">
      <AppTopbar
        title="Tasks"
        actions={
          <Button onClick={() => setDialogOpen(true)} className="bg-coral hover:bg-coral-light text-white text-[13px] font-medium h-8 px-3.5 gap-1.5 shadow-none border-none">
            <Plus className="h-4 w-4 stroke-[2.5]" /> Add task
          </Button>
        }
      />

      <div className="px-7 py-5 flex-1 overflow-y-auto">
        <div className="max-w-[1200px] mx-auto space-y-4">
          {/* Filter bar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 bg-white border border-[#f4f4f4] rounded-lg p-0.5">
              {(["open", "blocked", "done", "all"] as FilterTab[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors flex items-center gap-1.5
                    ${filter === f ? "bg-zinc-100 text-zinc-600" : "text-zinc-400 hover:text-zinc-500"}`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                  {f !== "all" && filterCounts[f] > 0 && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center
                      ${filter === f
                        ? f === "open" ? "bg-coral text-white" : f === "blocked" ? "bg-red-500 text-white" : "bg-green-500 text-white"
                        : "bg-zinc-200 text-zinc-500"
                      }`}>
                      {filterCounts[f]}
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-8 pl-8 pr-3 bg-white border border-[#f4f4f4] rounded-md text-[13px] w-48 focus:outline-none focus:ring-1 focus:ring-coral/20 focus:border-coral transition-all"
                />
              </div>
              <Select value={projectFilter} onValueChange={setProjectFilter}>
                <SelectTrigger className="h-8 w-[160px] border-[#f4f4f4] text-[13px] bg-white">
                  <Filter className="h-3.5 w-3.5 text-zinc-400 mr-1.5" />
                  <SelectValue placeholder="All projects" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All projects</SelectItem>
                  {projects.map((p) => (
                    <SelectItem key={p.id} value={p.id}>{p.client_name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Task sections */}
          <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
            {Object.entries(grouped).length === 0 && (
              <div className="px-5 py-12 text-center text-[13px] text-zinc-400">No tasks found</div>
            )}
            {Object.entries(grouped).map(([status, items]) => {
              const s = status as TaskStatus;
              const isOpen = !collapsed[s];
              return (
                <Collapsible key={s} open={isOpen} onOpenChange={() => toggleCollapse(s)}>
                  <CollapsibleTrigger className="w-full">
                    <div className="flex items-center gap-2 px-5 py-3 border-b border-[#f4f4f4] hover:bg-zinc-50/50 cursor-pointer">
                      {isOpen ? <ChevronDown className="h-3.5 w-3.5 text-zinc-400" /> : <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />}
                      <div className={`w-2 h-2 rounded-full ${sectionDotColors[s]}`} />
                      <span className="text-[12px] font-bold tracking-wide text-zinc-500">{sectionLabels[s]}</span>
                      <span className="text-[11px] font-medium text-zinc-400">{items.length}</span>
                      {!isOpen && <span className="text-[11px] text-zinc-300 ml-1">— click to expand</span>}
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <table className="w-full border-collapse table-fixed">
                      <colgroup>
                        <col className="w-12" />
                        <col />
                        <col className="w-[148px]" />
                        <col className="w-[130px]" />
                        <col className="w-[100px]" />
                        <col className="w-[148px]" />
                        <col className="w-[50px]" />
                        <col className="w-[60px]" />
                      </colgroup>
                      <thead>
                        <GlobalTaskRowHeader />
                      </thead>
                      <tbody>
                        {items.map((task) => (
                          <GlobalTaskRow
                            key={task.id}
                            task={task}
                            projectName={getProjectName(task.id)}
                            projects={projects.map(p => ({ id: p.id, name: p.client_name }))}
                            onToggleDone={toggleDone}
                            onStatusChange={changeStatus}
                            onTitleChange={changeTitle}
                            onDueDateChange={changeDueDate}
                            onProjectChange={(id, projectId) => {
                              setTaskProjectMap(prev => ({ ...prev, [id]: projectId }));
                              toast("Project updated");
                            }}
                            onOpenNotes={setNotesTask}
                            onDelete={deleteTask}
                            autoFocus={autoFocusId === task.id}
                          />
                        ))}
                      </tbody>
                    </table>
                    <button
                      onClick={() => handleQuickAdd(s)}
                      className="w-full flex items-center gap-2 px-3.5 py-2.5 text-[13px] text-zinc-400 hover:text-coral hover:bg-zinc-50/50 transition-colors border-t border-[#f4f4f4]"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add task
                    </button>
                  </CollapsibleContent>
                </Collapsible>
              );
            })}
          </Card>

          {/* Bottom bar */}
          <div className="flex items-center justify-between text-[12px] text-zinc-400 px-1">
            <div className="flex gap-3.5">
              <span><strong className="text-zinc-600">{filterCounts.open}</strong> open</span>
              <span className="text-red-500"><strong>{tasks.filter(t => (t.status === "todo" || t.status === "in_progress") && t.overdue).length}</strong> overdue</span>
              <span className="text-red-500"><strong>{filterCounts.blocked}</strong> blocked</span>
              <span><strong className="text-zinc-600">{filterCounts.done}</strong> done</span>
            </div>
            <div className="text-[11px] text-zinc-300">Click status pill to change · Click title to edit · Click notes icon to expand</div>
          </div>
        </div>
      </div>

      {/* Notes side panel */}
      {notesTask && (
        <NotesPanel task={notesTask} onSave={saveNotes} onClose={() => setNotesTask(null)} />
      )}

      {/* Add task dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-[16px] font-semibold text-zinc-600">Add task</DialogTitle>
            <DialogDescription className="text-[13px] text-zinc-400">Create a new SEO task.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-[12px] font-medium text-zinc-500">Title</Label>
              <Input placeholder="e.g. Fix broken internal links" value={newTask.title} onChange={(e) => setNewTask((p) => ({ ...p, title: e.target.value }))} className="text-[13px] border-[#f4f4f4]" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[12px] font-medium text-zinc-500">Project</Label>
              <Select value={newTask.projectId} onValueChange={(v) => setNewTask((p) => ({ ...p, projectId: v }))}>
                <SelectTrigger className="text-[13px] border-[#f4f4f4]"><SelectValue placeholder="Select project" /></SelectTrigger>
                <SelectContent>
                  {projects.map((p) => (
                    <SelectItem key={p.id} value={p.id}>{p.client_name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[12px] font-medium text-zinc-500">Source</Label>
                <Select value={newTask.source} onValueChange={(v) => setNewTask((p) => ({ ...p, source: v as TaskSource }))}>
                  <SelectTrigger className="text-[13px] border-[#f4f4f4]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manual">Manual</SelectItem>
                    <SelectItem value="audit">From audit</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[12px] font-medium text-zinc-500">Due date</Label>
                <Input type="date" value={newTask.dueDate} onChange={(e) => setNewTask((p) => ({ ...p, dueDate: e.target.value }))} className="text-[13px] border-[#f4f4f4]" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-[12px] font-medium text-zinc-500">Notes</Label>
              <Textarea placeholder="Optional notes..." value={newTask.notes} onChange={(e) => setNewTask((p) => ({ ...p, notes: e.target.value }))} className="text-[13px] border-[#f4f4f4] min-h-[70px]" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="text-[13px] border-[#f4f4f4]">Cancel</Button>
            <Button onClick={handleAddTask} disabled={!newTask.title.trim() || !newTask.projectId} className="bg-coral hover:bg-coral-light text-white text-[13px] shadow-none">Add task</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
