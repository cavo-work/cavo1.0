export type TaskStatus = "todo" | "in_progress" | "blocked" | "done";
export type TaskSource = "manual" | "audit";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  source: TaskSource;
  createdDate: string;
  dueDate: string;
  notes: string;
  overdue: boolean;
}

export type FilterTab = "open" | "blocked" | "done" | "all";

export const statusConfig: Record<TaskStatus, { label: string; color: string; dot: string; pillClass: string }> = {
  in_progress: { label: "In progress", color: "text-blue-600 bg-blue-50 border border-blue-200", dot: "bg-blue-500", pillClass: "bg-blue-50 text-blue-600 hover:bg-blue-100" },
  todo: { label: "To do", color: "text-zinc-500 bg-zinc-100 border border-zinc-200", dot: "bg-zinc-400", pillClass: "bg-zinc-100 text-zinc-600 hover:bg-zinc-200" },
  blocked: { label: "Blocked", color: "text-red-600 bg-red-50 border border-red-200", dot: "bg-red-500", pillClass: "bg-red-50 text-red-600 hover:bg-red-100" },
  done: { label: "Done", color: "text-green-600 bg-green-50 border border-green-200", dot: "bg-green-500", pillClass: "bg-green-50 text-green-600 hover:bg-green-100" },
};

export const sectionOrder: TaskStatus[] = ["in_progress", "todo", "blocked", "done"];
export const sectionLabels: Record<TaskStatus, string> = {
  in_progress: "IN PROGRESS",
  todo: "TO DO",
  blocked: "BLOCKED",
  done: "DONE",
};
export const sectionDotColors: Record<TaskStatus, string> = {
  in_progress: "bg-blue-500",
  todo: "bg-zinc-400",
  blocked: "bg-red-500",
  done: "bg-green-500",
};

export const initialTasks: Task[] = [
  { id: "1", title: "Add schema markup to 5 product pages", status: "in_progress", source: "manual", createdDate: "Feb 19", dueDate: "2026-02-23", notes: "Product + LocalBusiness schema on main category pages", overdue: false },
  { id: "2", title: "Fix 3 broken internal links", status: "todo", source: "audit", createdDate: "Feb 10", dueDate: "2026-02-10", notes: "Affects /flowers/seasonal, /blog/spring-2025, /delivery", overdue: true },
  { id: "3", title: "Compress homepage images — switch to WebP", status: "todo", source: "audit", createdDate: "Feb 28", dueDate: "2026-02-28", notes: "6 images over 500KB — Core Web Vitals priority", overdue: false },
  { id: "4", title: "Write content for /flower-delivery-dublin page", status: "todo", source: "manual", createdDate: "Mar 5", dueDate: "2026-03-05", notes: "Target: flower delivery dublin (1,600/mo, pos 18)", overdue: false },
  { id: "5", title: "Set up canonical tags on blog", status: "done", source: "audit", createdDate: "Feb 10", dueDate: "2026-02-15", notes: "Added to all 12 posts", overdue: false },
  { id: "6", title: "Add Open Graph tags to service pages", status: "done", source: "manual", createdDate: "Feb 12", dueDate: "2026-02-18", notes: "OG tags on all pages", overdue: false },
  { id: "7", title: "Review blocked crawl paths", status: "blocked", source: "audit", createdDate: "Feb 14", dueDate: "2026-02-20", notes: "Waiting on dev team — emailed 14 Feb", overdue: true },
];
