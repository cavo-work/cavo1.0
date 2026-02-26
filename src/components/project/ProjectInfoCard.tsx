import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/use-toast";
import { Pencil, Check, X, Globe, User, Mail, Phone } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

type Project = Tables<"projects">;

interface ProjectInfoCardProps {
  project: Project;
  onUpdate: (updated: Project) => void;
}

export function ProjectInfoCard({ project, onUpdate }: ProjectInfoCardProps) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const p = project as any;

  const [form, setForm] = useState({
    client_name: p.client_name || "",
    website_url: p.website_url || "",
    contact_person_name: p.contact_person_name || "",
    contact_phone: p.contact_phone || "",
    client_email: p.client_email || "",
    report_email: p.report_email || "",
  });

  const startEdit = () => {
    setForm({
      client_name: p.client_name || "",
      website_url: p.website_url || "",
      contact_person_name: p.contact_person_name || "",
      contact_phone: p.contact_phone || "",
      client_email: p.client_email || "",
      report_email: p.report_email || "",
    });
    setEditing(true);
  };

  const handleSave = async () => {
    if (!p.id) return;
    setSaving(true);
    try {
      const { data, error } = await supabase
        .from("projects")
        .update({
          client_name: form.client_name,
          website_url: form.website_url,
          client_email: form.client_email,
          contact_person_name: form.contact_person_name || null,
          contact_phone: form.contact_phone || null,
          report_email: form.report_email || null,
        } as any)
        .eq("id", p.id)
        .select()
        .single();
      if (error) throw error;
      if (data) onUpdate(data as Project);
      toast({ title: "Project updated" });
      setEditing(false);
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const InfoRow = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
    <div className="flex items-start gap-2.5 py-1.5">
      <Icon className="h-3.5 w-3.5 text-zinc-400 mt-0.5 shrink-0" />
      <div className="min-w-0">
        <div className="text-[11px] text-zinc-400 font-medium">{label}</div>
        <div className="text-[13px] text-zinc-600 truncate">{value || "—"}</div>
      </div>
    </div>
  );

  return (
    <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
      <div className="p-4 border-b border-[#f4f4f4] flex items-center justify-between">
        <h3 className="text-[13px] font-semibold text-zinc-500">Project details</h3>
        {!editing ? (
          <button onClick={startEdit} className="text-[12px] font-medium text-coral hover:text-coral-light flex items-center gap-1">
            <Pencil className="h-3 w-3" /> Edit
          </button>
        ) : (
          <div className="flex items-center gap-1.5">
            <Button size="sm" variant="ghost" onClick={() => setEditing(false)} className="h-7 px-2 text-[12px] text-zinc-400">
              <X className="h-3 w-3 mr-1" /> Cancel
            </Button>
            <Button size="sm" onClick={handleSave} disabled={saving} className="h-7 px-3 text-[12px] bg-coral hover:bg-coral-light text-white shadow-none">
              <Check className="h-3 w-3 mr-1" /> {saving ? "Saving…" : "Save"}
            </Button>
          </div>
        )}
      </div>

      <div className="p-4 pt-3">
        {editing ? (
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <Label className="text-[11px] text-zinc-400">Client name</Label>
              <Input value={form.client_name} onChange={e => setForm(f => ({ ...f, client_name: e.target.value }))} className="h-8 text-[13px]" />
            </div>
            <div className="space-y-1">
              <Label className="text-[11px] text-zinc-400">Website</Label>
              <Input value={form.website_url} onChange={e => setForm(f => ({ ...f, website_url: e.target.value }))} className="h-8 text-[13px]" />
            </div>
            <div className="space-y-1">
              <Label className="text-[11px] text-zinc-400">Contact person</Label>
              <Input value={form.contact_person_name} onChange={e => setForm(f => ({ ...f, contact_person_name: e.target.value }))} className="h-8 text-[13px]" />
            </div>
            <div className="space-y-1">
              <Label className="text-[11px] text-zinc-400">Phone</Label>
              <Input value={form.contact_phone} onChange={e => setForm(f => ({ ...f, contact_phone: e.target.value }))} className="h-8 text-[13px]" />
            </div>
            <div className="space-y-1">
              <Label className="text-[11px] text-zinc-400">Email</Label>
              <Input type="email" value={form.client_email} onChange={e => setForm(f => ({ ...f, client_email: e.target.value }))} className="h-8 text-[13px]" />
            </div>
            <div className="space-y-1">
              <Label className="text-[11px] text-zinc-400">Report email</Label>
              <Input type="email" value={form.report_email} onChange={e => setForm(f => ({ ...f, report_email: e.target.value }))} className="h-8 text-[13px]" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-x-6">
            <InfoRow icon={Globe} label="Client name" value={p.client_name} />
            <InfoRow icon={Globe} label="Website" value={p.website_url} />
            <InfoRow icon={User} label="Contact person" value={p.contact_person_name} />
            <InfoRow icon={Phone} label="Phone" value={p.contact_phone} />
            <InfoRow icon={Mail} label="Email" value={p.client_email} />
            <InfoRow icon={Mail} label="Report email" value={p.report_email} />
          </div>
        )}
      </div>
    </Card>
  );
}
