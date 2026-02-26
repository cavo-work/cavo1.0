import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/components/ui/use-toast";
import { Globe, User, Mail, Phone, BarChart3, Search } from "lucide-react";

interface AddProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddProjectDialog({ open, onOpenChange }: AddProjectDialogProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [clientName, setClientName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [reportEmail, setReportEmail] = useState("");
  const [gscProperty, setGscProperty] = useState("");
  const [gaPropertyId, setGaPropertyId] = useState("");

  const resetForm = () => {
    setClientName("");
    setWebsiteUrl("");
    setContactPerson("");
    setContactPhone("");
    setClientEmail("");
    setReportEmail("");
    setGscProperty("");
    setGaPropertyId("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);

    try {
      const { data, error } = await supabase.from("projects").insert({
        user_id: user.id,
        client_name: clientName.trim(),
        website_url: websiteUrl.trim(),
        client_email: clientEmail.trim(),
        contact_person_name: contactPerson.trim() || null,
        contact_phone: contactPhone.trim() || null,
        report_email: reportEmail.trim() || null,
        gsc_property: gscProperty.trim() || null,
        ga_property_id: gaPropertyId.trim() || null,
      } as any).select().single();

      if (error) throw error;

      toast({ title: "Project created", description: `${clientName} has been added.` });
      resetForm();
      onOpenChange(false);
      if (data) navigate(`/project/${data.id}`);
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] p-0 gap-0 overflow-hidden">
        <DialogHeader className="p-6 pb-4 border-b border-[#f4f4f4]">
          <DialogTitle className="text-[16px] font-semibold text-zinc-600 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-coral-bg flex items-center justify-center">
              <Globe className="h-4 w-4 text-coral" />
            </div>
            Add new project
          </DialogTitle>
          <DialogDescription className="text-[13px] text-zinc-400">
            Fill in the client details to create a new project.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="p-6 pt-5 space-y-5 max-h-[70vh] overflow-y-auto">
          {/* Client details */}
          <div className="space-y-3.5">
            <p className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wide">Client details</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[12px] text-zinc-500">Client name *</Label>
                <Input value={clientName} onChange={e => setClientName(e.target.value)} placeholder="Acme Corp" required className="h-9 text-[13px]" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[12px] text-zinc-500">Website URL *</Label>
                <Input value={websiteUrl} onChange={e => setWebsiteUrl(e.target.value)} placeholder="https://acme.com" required className="h-9 text-[13px]" />
              </div>
            </div>
          </div>

          {/* Contact info */}
          <div className="space-y-3.5">
            <p className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wide">Contact person</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[12px] text-zinc-500">Name</Label>
                <Input value={contactPerson} onChange={e => setContactPerson(e.target.value)} placeholder="John Doe" className="h-9 text-[13px]" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[12px] text-zinc-500">Phone number</Label>
                <Input value={contactPhone} onChange={e => setContactPhone(e.target.value)} placeholder="+353 1 234 5678" className="h-9 text-[13px]" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[12px] text-zinc-500">Email address *</Label>
                <Input type="email" value={clientEmail} onChange={e => setClientEmail(e.target.value)} placeholder="john@acme.com" required className="h-9 text-[13px]" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[12px] text-zinc-500">Report email</Label>
                <Input type="email" value={reportEmail} onChange={e => setReportEmail(e.target.value)} placeholder="reports@acme.com" className="h-9 text-[13px]" />
              </div>
            </div>
          </div>

          {/* Connections */}
          <div className="space-y-3.5">
            <p className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wide">Connections</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[12px] text-zinc-500 flex items-center gap-1"><Search className="h-3 w-3" /> GSC property</Label>
                <Input value={gscProperty} onChange={e => setGscProperty(e.target.value)} placeholder="sc-domain:acme.com" className="h-9 text-[13px]" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[12px] text-zinc-500 flex items-center gap-1"><BarChart3 className="h-3 w-3" /> GA4 property</Label>
                <Input value={gaPropertyId} onChange={e => setGaPropertyId(e.target.value)} placeholder="properties/123456" className="h-9 text-[13px]" />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-2 border-t border-[#f4f4f4]">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="h-9 text-[13px] px-4">
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="h-9 bg-coral hover:bg-coral-light text-white text-[13px] px-5 shadow-none">
              {loading ? "Creating…" : "Create project"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
