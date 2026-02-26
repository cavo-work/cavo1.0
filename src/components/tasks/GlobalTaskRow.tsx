import { useState, useRef, useEffect } from "react";
import { Calendar, FileText, Trash2, ChevronDown } from "lucide-react";
import { Task, TaskStatus, statusConfig } from "@/components/project/tabs/tasks/types";
import { StatusPopover } from "@/components/project/tabs/tasks/StatusPopover";

interface ProjectOption {
  id: string;
  name: string;
}

interface GlobalTaskRowProps {
  task: Task;
  projectName: string;
  projectColor?: string;
  projects?: ProjectOption[];
  onToggleDone: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onTitleChange: (id: string, title: string) => void;
  onDueDateChange: (id: string, date: string) => void;
  onProjectChange?: (id: string, projectId: string) => void;
  onOpenNotes: (task: Task) => void;
  onDelete: (id: string) => void;
  autoFocus?: boolean;
}

const PROJECT_COLORS: Record<string, { color: string; bg: string }> = {
  default: { color: "hsl(var(--primary))", bg: "hsl(var(--primary) / 0.08)" },
};

function getProjectStyle(name: string) {
  // Generate a consistent color from project name
  const colors = [
    { color: "#E8503A", bg: "#FEF0ED" },
    { color: "#2563EB", bg: "#EFF6FF" },
    { color: "#16A34A", bg: "#F0FDF4" },
    { color: "#D97706", bg: "#FFFBEB" },
    { color: "#7C3AED", bg: "#F5F3FF" },
    { color: "#0891B2", bg: "#ECFEFF" },
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

function getDueInfo(dueDate: string, status: TaskStatus) {
  if (!dueDate) return { label: "—", className: "text-zinc-400" };
  const today = new Date().toISOString().split("T")[0];
  if (status === "done") return { label: formatDate(dueDate), className: "text-zinc-400" };
  if (dueDate < today) return { label: `Overdue · ${formatDate(dueDate)}`, className: "text-red-600 bg-red-50" };
  if (dueDate === today) return { label: "Today", className: "text-amber-600 bg-amber-50" };
  const diff = Math.ceil((new Date(dueDate).getTime() - new Date(today).getTime()) / 86400000);
  if (diff <= 5) return { label: `In ${diff} days`, className: "text-blue-600" };
  return { label: formatDate(dueDate), className: "text-zinc-500" };
}

function formatDate(d: string) {
  const months = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const [, m, day] = d.split("-");
  return `${months[+m]} ${+day}`;
}

export function GlobalTaskRowHeader() {
  return (
    <tr className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider bg-zinc-50/80 border-b border-[#f4f4f4]">
      <th className="w-12 px-3.5 py-2 text-center"></th>
      <th className="py-2 px-3.5 text-left">Task</th>
      <th className="w-[148px] py-2 px-3.5 text-left">Client</th>
      <th className="w-[130px] py-2 px-3.5 text-left">Status</th>
      <th className="w-[100px] py-2 px-3.5 text-left">Source</th>
      <th className="w-[148px] py-2 px-3.5 text-left">Due date</th>
      <th className="w-[50px] py-2 px-3.5 text-center">Notes</th>
      <th className="w-[60px] py-2 px-3.5"></th>
    </tr>
  );
}

export function GlobalTaskRow({ task, projectName, projects, onToggleDone, onStatusChange, onTitleChange, onDueDateChange, onProjectChange, onOpenNotes, onDelete, autoFocus }: GlobalTaskRowProps) {
  const [editingTitle, setEditingTitle] = useState(autoFocus || false);
  const [titleValue, setTitleValue] = useState(task.title);
  const titleRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const isDone = task.status === "done";
  const isBlocked = task.status === "blocked";
  const due = getDueInfo(task.dueDate, task.status);
  const projStyle = getProjectStyle(projectName);

  useEffect(() => { setTitleValue(task.title); }, [task.title]);
  useEffect(() => {
    if (autoFocus && titleRef.current) { titleRef.current.focus(); titleRef.current.select(); }
  }, [autoFocus]);

  const saveTitle = () => {
    setEditingTitle(false);
    if (titleValue.trim() && titleValue.trim() !== task.title) {
      onTitleChange(task.id, titleValue.trim());
    } else {
      setTitleValue(task.title);
    }
  };

  return (
    <tr className={`group h-[46px] border-b border-[#f4f4f4] last:border-b-0 transition-colors hover:bg-zinc-50/70 ${isDone ? "opacity-50 hover:opacity-70" : ""} ${isBlocked ? "opacity-60 hover:opacity-75" : ""}`}>
      {/* Checkbox */}
      <td className="px-3.5 text-center">
        <div
          onClick={() => onToggleDone(task.id)}
          className={`inline-flex items-center justify-center w-4 h-4 rounded border-[1.5px] cursor-pointer transition-all
            ${isDone ? "bg-green-500 border-green-500" : "border-zinc-300 hover:border-coral hover:bg-coral/5"}`}
        >
          {isDone && (
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </div>
      </td>

      {/* Task title */}
      <td className="px-3.5">
        {editingTitle ? (
          <input
            ref={titleRef}
            value={titleValue}
            onChange={(e) => setTitleValue(e.target.value)}
            onBlur={saveTitle}
            onKeyDown={(e) => { if (e.key === "Enter") titleRef.current?.blur(); if (e.key === "Escape") { setTitleValue(task.title); setEditingTitle(false); } }}
            className={`w-full bg-white outline-2 outline-coral outline-offset-1 rounded px-1 text-[13.5px] font-medium text-zinc-900 ${isDone ? "line-through text-zinc-400" : ""}`}
          />
        ) : (
          <div
            onClick={() => setEditingTitle(true)}
            className={`text-[13.5px] font-medium cursor-text truncate ${isDone ? "text-zinc-400 line-through" : "text-zinc-700 hover:text-zinc-900"}`}
          >
            {task.title}
          </div>
        )}
      </td>

      {/* Client / Project tag */}
      <td className="px-3.5 relative">
        <div className="relative inline-flex max-w-full">
          <select
            value={projectName}
            onChange={(e) => {
              const selected = projects?.find(p => p.name === e.target.value);
              if (selected && onProjectChange) onProjectChange(task.id, selected.id);
            }}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          >
            {projects?.map(p => (
              <option key={p.id} value={p.name}>{p.name}</option>
            ))}
          </select>
          <div
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[5px] text-[12px] font-medium cursor-pointer transition-all hover:brightness-95 truncate max-w-full"
            style={{ background: projStyle.bg, color: projStyle.color }}
          >
            <svg width="7" height="7" viewBox="0 0 8 8" className="flex-shrink-0">
              <circle cx="4" cy="4" r="4" fill={projStyle.color} />
            </svg>
            <span className="truncate">{projectName}</span>
            <ChevronDown className="h-3 w-3 flex-shrink-0 opacity-0 group-hover:opacity-60 transition-opacity" />
          </div>
        </div>
      </td>

      {/* Status */}
      <td className="px-3.5">
        <StatusPopover currentStatus={task.status} onStatusChange={(s) => onStatusChange(task.id, s)} />
      </td>

      {/* Source */}
      <td className="px-3.5">
        <span className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium ${task.source === "audit" ? "bg-amber-50 text-amber-600" : "bg-zinc-100 text-zinc-500"}`}>
          {task.source === "audit" ? "From audit" : "Manual"}
        </span>
      </td>

      {/* Due date */}
      <td className="px-3.5 relative">
        <button
          onClick={() => { try { dateRef.current?.showPicker(); } catch { dateRef.current?.click(); } }}
          className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-[5px] text-[12.5px] font-medium transition-colors hover:bg-zinc-100 ${due.className}`}
        >
          <Calendar className="h-3 w-3" /> {due.label}
        </button>
        <input
          ref={dateRef}
          type="date"
          value={task.dueDate}
          onChange={(e) => onDueDateChange(task.id, e.target.value)}
          className="absolute opacity-0 pointer-events-none w-px h-px"
        />
      </td>

      {/* Notes */}
      <td className="px-3.5 text-center">
        <button
          onClick={() => onOpenNotes(task)}
          title={task.notes || "Add notes…"}
          className={`inline-flex items-center justify-center p-1 rounded transition-colors ${task.notes ? "text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100" : "text-zinc-300 hover:text-zinc-500 hover:bg-zinc-100"}`}
        >
          <FileText className="h-3.5 w-3.5" />
        </button>
      </td>

      {/* Actions */}
      <td className="px-3.5">
        <div className="flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => onDelete(task.id)} title="Delete task" className="w-[26px] h-[26px] flex items-center justify-center rounded hover:bg-zinc-200 transition-colors">
            <Trash2 className="h-[13px] w-[13px] text-zinc-500" />
          </button>
        </div>
      </td>
    </tr>
  );
}
