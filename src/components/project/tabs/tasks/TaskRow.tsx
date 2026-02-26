import { useState, useRef, useEffect } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar, FileText, Trash2 } from "lucide-react";
import { Task, TaskStatus, statusConfig } from "./types";
import { StatusPopover } from "./StatusPopover";

interface TaskRowProps {
  task: Task;
  onToggleDone: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onTitleChange: (id: string, title: string) => void;
  onDueDateChange: (id: string, date: string) => void;
  onOpenNotes: (task: Task) => void;
  onDelete: (id: string) => void;
  autoFocus?: boolean;
}

function getDueInfo(dueDate: string, status: TaskStatus) {
  if (!dueDate) return { label: "—", className: "text-zinc-400" };
  const today = new Date().toISOString().split("T")[0];
  if (status === "done") {
    return { label: formatDate(dueDate), className: "text-zinc-400" };
  }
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

export function TaskRow({ task, onToggleDone, onStatusChange, onTitleChange, onDueDateChange, onOpenNotes, onDelete, autoFocus }: TaskRowProps) {
  const [editingTitle, setEditingTitle] = useState(autoFocus || false);
  const [titleValue, setTitleValue] = useState(task.title);
  const titleRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const isDone = task.status === "done";
  const isBlocked = task.status === "blocked";
  const due = getDueInfo(task.dueDate, task.status);

  useEffect(() => {
    setTitleValue(task.title);
  }, [task.title]);

  useEffect(() => {
    if (autoFocus && titleRef.current) {
      titleRef.current.focus();
      titleRef.current.select();
    }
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
    <tr className={`group border-b border-[#f4f4f4] last:border-b-0 h-[46px] hover:bg-zinc-50/70 transition-colors ${isDone ? "opacity-50 hover:opacity-70" : ""} ${isBlocked ? "opacity-60 hover:opacity-75" : ""}`}>
      {/* Checkbox */}
      <td className="text-center align-middle w-[48px]">
        <Checkbox
          checked={isDone}
          onCheckedChange={() => onToggleDone(task.id)}
          className="h-4 w-4 rounded border-zinc-300 data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
        />
      </td>

      {/* Title */}
      <td className="align-middle px-3 overflow-hidden">
        {editingTitle ? (
          <input
            ref={titleRef}
            value={titleValue}
            onChange={(e) => setTitleValue(e.target.value)}
            onBlur={saveTitle}
            onKeyDown={(e) => { if (e.key === "Enter") titleRef.current?.blur(); if (e.key === "Escape") { setTitleValue(task.title); setEditingTitle(false); } }}
            className={`w-full bg-white outline-2 outline-coral outline-offset-1 rounded px-1 text-[13px] font-medium text-zinc-900 ${isDone ? "line-through text-zinc-400" : ""}`}
          />
        ) : (
          <div
            onClick={() => setEditingTitle(true)}
            className={`text-[13px] font-medium cursor-text truncate ${isDone ? "text-zinc-400 line-through" : "text-zinc-600 hover:text-zinc-900"}`}
          >
            {task.title}
          </div>
        )}
      </td>

      {/* Status */}
      <td className="align-middle px-3">
        <StatusPopover currentStatus={task.status} onStatusChange={(s) => onStatusChange(task.id, s)} />
      </td>

      {/* Source */}
      <td className="align-middle px-3">
        <span className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap ${task.source === "audit" ? "bg-amber-50 text-amber-600" : "bg-zinc-100 text-zinc-500"}`}>
          {task.source === "audit" ? "From audit" : "Manual"}
        </span>
      </td>

      {/* Due date */}
      <td className="align-middle px-3 relative">
        <button
          onClick={() => { try { dateRef.current?.showPicker(); } catch { dateRef.current?.click(); } }}
          className={`text-[12px] font-medium flex items-center gap-1 px-2 py-1 rounded-md transition-colors hover:bg-zinc-100 whitespace-nowrap ${due.className}`}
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
      <td className="align-middle text-center">
        <button
          onClick={() => onOpenNotes(task)}
          title={task.notes || "Add notes…"}
          className={`p-1 rounded transition-colors ${task.notes ? "text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100" : "text-zinc-300 hover:text-zinc-500 hover:bg-zinc-100"}`}
        >
          <FileText className="h-3.5 w-3.5" />
        </button>
      </td>

      {/* Actions */}
      <td className="align-middle text-center">
        <div className="flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => onDelete(task.id)} title="Delete task" className="w-6 h-6 flex items-center justify-center rounded hover:bg-zinc-200 transition-colors">
            <Trash2 className="h-3.5 w-3.5 text-zinc-400" />
          </button>
        </div>
      </td>
    </tr>
  );
}
