import { useState, useEffect, useMemo } from "react";
import { useNavigate, Navigate, Link, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { useToast } from "@/components/ui/use-toast";
import { useAuth } from "@/contexts/AuthContext";

function PasswordStrength({ password }: { password: string }) {
  const { score, label, color } = useMemo(() => {
    let s = 0;
    if (password.length >= 8) s++;
    if (/[A-Z]/.test(password)) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    const colors = ["#E8503A", "#F97316", "#EAB308", "#16A34A"];
    const labels = ["Weak", "Fair", "Good", "Strong"];
    return { score: s, label: password.length > 0 ? labels[s - 1] || "" : "", color: s > 0 ? colors[s - 1] : "hsl(var(--zinc-200))" };
  }, [password]);

  if (!password) return null;
  return (
    <div className="mt-[6px] flex gap-1 items-center">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex-1 h-[3px] rounded-sm transition-colors" style={{ background: i < score ? color : "hsl(var(--zinc-200))" }} />
      ))}
      <span className="text-[11px] ml-1 whitespace-nowrap" style={{ color }}>{label}</span>
    </div>
  );
}

export default function Login() {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") === "signup" ? "signup" : "login";
  const [tab, setTab] = useState<"login" | "signup">(initialTab);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    const t = searchParams.get("tab");
    if (t === "signup" || t === "login") setTab(t);
  }, [searchParams]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50">
        <div className="animate-spin h-6 w-6 border-2 border-coral border-t-transparent rounded-full" />
      </div>
    );
  }

  if (user) return <Navigate to="/dashboard" replace />;

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (tab === "signup") {
        const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName } } });
        if (error) throw error;
        toast({ title: "Account created!", description: "Please check your email to verify your account." });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate("/dashboard");
      }
    } catch (error: any) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const { error } = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
      if (error) throw error;
    } catch (error: any) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    }
  };

  const GoogleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col font-sans">
      {/* NAV */}
      <nav className="bg-white border-b border-zinc-200 h-[58px] flex items-center justify-between shrink-0" style={{ padding: "0 max(24px, calc((100vw - 1080px)/2))" }}>
        <Link to="/" className="text-[18px] font-bold tracking-[-0.5px] text-zinc-950 no-underline">cav<span className="text-coral">o</span></Link>
        <span className="text-[13px] text-zinc-400">
          {tab === "login" ? "No account? " : "Already have an account? "}
          <button type="button" onClick={() => setTab(tab === "login" ? "signup" : "login")} className="text-coral font-medium hover:underline bg-transparent border-none cursor-pointer text-[13px]">
            {tab === "login" ? "Start your free trial" : "Log in"}
          </button>
        </span>
      </nav>

      {/* BODY */}
      <main className="flex-1 flex items-center justify-center" style={{ padding: "48px 24px" }}>
        <div className="bg-white border border-zinc-200 rounded-[14px] w-full max-w-[420px]" style={{ boxShadow: "0 12px 40px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.05)", padding: "44px 40px" }}>
          {/* TABS */}
          <div className="flex gap-0 mb-7 border-b border-zinc-200">
            {(["login", "signup"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`flex-1 py-[10px] text-center text-[14px] font-medium cursor-pointer -mb-[1px] border-b-2 transition-all bg-transparent border-x-0 border-t-0 ${tab === t ? "text-coral border-b-coral" : "text-zinc-400 border-b-transparent hover:text-zinc-700"}`}>
                {t === "login" ? "Log in" : "Create account"}
              </button>
            ))}
          </div>

          {/* LOGIN PANEL */}
          {tab === "login" && (
            <div>
              <button type="button" onClick={handleGoogleLogin} className="w-full py-[10px] px-4 flex items-center justify-center gap-[10px] bg-white border border-zinc-300 rounded-lg cursor-pointer text-[14px] font-medium text-zinc-700 transition-all hover:border-zinc-500 hover:text-zinc-950 hover:bg-zinc-50 mb-[22px]">
                <GoogleIcon /> Continue with Google
              </button>
              <div className="flex items-center gap-3 mb-[22px]">
                <div className="flex-1 h-[1px] bg-zinc-200" />
                <span className="text-[12px] text-zinc-400 whitespace-nowrap">or continue with email</span>
                <div className="flex-1 h-[1px] bg-zinc-200" />
              </div>
              <form onSubmit={handleAuth}>
                <div className="mb-4">
                  <label className="block text-[13px] font-medium text-zinc-700 mb-[6px]">Email</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="w-full py-[9px] px-3 text-[14px] text-zinc-900 bg-white border border-zinc-300 rounded-lg outline-none transition-colors focus:border-coral focus:shadow-[0_0_0_3px_rgba(232,80,58,0.1)] placeholder:text-zinc-400" />
                </div>
                <div className="mb-4">
                  <label className="block text-[13px] font-medium text-zinc-700 mb-[6px]">Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required className="w-full py-[9px] px-3 text-[14px] text-zinc-900 bg-white border border-zinc-300 rounded-lg outline-none transition-colors focus:border-coral focus:shadow-[0_0_0_3px_rgba(232,80,58,0.1)] placeholder:text-zinc-400" />
                  <Link to="/reset-password" className="block text-right text-[12.5px] text-zinc-400 no-underline mt-[5px] hover:text-coral">Forgot password?</Link>
                </div>
                <button type="submit" disabled={loading} className="w-full py-[10px] text-[14.5px] font-semibold text-white bg-coral border-none rounded-lg cursor-pointer transition-all hover:bg-coral-light hover:-translate-y-[1px] mt-5 disabled:opacity-50" style={{ boxShadow: "0 2px 8px rgba(232,80,58,0.2)" }}>
                  {loading ? "Logging in..." : "Log in"}
                </button>
              </form>
              <div className="text-center mt-[22px] text-[13px] text-zinc-500">
                No account?{" "}
                <button type="button" onClick={() => setTab("signup")} className="text-coral font-medium hover:underline bg-transparent border-none cursor-pointer text-[13px]">Start your 14-day free trial</button>
              </div>
            </div>
          )}

          {/* SIGNUP PANEL */}
          {tab === "signup" && (
            <div>
              <div className="bg-coral-bg border border-coral-border rounded-lg p-[11px_14px] mb-6 text-[12.5px] text-zinc-600 leading-[1.55] flex gap-[9px] items-start">
                <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] stroke-coral fill-none shrink-0 mt-[1px]" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>
                14 days free — your card won't be charged until day 15. Cancel any time before that.
              </div>
              <button type="button" onClick={handleGoogleLogin} className="w-full py-[10px] px-4 flex items-center justify-center gap-[10px] bg-white border border-zinc-300 rounded-lg cursor-pointer text-[14px] font-medium text-zinc-700 transition-all hover:border-zinc-500 hover:text-zinc-950 hover:bg-zinc-50 mb-[22px]">
                <GoogleIcon /> Sign up with Google
              </button>
              <div className="flex items-center gap-3 mb-[22px]">
                <div className="flex-1 h-[1px] bg-zinc-200" />
                <span className="text-[12px] text-zinc-400 whitespace-nowrap">or sign up with email</span>
                <div className="flex-1 h-[1px] bg-zinc-200" />
              </div>
              <form onSubmit={handleAuth}>
                <div className="mb-4">
                  <label className="block text-[13px] font-medium text-zinc-700 mb-[6px]">Full name</label>
                  <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your name" required className="w-full py-[9px] px-3 text-[14px] text-zinc-900 bg-white border border-zinc-300 rounded-lg outline-none transition-colors focus:border-coral focus:shadow-[0_0_0_3px_rgba(232,80,58,0.1)] placeholder:text-zinc-400" />
                </div>
                <div className="mb-4">
                  <label className="block text-[13px] font-medium text-zinc-700 mb-[6px]">Work email</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="w-full py-[9px] px-3 text-[14px] text-zinc-900 bg-white border border-zinc-300 rounded-lg outline-none transition-colors focus:border-coral focus:shadow-[0_0_0_3px_rgba(232,80,58,0.1)] placeholder:text-zinc-400" />
                </div>
                <div className="mb-4">
                  <label className="block text-[13px] font-medium text-zinc-700 mb-[6px]">Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min. 8 characters" required minLength={8} className="w-full py-[9px] px-3 text-[14px] text-zinc-900 bg-white border border-zinc-300 rounded-lg outline-none transition-colors focus:border-coral focus:shadow-[0_0_0_3px_rgba(232,80,58,0.1)] placeholder:text-zinc-400" />
                  <PasswordStrength password={password} />
                </div>
                <button type="submit" disabled={loading} className="w-full py-[10px] text-[14.5px] font-semibold text-white bg-coral border-none rounded-lg cursor-pointer transition-all hover:bg-coral-light hover:-translate-y-[1px] mt-5 disabled:opacity-50" style={{ boxShadow: "0 2px 8px rgba(232,80,58,0.2)" }}>
                  {loading ? "Creating account..." : "Create account — start free trial"}
                </button>
              </form>
              <p className="text-[11.5px] text-zinc-400 text-center mt-[14px] leading-[1.6]">
                By creating an account you agree to Cavo's{" "}
                <Link to="/terms" className="text-zinc-500 underline hover:text-zinc-700">Terms of Service</Link> and{" "}
                <Link to="/privacy" className="text-zinc-500 underline hover:text-zinc-700">Privacy Policy</Link>.
              </p>
              <div className="text-center mt-4 text-[13px] text-zinc-500">
                Already have an account?{" "}
                <button type="button" onClick={() => setTab("login")} className="text-coral font-medium hover:underline bg-transparent border-none cursor-pointer text-[13px]">Log in</button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-zinc-950 border-t border-zinc-800 flex items-center justify-between flex-wrap gap-3 shrink-0" style={{ padding: "20px max(24px, calc((100vw - 1080px)/2))" }}>
        <div className="text-[15px] font-bold text-white tracking-[-0.3px]">cav<span className="text-coral">o</span></div>
        <div className="flex gap-[18px]">
          <Link to="/privacy" className="text-[12px] text-zinc-500 hover:text-zinc-300 transition-colors no-underline">Privacy policy</Link>
          <Link to="/terms" className="text-[12px] text-zinc-500 hover:text-zinc-300 transition-colors no-underline">Terms</Link>
          <a href="mailto:cavo.work@gmail.com" className="text-[12px] text-zinc-500 hover:text-zinc-300 transition-colors no-underline">Contact</a>
        </div>
        <div className="text-[12px] text-zinc-600">© 2026 Cavo · cavo.work</div>
      </footer>
    </div>
  );
}
