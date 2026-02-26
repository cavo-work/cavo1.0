import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { TaskStatus, statusConfig } from "./types";

interface StatusPopoverProps {
  currentStatus: TaskStatus;
  onStatusChange: (status: TaskStatus) => void;
}

const allStatuses: TaskStatus[] = ["todo", "in_progress", "done", "blocked"];

export function StatusPopover({ currentStatus, onStatusChange }: StatusPopoverProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full text-[11.5px] font-semibold cursor-pointer whitespace-nowrap transition-colors ${statusConfig[currentStatus].pillClass}`}
        >
          {statusConfig[currentStatus].label}
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-[160px] p-1" align="start">
        {allStatuses.map((s) => (
          <button
            key={s}
            onClick={() => onStatusChange(s)}
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[13px] font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
          >
            <div className={`w-2.5 h-2.5 rounded-full ${statusConfig[s].dot}`} />
            {statusConfig[s].label}
          </button>
        ))}
      </PopoverContent>
    </Popover>
  );
}
