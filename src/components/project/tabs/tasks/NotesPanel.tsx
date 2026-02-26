import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";
import { Task } from "./types";

interface NotesPanelProps {
  task: Task | null;
  onSave: (id: string, notes: string) => void;
  onClose: () => void;
}

export function NotesPanel({ task, onSave, onClose }: NotesPanelProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (task) {
      setValue(task.notes);
      setTimeout(() => textareaRef.current?.focus(), 260);
    }
  }, [task]);

  if (!task) return null;

  return (
    <>
      {/* Scrim */}
      <div className="fixed inset-0 z-[89]" onClick={onClose} />
      {/* Panel */}
      <div className="fixed top-0 right-0 w-[360px] h-full bg-white border-l border-[#f4f4f4] shadow-[-4px_0_24px_rgba(0,0,0,0.08)] z-[90] flex flex-col animate-in slide-in-from-right duration-250">
        <div className="px-5 py-4 border-b border-[#f4f4f4] flex items-start gap-3">
          <div className="flex-1 min-w-0">
            <div className="text-[10.5px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Notes</div>
            <div className="text-[14px] font-semibold text-zinc-900 leading-snug line-clamp-2">{task.title}</div>
          </div>
          <button onClick={onClose} className="w-7 h-7 flex items-center justify-center bg-zinc-100 rounded-md hover:bg-zinc-200 transition-colors flex-shrink-0">
            <X className="h-3.5 w-3.5 text-zinc-500" />
          </button>
        </div>
        <div className="flex-1 p-5 flex flex-col gap-1.5 overflow-y-auto">
          <div className="text-[11.5px] text-zinc-400">Add context, links, or reminders for this task.</div>
          <Textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Type your notes here…"
            className="flex-1 min-h-[200px] text-[13.5px] leading-relaxed border-[#f4f4f4] focus:border-coral focus:ring-coral/10 resize-none"
          />
        </div>
        <div className="px-5 py-3.5 border-t border-[#f4f4f4] flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={onClose} className="text-[13px] border-[#f4f4f4]">Cancel</Button>
          <Button size="sm" onClick={() => { onSave(task.id, value); onClose(); }} className="bg-coral hover:bg-coral-light text-white text-[13px] shadow-none">Save notes</Button>
        </div>
      </div>
    </>
  );
}
