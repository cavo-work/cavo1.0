import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppTopbar } from "@/components/AppTopbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, ChevronRight, Globe } from "lucide-react";
import { AddProjectDialog } from "@/components/project/AddProjectDialog";
import { supabase } from "@/integrations/supabase/client";

const demoProjects = [
  { id: "bloom", name: "Bloom & Co", url: "bloomandco.ie", status: "green" as const, auditedDate: "Audited 18 Feb" },
  { id: "lumen", name: "Lumen Digital", url: "lumendigital.co.uk", status: "green" as const, auditedDate: "Audited 15 Feb" },
  { id: "korta", name: "Korta Studio", url: "kortastudio.se", status: "amber" as const, auditedDate: "Audit overdue", auditOverdue: true },
  { id: "hazel", name: "Hazel & Horn", url: "hazelandhorn.com", status: "green" as const, auditedDate: "Audited 10 Feb" },
];

type ProjectCard = { id: string; name: string; url: string; status: "green" | "amber"; auditedDate: string; auditOverdue?: boolean };

export default function Projects() {
  const navigate = useNavigate();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dbProjects, setDbProjects] = useState<ProjectCard[]>([]);

  const fetchProjects = async () => {
    const { data } = await supabase.from("projects").select("id, client_name, website_url, last_audit_date").order("created_at", { ascending: false });
    if (data) {
      setDbProjects(data.map(p => ({
        id: p.id,
        name: p.client_name,
        url: p.website_url,
        status: "green" as const,
        auditedDate: p.last_audit_date ? `Audited ${new Date(p.last_audit_date).toLocaleDateString("en-IE", { day: "numeric", month: "short" })}` : "No audit yet",
      })));
    }
  };

  useEffect(() => { fetchProjects(); }, []);

  const allProjects = [...dbProjects, ...demoProjects];

  return (
    <div className="flex-1 flex flex-col h-full bg-zinc-50 overflow-hidden">
      <AddProjectDialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) fetchProjects(); }} />
      <AppTopbar
        title="Projects"
        actions={
          <Button
            onClick={() => setDialogOpen(true)}
            className="bg-coral hover:bg-coral-light text-white text-[13px] font-medium h-[32px] px-3.5 gap-1.5 border-none shadow-none"
          >
            <Plus className="h-[14px] w-[14px] stroke-[2.5]" /> Add project
          </Button>
        }
      />

      <main className="flex-1 overflow-y-auto p-7">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {allProjects.map((p) => (
              <Card
                key={p.id}
                className="shadow-sm border-[#f4f4f4] hover:shadow-md hover:border-zinc-200 transition-all cursor-pointer"
                onClick={() => navigate(`/project/${p.id}`)}
              >
                <div className="p-[18px] px-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-[34px] h-[34px] bg-coral-bg border border-[#f4f4f4] rounded-lg flex items-center justify-center">
                        <Globe className="h-4 w-4 text-coral" />
                      </div>
                      <div>
                        <h3 className="text-[15px] font-semibold text-zinc-500 tracking-tight leading-none mb-1">{p.name}</h3>
                        <p className="text-[12px] text-zinc-400">{p.url}</p>
                      </div>
                    </div>
                    <div className={`w-2.5 h-2.5 rounded-full mt-1 ${p.status === "green" ? "bg-green" : "bg-amber-400"}`} />
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#f4f4f4]">
                    <span className={`text-[11.5px] ${p.auditOverdue ? "text-coral font-medium" : "text-zinc-400"}`}>
                      {p.auditedDate}
                    </span>
                    <button className="text-[12.5px] font-medium text-coral hover:text-coral-light transition-colors flex items-center gap-0.5">
                      Open <ChevronRight className="h-3.5 w-3.5 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}

            <div
              onClick={() => setDialogOpen(true)}
              className="group border-[1.5px] border-dashed border-zinc-200 rounded-lg bg-white flex flex-col items-center justify-center p-8 gap-2.5 cursor-pointer hover:border-coral hover:bg-coral/5 transition-all"
            >
              <div className="w-9 h-9 rounded-full bg-zinc-50 flex items-center justify-center group-hover:bg-coral/10 transition-all">
                <Plus className="h-[15px] w-[15px] stroke-zinc-400 stroke-[2] group-hover:stroke-coral" />
              </div>
              <span className="text-[13px] font-medium text-zinc-400 group-hover:text-coral">Add a new project</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
