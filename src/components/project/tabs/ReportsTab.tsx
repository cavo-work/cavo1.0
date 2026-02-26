import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Plus } from "lucide-react";
import { ReportGenerateWizard } from "./reports/ReportGenerateWizard";
import { ReportPreviewDialog } from "./reports/ReportPreviewDialog";

interface ReportsTabProps {
  openWizard?: boolean;
  onWizardOpened?: () => void;
}

const reports = [
  { name: "Hazel & Horn — January 2026", sub: "Sent 19 Feb · client@hazelandhorn.com · PDF attached", status: "Opened" },
  { name: "Hazel & Horn — December 2025", sub: "Sent 2 Jan · client@hazelandhorn.com · PDF attached", status: "Delivered" },
  { name: "Hazel & Horn — November 2025", sub: "Sent 1 Dec · client@hazelandhorn.com · PDF attached", status: "Delivered" },
];

const badgeStyles: Record<string, string> = {
  Opened: "bg-blue-50 text-blue-600",
  Delivered: "bg-green-50 text-green-600",
  Draft: "bg-zinc-100 text-zinc-500",
};

export function ReportsTab({ openWizard = false, onWizardOpened }: ReportsTabProps) {
  const [wizardOpen, setWizardOpen] = useState(false);

  useEffect(() => {
    if (openWizard) {
      setWizardOpen(true);
      onWizardOpened?.();
    }
  }, [openWizard, onWizardOpened]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<typeof reports[0] | null>(null);

  const handleRowClick = (report: typeof reports[0]) => {
    setSelectedReport(report);
    setPreviewOpen(true);
  };

  return (
    <div className="max-w-[1200px] mx-auto space-y-4">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div className="text-[13px] text-zinc-500">
          Next automated report: <strong className="text-zinc-700">1 March 2026</strong> · auto-send enabled
        </div>
        <Button size="sm" className="h-8 bg-coral hover:bg-coral-light text-white font-medium text-[13px] shadow-none gap-1.5"
          onClick={() => setWizardOpen(true)}>
          <Plus className="h-3.5 w-3.5" /> Generate report
        </Button>
      </div>

      {/* Report list */}
      <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
        {reports.map((r, i) => (
          <div
            key={i}
            onClick={() => handleRowClick(r)}
            className="flex items-center gap-3 px-4 py-3.5 border-b border-[#f4f4f4] last:border-b-0 hover:bg-zinc-50 cursor-pointer transition-colors"
          >
            <div className="w-[34px] h-[34px] rounded-md bg-blue-50 flex items-center justify-center flex-shrink-0">
              <FileText className="h-4 w-4 text-blue-600 stroke-[1.8]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13.5px] font-semibold text-zinc-500 truncate">{r.name}</div>
              <div className="text-[12px] text-zinc-400 mt-0.5">{r.sub}</div>
            </div>
            <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${badgeStyles[r.status] || ""}`}>
              {r.status}
            </span>
          </div>
        ))}
      </Card>

      {/* Generate Wizard */}
      <ReportGenerateWizard
        open={wizardOpen}
        onOpenChange={setWizardOpen}
        clientName="Hazel & Horn"
        clientEmail="client@hazelandhorn.com"
      />

      {/* Preview Dialog */}
      {selectedReport && (
        <ReportPreviewDialog
          open={previewOpen}
          onOpenChange={setPreviewOpen}
          reportName={selectedReport.name}
          clientName="Hazel & Horn"
        />
      )}
    </div>
  );
}
