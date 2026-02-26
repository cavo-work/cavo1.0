import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { ChevronDown, ChevronRight, Plus } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { toast } from "sonner";
import { Task, TaskStatus, TaskSource, FilterTab, sectionOrder, sectionLabels, sectionDotColors } from "./tasks/types";
import { TaskRow } from "./tasks/TaskRow";
import { NotesPanel } from "./tasks/NotesPanel";

interface TasksTabProps {
  tasks: Task[];
  onTasksChange: (tasks: Task[]) => void;
}

export function TasksTab({ tasks, onTasksChange }: TasksTabProps) {
  const [filter, setFilter] = useState<FilterTab>("open");
  const [collapsed, setCollapsed] = useState<Record<TaskStatus, boolean>>({ in_progress: false, todo: false, blocked: true, done: true });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", source: "manual" as TaskSource, dueDate: "", notes: "" });
  const [notesTask, setNotesTask] = useState<Task | null>(null);
  const [autoFocusId, setAutoFocusId] = useState<string | null>(null);

  const setTasks = onTasksChange;

  const filteredTasks = tasks.filter((t) => {
    if (filter === "open") return t.status === "todo" || t.status === "in_progress";
    if (filter === "blocked") return t.status === "blocked";
    if (filter === "done") return t.status === "done";
    return true;
  });

  const grouped = sectionOrder.reduce((acc, status) => {
    const items = filteredTasks.filter((t) => t.status === status);
    if (items.length > 0) acc[status] = items;
    return acc;
  }, {} as Record<TaskStatus, Task[]>);

  const filterCounts = {
    open: tasks.filter((t) => t.status === "todo" || t.status === "in_progress").length,
    blocked: tasks.filter((t) => t.status === "blocked").length,
    done: tasks.filter((t) => t.status === "done").length,
    all: tasks.length,
  };

  const toggleCollapse = (status: TaskStatus) => setCollapsed((prev) => ({ ...prev, [status]: !prev[status] }));

  const handleAddTask = () => {
    if (!newTask.title.trim()) return;
    const task: Task = {
      id: crypto.randomUUID(),
      title: newTask.title,
      status: "todo",
      source: newTask.source,
      createdDate: new Date().toLocaleDateString("en-IE", { month: "short", day: "numeric" }),
      dueDate: newTask.dueDate,
      notes: newTask.notes,
      overdue: false,
    };
    setTasks([task, ...tasks]);
    setNewTask({ title: "", source: "manual", dueDate: "", notes: "" });
    setDialogOpen(false);
    toast("Task added");
  };

  const handleQuickAdd = (status: TaskStatus) => {
    const id = crypto.randomUUID();
    const task: Task = {
      id,
      title: "New task",
      status,
      source: "manual",
      createdDate: new Date().toLocaleDateString("en-IE", { month: "short", day: "numeric" }),
      dueDate: "",
      notes: "",
      overdue: false,
    };
    setTasks([task, ...tasks]);
    setCollapsed((prev) => ({ ...prev, [status]: false }));
    setAutoFocusId(id);
    setTimeout(() => setAutoFocusId(null), 500);
  };

  const toggleDone = (id: string) => {
    const updated = tasks.map((t) => {
      if (t.id !== id) return t;
      const newStatus = t.status === "done" ? "todo" : "done";
      return { ...t, status: newStatus as TaskStatus };
    });
    setTasks(updated);
    const task = tasks.find((t) => t.id === id);
    toast(task?.status === "done" ? "Task reopened" : "Task complete ✓");
  };

  const changeStatus = (id: string, status: TaskStatus) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status } : t)));
    toast("Status updated");
  };

  const changeTitle = (id: string, title: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, title } : t)));
  };

  const changeDueDate = (id: string, dueDate: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, dueDate } : t)));
    toast("Due date updated");
  };

  const saveNotes = (id: string, notes: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, notes } : t)));
    toast("Notes saved");
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
    toast("Task deleted");
  };

  return (
    <div className="max-w-[1200px] mx-auto space-y-4">
      {/* Filter bar + Add task */}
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
        <Button size="sm" className="h-8 bg-coral hover:bg-coral-light text-white font-medium text-[13px] shadow-none gap-1.5" onClick={() => setDialogOpen(true)}>
          <Plus className="h-3.5 w-3.5" /> Add task
        </Button>
      </div>

      {/* Task sections */}
      <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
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
                <table className="w-full border-collapse" style={{ tableLayout: "fixed" }}>
                  <colgroup>
                    <col style={{ width: 48 }} />
                    <col />
                    <col style={{ width: 140 }} />
                    <col style={{ width: 100 }} />
                    <col style={{ width: 148 }} />
                    <col style={{ width: 50 }} />
                    <col style={{ width: 50 }} />
                  </colgroup>
                  <thead>
                    <tr className="bg-zinc-50 border-b border-[#f4f4f4]">
                      <th className="h-8 px-3 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-wider" />
                      <th className="h-8 px-3 text-left text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Task</th>
                      <th className="h-8 px-3 text-left text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Status</th>
                      <th className="h-8 px-3 text-left text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Source</th>
                      <th className="h-8 px-3 text-left text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Due</th>
                      <th className="h-8 px-3 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-wider" />
                      <th className="h-8 px-3 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-wider" />
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((task) => (
                      <TaskRow
                        key={task.id}
                        task={task}
                        onToggleDone={toggleDone}
                        onStatusChange={changeStatus}
                        onTitleChange={changeTitle}
                        onDueDateChange={changeDueDate}
                        onOpenNotes={setNotesTask}
                        onDelete={deleteTask}
                        autoFocus={autoFocusId === task.id}
                      />
                    ))}
                  </tbody>
                </table>
                <button
                  onClick={() => handleQuickAdd(s)}
                  className="w-full flex items-center gap-2 px-5 py-2.5 text-[12px] text-zinc-400 hover:text-coral hover:bg-zinc-50/50 transition-colors border-t border-[#f4f4f4]"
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

      {/* Notes side panel */}
      {notesTask && (
        <NotesPanel task={notesTask} onSave={saveNotes} onClose={() => setNotesTask(null)} />
      )}

      {/* Add task dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-[16px] font-semibold text-zinc-600">Add task</DialogTitle>
            <DialogDescription className="text-[13px] text-zinc-400">Create a new SEO task for this project.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-[12px] font-medium text-zinc-500">Title</Label>
              <Input placeholder="e.g. Fix broken internal links" value={newTask.title} onChange={(e) => setNewTask((p) => ({ ...p, title: e.target.value }))} className="text-[13px] border-[#f4f4f4]" />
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
            <Button onClick={handleAddTask} className="bg-coral hover:bg-coral-light text-white text-[13px] shadow-none">Add task</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
