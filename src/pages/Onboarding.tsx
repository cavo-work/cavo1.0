import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CavoLogo } from "@/components/CavoLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { ArrowRight, ArrowLeft, Check, Globe, Search, BarChart3, Sparkles } from "lucide-react";

const STEPS = ["Welcome", "Create project", "Connect Google", "Select properties"];

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`h-2 rounded-full transition-all ${
            i === current
              ? "w-8 bg-primary"
              : i < current
              ? "w-2 bg-primary/40"
              : "w-2 bg-border"
          }`}
        />
      ))}
    </div>
  );
}

// Step 1: Welcome
function WelcomeStep({ onNext }: { onNext: () => void }) {
  const { user } = useAuth();
  const name = user?.user_metadata?.full_name?.split(" ")[0] || "there";

  return (
    <div className="text-center max-w-md mx-auto">
      <div className="mx-auto mb-6 h-16 w-16 rounded-2xl bg-accent flex items-center justify-center">
        <Sparkles className="h-8 w-8 text-primary" />
      </div>
      <h1 className="text-2xl font-bold text-foreground mb-2">Welcome, {name}!</h1>
      <p className="text-muted-foreground mb-8 leading-relaxed">
        Let's get your first SEO project set up. It only takes a couple of minutes — we'll walk you through connecting your data sources so you can start tracking performance right away.
      </p>
      <Button onClick={onNext} className="bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 rounded-input">
        Get started <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
}

// Step 2: Create project
function CreateProjectStep({
  onNext,
  onBack,
}: {
  onNext: (data: { clientName: string; websiteUrl: string; clientEmail: string }) => void;
  onBack: () => void;
}) {
  const [clientName, setClientName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [clientEmail, setClientEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext({ clientName, websiteUrl, clientEmail });
  };

  return (
    <div className="max-w-md mx-auto w-full">
      <div className="mx-auto mb-6 h-16 w-16 rounded-2xl bg-accent flex items-center justify-center">
        <Globe className="h-8 w-8 text-primary" />
      </div>
      <h1 className="text-2xl font-bold text-foreground mb-2 text-center">Create your first project</h1>
      <p className="text-muted-foreground mb-8 text-center">
        Add the client details for the website you want to track.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="clientName">Client / project name</Label>
          <Input
            id="clientName"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="Acme Corp"
            required
            className="rounded-input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="websiteUrl">Website URL</Label>
          <Input
            id="websiteUrl"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            placeholder="https://acme.com"
            required
            type="url"
            className="rounded-input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="clientEmail">Client email</Label>
          <Input
            id="clientEmail"
            type="email"
            value={clientEmail}
            onChange={(e) => setClientEmail(e.target.value)}
            placeholder="client@acme.com"
            required
            className="rounded-input"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onBack} className="rounded-input h-11">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>
          <Button type="submit" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-input">
            Continue <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}

// Step 3: Connect Google (mock)
function ConnectGoogleStep({ onNext, onBack }: { onNext: (connected: boolean) => void; onBack: () => void }) {
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const handleConnect = () => {
    setConnecting(true);
    setTimeout(() => {
      setConnected(true);
      setConnecting(false);
      toast({ title: "Google connected", description: "Search Console and Analytics access granted (demo)." });
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto text-center">
      <div className="mx-auto mb-6 h-16 w-16 rounded-2xl bg-accent flex items-center justify-center">
        <Search className="h-8 w-8 text-primary" />
      </div>
      <h1 className="text-2xl font-bold text-foreground mb-2">Connect Google</h1>
      <p className="text-muted-foreground mb-8 leading-relaxed">
        Link your Google account to pull data from Search Console and Analytics. This lets Cavo generate accurate reports automatically.
      </p>

      <div className="bg-muted/50 border border-border rounded-card p-6 mb-6">
        <div className="flex items-center justify-center gap-3 mb-4">
          <svg className="h-6 w-6" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          <span className="font-medium text-foreground">Google Account</span>
          {connected && <Check className="h-5 w-5 text-green-600" />}
        </div>
        {connected ? (
          <div className="text-sm text-green-700 bg-green-50 rounded-input px-4 py-2.5">
            ✓ Connected as demo@example.com
          </div>
        ) : (
          <Button
            variant="outline"
            className="w-full h-11 rounded-input"
            disabled={connecting}
            onClick={handleConnect}
          >
            {connecting ? (
              <>
                <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full mr-2" />
                Connecting…
              </>
            ) : (
              "Connect Google account"
            )}
          </Button>
        )}
        <p className="text-xs text-muted-foreground mt-3">
          We request read-only access to Search Console and Analytics.
        </p>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="rounded-input h-11">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button onClick={() => onNext(connected)} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-input">
          {connected ? "Continue" : "Skip for now"} <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

// Step 4: Select properties (mock)
function SelectPropertiesStep({
  onFinish,
  onBack,
  loading,
  googleConnected,
}: {
  onFinish: (gsc: string | null, ga: string | null) => void;
  onBack: () => void;
  loading: boolean;
  googleConnected: boolean;
}) {
  const [selectedGsc, setSelectedGsc] = useState<string | null>(null);
  const [selectedGa, setSelectedGa] = useState<string | null>(null);

  const mockGscProperties = ["sc-domain:acme.com", "sc-domain:blog.acme.com"];
  const mockGaProperties = [
    { id: "properties/123456", name: "Acme Corp - GA4" },
    { id: "properties/789012", name: "Acme Blog - GA4" },
  ];

  return (
    <div className="max-w-md mx-auto text-center">
      <div className="mx-auto mb-6 h-16 w-16 rounded-2xl bg-accent flex items-center justify-center">
        <BarChart3 className="h-8 w-8 text-primary" />
      </div>
      <h1 className="text-2xl font-bold text-foreground mb-2">Select properties</h1>
      <p className="text-muted-foreground mb-8 leading-relaxed">
        Choose which Search Console and Analytics properties to link to this project.
      </p>

      <div className="bg-muted/50 border border-border rounded-card p-6 mb-6 text-left space-y-3">
        {/* GSC Property */}
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">Search Console</p>
          {googleConnected ? (
            <div className="space-y-2">
              {mockGscProperties.map((prop) => (
                <button
                  key={prop}
                  type="button"
                  onClick={() => setSelectedGsc(selectedGsc === prop ? null : prop)}
                  className={`w-full flex items-center gap-3 p-3 rounded-md border transition-colors text-left ${
                    selectedGsc === prop
                      ? "border-primary bg-accent"
                      : "border-border bg-card hover:border-muted-foreground/30"
                  }`}
                >
                  <div className="h-8 w-8 rounded bg-accent flex items-center justify-center shrink-0">
                    <Search className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{prop}</span>
                  {selectedGsc === prop && <Check className="h-4 w-4 text-primary ml-auto" />}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-3 p-3 rounded-md border border-border bg-card">
              <div className="h-8 w-8 rounded bg-accent flex items-center justify-center">
                <Search className="h-4 w-4 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">Connect Google first to see properties</p>
            </div>
          )}
        </div>

        {/* GA Property */}
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">Analytics (GA4)</p>
          {googleConnected ? (
            <div className="space-y-2">
              {mockGaProperties.map((prop) => (
                <button
                  key={prop.id}
                  type="button"
                  onClick={() => setSelectedGa(selectedGa === prop.id ? null : prop.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-md border transition-colors text-left ${
                    selectedGa === prop.id
                      ? "border-primary bg-accent"
                      : "border-border bg-card hover:border-muted-foreground/30"
                  }`}
                >
                  <div className="h-8 w-8 rounded bg-accent flex items-center justify-center shrink-0">
                    <BarChart3 className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{prop.name}</span>
                  {selectedGa === prop.id && <Check className="h-4 w-4 text-primary ml-auto" />}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-3 p-3 rounded-md border border-border bg-card">
              <div className="h-8 w-8 rounded bg-accent flex items-center justify-center">
                <BarChart3 className="h-4 w-4 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">Connect Google first to see properties</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="rounded-input h-11">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button
          onClick={() => onFinish(selectedGsc, selectedGa)}
          disabled={loading}
          className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-input"
        >
          {loading ? "Setting up…" : "Finish setup"} <Check className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [projectData, setProjectData] = useState<{
    clientName: string;
    websiteUrl: string;
    clientEmail: string;
  } | null>(null);
  const [googleConnected, setGoogleConnected] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleFinish = async (gscProperty: string | null, gaProperty: string | null) => {
    if (!user) return;
    setLoading(true);

    try {
      // Create the project
      if (projectData) {
        const { error: projectError } = await supabase.from("projects").insert({
          user_id: user.id,
          client_name: projectData.clientName,
          website_url: projectData.websiteUrl,
          client_email: projectData.clientEmail,
          ...(gscProperty ? { gsc_property: gscProperty } : {}),
          ...(gaProperty ? { ga_property_id: gaProperty } : {}),
        });
        if (projectError) throw projectError;
      }

      // Mark onboarding complete
      const { error: userError } = await supabase
        .from("users")
        .update({ onboarding_complete: true })
        .eq("id", user.id);
      if (userError) throw userError;

      toast({ title: "You're all set!", description: "Your project has been created." });
      navigate("/dashboard", { replace: true });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Topbar */}
      <header className="h-14 border-b border-border flex items-center justify-between px-6">
        <CavoLogo />
        <StepIndicator current={step} total={STEPS.length} />
        <p className="text-xs text-muted-foreground">
          Step {step + 1} of {STEPS.length}
        </p>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        {step === 0 && <WelcomeStep onNext={() => setStep(1)} />}
        {step === 1 && (
          <CreateProjectStep
            onBack={() => setStep(0)}
            onNext={(data) => {
              setProjectData(data);
              setStep(2);
            }}
          />
        )}
        {step === 2 && (
          <ConnectGoogleStep
            onBack={() => setStep(1)}
            onNext={(connected) => {
              setGoogleConnected(connected);
              setStep(3);
            }}
          />
        )}
        {step === 3 && (
          <SelectPropertiesStep
            onBack={() => setStep(2)}
            onFinish={handleFinish}
            loading={loading}
            googleConnected={googleConnected}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-4 px-6 flex items-center justify-between text-xs text-muted-foreground">
        <CavoLogo />
        <span>© 2026 Cavo · cavo.work</span>
      </footer>
    </div>
  );
}

