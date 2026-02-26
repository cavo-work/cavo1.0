import { Card } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import type { Task } from "./tasks/types";

interface AuditIssue {
  title: string;
  body: string;
  fix: string;
  taskTitle: string;
}

interface AuditGroup {
  severity: string;
  count: number;
  dotColor: string;
  pillBg: string;
  pillText: string;
  issues: AuditIssue[];
}

const auditGroups: AuditGroup[] = [
  {
    severity: "Critical",
    count: 3,
    dotColor: "bg-red-500",
    pillBg: "bg-red-50",
    pillText: "text-red-600",
    issues: [
      {
        title: "3 broken internal links found",
        body: "Pages linking to URLs that return a 404 error. Broken links hurt crawlability and user experience, and can cause link equity to be lost.",
        fix: "Update or remove the broken links. Affected pages: /flowers/seasonal, /blog/spring-2025, /delivery.",
        taskTitle: "Fix 3 broken internal links",
      },
      {
        title: "Missing meta description on 4 pages",
        body: "These pages have no meta description. Search engines may auto-generate one, often producing poor results that reduce click-through rate.",
        fix: "Write unique meta descriptions (under 160 characters) for: /flowers/birthday, /flowers/sympathy, /faq, /contact.",
        taskTitle: "Add missing meta descriptions",
      },
      {
        title: "Homepage images not compressed",
        body: "6 images on the homepage are over 500KB. Large images slow page load time, directly affecting Core Web Vitals and Google ranking.",
        fix: "Compress images using WebP format and serve at correct display dimensions. Consider lazy loading below-the-fold images.",
        taskTitle: "Compress homepage images",
      },
    ],
  },
  {
    severity: "Warnings",
    count: 8,
    dotColor: "bg-amber-500",
    pillBg: "bg-amber-50",
    pillText: "text-amber-600",
    issues: [
      {
        title: "Title tags too long on 3 pages",
        body: "Title tags over 60 characters are truncated in search results, which reduces click-through rate and clarity.",
        fix: "Shorten title tags to under 60 characters. Keep primary keyword near the start.",
        taskTitle: "Fix long title tags",
      },
      {
        title: "No structured data on product pages",
        body: "Product and service pages lack schema markup. Adding it can unlock rich results in Google, improving visibility.",
        fix: "Add Product or LocalBusiness schema to the 5 main category pages using JSON-LD.",
        taskTitle: "Add structured data to product pages",
      },
    ],
  },
];

interface AuditTabProps {
  onCreateTask: (title: string, notes: string) => void;
}

export function AuditTab({ onCreateTask }: AuditTabProps) {
  const handleCreateTask = (issue: AuditIssue) => {
    onCreateTask(issue.taskTitle, `Fix: ${issue.fix}`);
    toast.success(`Task created: ${issue.taskTitle}`);
  };

  return (
    <div className="max-w-[1200px] mx-auto space-y-5">
      {auditGroups.map((group) => (
        <div key={group.severity} className="space-y-2.5">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-semibold ${group.pillBg} ${group.pillText}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${group.dotColor}`} />
              {group.severity} — {group.count} issues
            </span>
          </div>

          {group.issues.map((issue, i) => (
            <Card key={i} className="shadow-sm border-[#f4f4f4] p-4 px-[18px]">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[13.5px] font-semibold text-zinc-500">
                  {issue.title}
                </span>
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${group.pillBg} ${group.pillText}`}
                >
                  {group.severity === "Warnings" ? "Warning" : group.severity}
                </span>
              </div>
              <p className="text-[13px] text-zinc-400 leading-relaxed mb-2.5">
                {issue.body}
              </p>
              <div className="text-[12.5px] text-zinc-400 bg-zinc-50 rounded-[5px] p-2.5 pl-3 border-l-[3px] border-zinc-300 mb-2.5">
                <strong className="text-zinc-500">Fix:</strong> {issue.fix}
              </div>
              <button
                onClick={() => handleCreateTask(issue)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-coral bg-coral-bg border border-[#FAD0C8] rounded-[5px] cursor-pointer transition-all hover:bg-coral hover:text-white"
              >
                <Plus className="h-[11px] w-[11px]" />
                Create task
              </button>
            </Card>
          ))}
        </div>
      ))}
    </div>
  );
}
