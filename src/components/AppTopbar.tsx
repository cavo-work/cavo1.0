import { Bell } from "lucide-react";

interface AppTopbarProps {
  title: React.ReactNode;
  actions?: React.ReactNode;
}

export function AppTopbar({ title, actions }: AppTopbarProps) {
  return (
    <header className="h-14 border-b border-[#f4f4f4] bg-white flex items-center justify-between px-7 shrink-0">
      <div className="text-[15px] font-semibold text-zinc-500 tracking-[-0.02em]">{title}</div>
      <div className="flex items-center gap-2.5">
        {actions}
        <button className="w-8 h-8 flex items-center justify-center rounded-sm border hover:bg-zinc-50 transition-all group border-zinc-50 text-primary">
          <Bell className="h-[15px] w-[15px] stroke-zinc-400 group-hover:stroke-zinc-600 stroke-[1.8]" />
        </button>
      </div>
    </header>);

}