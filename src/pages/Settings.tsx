import { useState } from "react";
import { AppTopbar } from "@/components/AppTopbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/contexts/AuthContext";
import { User, CreditCard, Share2, Bell, Eye, EyeOff, Trash2, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type SettingsTab = "account" | "billing" | "integrations" | "notifications";

const navItems: { id: SettingsTab; label: string; icon: React.ElementType }[] = [
  { id: "account", label: "Account", icon: User },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "integrations", label: "Integrations", icon: Share2 },
  { id: "notifications", label: "Notifications", icon: Bell },
];

/* ─── password strength ─── */
function getStrength(val: string) {
  let score = 0;
  if (val.length >= 8) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;
  const levels = ["", "Weak", "Fair", "Good", "Strong"] as const;
  const colors = ["", "bg-red-500", "bg-amber-500", "bg-amber-500", "bg-green-500"];
  return { score, label: levels[score], color: colors[score] };
}

export default function Settings() {
  const { user } = useAuth();
  const [tab, setTab] = useState<SettingsTab>("account");

  /* Account */
  const [fullName, setFullName] = useState(user?.user_metadata?.full_name || "Sarah Mitchell");
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  /* Notifications */
  const [autoSend, setAutoSend] = useState(true);
  const [sendDay, setSendDay] = useState(1);
  const [notifReportDelivered, setNotifReportDelivered] = useState(true);
  const [notifPaymentFailed, setNotifPaymentFailed] = useState(true);
  const [notifAuditCritical, setNotifAuditCritical] = useState(false);
  const [notifTokenRevoked, setNotifTokenRevoked] = useState(true);

  const strength = getStrength(newPass);
  const userInitial = (fullName?.[0] || user?.email?.[0] || "U").toUpperCase();
  const userEmail = user?.email || "sarah@freelanceseo.co";

  return (
    <div className="flex-1 flex flex-col h-full bg-zinc-50 overflow-hidden">
      <AppTopbar title="Settings" />

      <main className="flex-1 overflow-y-auto p-7">
        <div className="grid grid-cols-[180px_1fr] gap-6 max-w-[820px]">

          {/* ─── SIDE NAV ─── */}
          <nav className="flex flex-col gap-0.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={cn(
                  "flex items-center gap-[9px] px-3 py-2 rounded-[5px] text-[13.5px] font-medium transition-all text-left",
                  tab === item.id
                    ? "bg-coral-bg text-coral font-semibold"
                    : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800"
                )}
              >
                <item.icon className={cn("h-3.5 w-3.5", tab === item.id ? "text-coral" : "text-zinc-400")} />
                {item.label}
              </button>
            ))}
          </nav>

          {/* ─── ACCOUNT ─── */}
          {tab === "account" && (
            <div className="bg-white border border-zinc-200 rounded-xl shadow-sm overflow-hidden">
              <div className="px-6 pt-5 pb-4 border-b border-[#f4f4f4]">
                <h3 className="text-[15px] font-bold text-zinc-950 tracking-[-0.3px] mb-0.5">Account</h3>
                <p className="text-[13px] text-zinc-500">Manage your name, email, and password.</p>
              </div>

              {/* Profile */}
              <div className="px-6 py-5 border-b border-[#f4f4f4]">
                <p className="text-[12px] font-semibold text-zinc-400 uppercase tracking-wider mb-3.5">Profile</p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-coral rounded-full flex items-center justify-center text-xl font-bold text-white shrink-0">
                    {userInitial}
                  </div>
                  <div>
                    <p className="text-[15px] font-bold text-zinc-950">{fullName}</p>
                    <p className="text-[12.5px] text-zinc-400">{userEmail}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-3.5">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-[13px] font-medium text-zinc-700">Full name</Label>
                    <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" className="h-10 border-zinc-300 focus:border-coral focus:ring-coral/10" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-[13px] font-medium text-zinc-700">Email address</Label>
                    <Input value={userEmail} disabled className="h-10 bg-zinc-50 border-zinc-300 text-zinc-400 cursor-not-allowed" />
                    <p className="text-[12px] text-zinc-400">Email is managed by your login provider and cannot be changed here.</p>
                  </div>
                </div>
              </div>

              {/* Password */}
              <div className="px-6 py-5 border-b border-[#f4f4f4]">
                <p className="text-[12px] font-semibold text-zinc-400 uppercase tracking-wider mb-3.5">Password</p>
                <div className="flex flex-col gap-3.5">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-[13px] font-medium text-zinc-700">Current password</Label>
                    <div className="relative">
                      <Input type={showCurrentPass ? "text" : "password"} value={currentPass} onChange={(e) => setCurrentPass(e.target.value)} placeholder="Enter current password" className="h-10 border-zinc-300 pr-10 focus:border-coral focus:ring-coral/10" />
                      <button onClick={() => setShowCurrentPass(!showCurrentPass)} className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-600" tabIndex={-1}>
                        {showCurrentPass ? <EyeOff className="h-[15px] w-[15px]" /> : <Eye className="h-[15px] w-[15px]" />}
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-[13px] font-medium text-zinc-700">New password</Label>
                    <div className="relative">
                      <Input type={showNewPass ? "text" : "password"} value={newPass} onChange={(e) => setNewPass(e.target.value)} placeholder="At least 8 characters" className="h-10 border-zinc-300 pr-10 focus:border-coral focus:ring-coral/10" />
                      <button onClick={() => setShowNewPass(!showNewPass)} className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-600" tabIndex={-1}>
                        {showNewPass ? <EyeOff className="h-[15px] w-[15px]" /> : <Eye className="h-[15px] w-[15px]" />}
                      </button>
                    </div>
                    <div className="flex gap-1 mt-1.5">
                      {[0, 1, 2, 3].map((i) => (
                        <div key={i} className={cn("flex-1 h-[3px] rounded-full bg-zinc-200", i < strength.score && strength.color)} />
                      ))}
                    </div>
                    <p className={cn("text-[11.5px]", strength.score === 0 ? "text-zinc-400" : strength.score >= 4 ? "text-green-600" : strength.score >= 3 ? "text-amber-600" : "text-red-500")}>
                      {strength.score === 0 ? "Enter a new password" : strength.label}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-[13px] font-medium text-zinc-700">Confirm new password</Label>
                    <div className="relative">
                      <Input type={showConfirmPass ? "text" : "password"} value={confirmPass} onChange={(e) => setConfirmPass(e.target.value)} placeholder="Repeat new password" className="h-10 border-zinc-300 pr-10 focus:border-coral focus:ring-coral/10" />
                      <button onClick={() => setShowConfirmPass(!showConfirmPass)} className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-600" tabIndex={-1}>
                        {showConfirmPass ? <EyeOff className="h-[15px] w-[15px]" /> : <Eye className="h-[15px] w-[15px]" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Save + Cancel */}
              <div className="px-6 py-5 border-b border-[#f4f4f4]">
                <div className="flex items-center gap-2.5">
                  <Button className="bg-coral hover:bg-coral-light text-white font-semibold px-[18px] h-[38px] shadow-none border-none text-[13.5px]"
                    onClick={() => {
                      if (!fullName.trim()) return toast.error("Name cannot be empty");
                      if (newPass && newPass !== confirmPass) return toast.error("Passwords do not match");
                      toast.success("Changes saved successfully");
                    }}>
                    Save changes
                  </Button>
                  <Button variant="outline" className="border-zinc-200 text-zinc-600 hover:bg-zinc-50 font-medium px-[18px] h-[38px] text-[13.5px]"
                    onClick={() => { setFullName(user?.user_metadata?.full_name || "Sarah Mitchell"); setCurrentPass(""); setNewPass(""); setConfirmPass(""); }}>
                    Cancel
                  </Button>
                </div>
              </div>

              {/* Danger zone */}
              <div className="px-6 py-5">
                <p className="text-[12px] font-semibold text-zinc-400 uppercase tracking-wider mb-3.5">Danger zone</p>
                <div className="bg-red-50 border border-red-200 rounded-[5px] p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[13.5px] font-semibold text-zinc-900 mb-0.5">Delete account</p>
                    <p className="text-[12.5px] text-zinc-500">Permanently delete your account, all projects, reports, and cancel your subscription. This cannot be undone.</p>
                  </div>
                  <Button variant="outline" className="bg-red-50 border-red-200 text-red-600 hover:bg-red-100 hover:border-red-300 font-medium shrink-0 text-[13.5px]"
                    onClick={() => setShowDeleteModal(true)}>
                    Delete account
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* ─── BILLING ─── */}
          {tab === "billing" && (
            <div className="bg-white border border-zinc-200 rounded-xl shadow-sm overflow-hidden">
              <div className="px-6 pt-5 pb-4 border-b border-[#f4f4f4]">
                <h3 className="text-[15px] font-bold text-zinc-950 tracking-[-0.3px] mb-0.5">Billing</h3>
                <p className="text-[13px] text-zinc-500">Manage your plan, payment, and invoices.</p>
              </div>

              <div className="px-6 py-5 border-b border-[#f4f4f4]">
                <p className="text-[12px] font-semibold text-zinc-400 uppercase tracking-wider mb-3.5">Current plan</p>
                <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-4 mb-3.5">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[16px] font-bold text-zinc-950 tracking-[-0.3px]">Growth <span className="text-[13px] font-normal text-zinc-400">€49 / month</span></p>
                    <span className="text-[11px] font-semibold bg-green-50 text-green-600 border border-green-200 px-2.5 py-0.5 rounded-full">Active</span>
                  </div>
                  <p className="text-[12.5px] text-zinc-500">7 projects · Monthly auto-send · Delivery tracking</p>
                  <p className="text-[12px] text-zinc-400 mt-1.5">Next billing date: <strong className="text-zinc-600">20 March 2026</strong></p>
                </div>
                <div className="flex gap-2.5">
                  <Button className="bg-coral hover:bg-coral-light text-white font-semibold px-[18px] h-[38px] shadow-none border-none text-[13.5px]"
                    onClick={() => toast.success("Redirecting to Stripe portal…")}>
                    Manage billing
                  </Button>
                  <Button variant="outline" className="border-zinc-200 text-zinc-600 hover:bg-zinc-50 font-medium px-[18px] h-[38px] text-[13.5px]"
                    onClick={() => toast.success("Opening upgrade options…")}>
                    Upgrade to Pro
                  </Button>
                </div>
              </div>

              <div className="px-6 py-5">
                <p className="text-[12px] font-semibold text-zinc-400 uppercase tracking-wider mb-3.5">Plan comparison</p>
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="border border-zinc-200 rounded-lg p-3.5">
                    <p className="text-[13px] font-bold text-zinc-900 mb-0.5">Starter</p>
                    <p className="text-[18px] font-bold text-zinc-950 mb-1.5">€29<span className="text-[11px] font-normal text-zinc-400">/mo</span></p>
                    <p className="text-[11.5px] text-zinc-500">3 projects · Core features</p>
                  </div>
                  <div className="border-2 border-coral rounded-lg p-3.5 bg-coral-bg">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[13px] font-bold text-zinc-900">Growth</span>
                      <span className="text-[10px] font-semibold bg-coral text-white px-[7px] py-px rounded-full">Current</span>
                    </div>
                    <p className="text-[18px] font-bold text-zinc-950 mb-1.5">€49<span className="text-[11px] font-normal text-zinc-400">/mo</span></p>
                    <p className="text-[11.5px] text-zinc-500">7 projects · Auto-send</p>
                  </div>
                  <div className="border border-zinc-200 rounded-lg p-3.5">
                    <p className="text-[13px] font-bold text-zinc-900 mb-0.5">Pro</p>
                    <p className="text-[18px] font-bold text-zinc-950 mb-1.5">€79<span className="text-[11px] font-normal text-zinc-400">/mo</span></p>
                    <p className="text-[11.5px] text-zinc-500">15 projects · White-label</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── INTEGRATIONS ─── */}
          {tab === "integrations" && (
            <div className="bg-white border border-zinc-200 rounded-xl shadow-sm overflow-hidden">
              <div className="px-6 pt-5 pb-4 border-b border-[#f4f4f4]">
                <h3 className="text-[15px] font-bold text-zinc-950 tracking-[-0.3px] mb-0.5">Integrations</h3>
                <p className="text-[13px] text-zinc-500">Manage connected Google accounts and API keys.</p>
              </div>

              <div className="px-6 py-5">
                <p className="text-[12px] font-semibold text-zinc-400 uppercase tracking-wider mb-3.5">Google accounts by project</p>
                <div className="flex flex-col gap-2.5">
                  {/* Connected */}
                  {[
                    { name: "Bloom & Co", email: "sarah.gsc@gmail.com", status: "connected" },
                    { name: "Lumen Digital", email: "sarah.gsc@gmail.com", status: "connected" },
                  ].map((item) => (
                    <div key={item.name} className="flex items-center justify-between px-3.5 py-3 border border-zinc-200 rounded-lg">
                      <div className="flex items-center gap-2.5">
                        <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_0_3px_rgba(22,163,74,0.1)] shrink-0" />
                        <div>
                          <p className="text-[13.5px] font-semibold text-zinc-900">{item.name}</p>
                          <p className="text-[12px] text-zinc-400">{item.email} · Connected</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="border-zinc-200 text-zinc-600 h-8 text-[12.5px] gap-1.5"
                        onClick={() => toast.success("Token is healthy")}>
                        <Check className="h-3 w-3" /> Connected
                      </Button>
                    </div>
                  ))}
                  {/* Revoked */}
                  <div className="flex items-center justify-between px-3.5 py-3 border border-amber-300 rounded-lg bg-amber-50">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_0_3px_rgba(245,158,11,0.15)] shrink-0" />
                      <div>
                        <p className="text-[13.5px] font-semibold text-zinc-900">Korta Studio</p>
                        <p className="text-[12px] text-amber-600">Token revoked · Reconnect required</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="border-amber-400 text-amber-600 h-8 text-[12.5px]"
                      onClick={() => toast.success("Opening Google OAuth…")}>
                      Reconnect
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── NOTIFICATIONS ─── */}
          {tab === "notifications" && (
            <div className="bg-white border border-zinc-200 rounded-xl shadow-sm overflow-hidden">
              <div className="px-6 pt-5 pb-4 border-b border-[#f4f4f4]">
                <h3 className="text-[15px] font-bold text-zinc-950 tracking-[-0.3px] mb-0.5">Notifications</h3>
                <p className="text-[13px] text-zinc-500">Control when Cavo emails you.</p>
              </div>

              <div className="px-6 py-5 border-b border-[#f4f4f4]">
                <p className="text-[12px] font-semibold text-zinc-400 uppercase tracking-wider mb-3.5">Monthly reports</p>
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[13.5px] font-semibold text-zinc-900 mb-0.5">Auto-send monthly reports</p>
                      <p className="text-[12.5px] text-zinc-500">Cavo automatically sends the report to each client on the scheduled day each month.</p>
                    </div>
                    <Switch checked={autoSend} onCheckedChange={setAutoSend} className="data-[state=checked]:bg-coral shrink-0" />
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-[13px] text-zinc-700 font-medium">Send reports on day</span>
                    <Input type="number" min={1} max={28} value={sendDay} onChange={(e) => setSendDay(Number(e.target.value))}
                      className="w-16 h-9 text-center border-zinc-300 text-[13.5px]" />
                    <span className="text-[13px] text-zinc-400">of each month (1–28)</span>
                  </div>
                </div>
              </div>

              <div className="px-6 py-5 border-b border-[#f4f4f4]">
                <p className="text-[12px] font-semibold text-zinc-400 uppercase tracking-wider mb-3.5">Email alerts</p>
                <div className="flex flex-col gap-3">
                  {[
                    { label: "Report delivered to client", checked: notifReportDelivered, set: setNotifReportDelivered },
                    { label: "Payment failed", checked: notifPaymentFailed, set: setNotifPaymentFailed },
                    { label: "Audit critical issues found", checked: notifAuditCritical, set: setNotifAuditCritical },
                    { label: "Google token revoked", checked: notifTokenRevoked, set: setNotifTokenRevoked },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-[13.5px] text-zinc-700">{item.label}</span>
                      <Switch checked={item.checked} onCheckedChange={item.set} className="data-[state=checked]:bg-coral" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-6 py-5">
                <Button className="bg-coral hover:bg-coral-light text-white font-semibold px-[18px] h-[38px] shadow-none border-none text-[13.5px]"
                  onClick={() => toast.success("Notification preferences saved")}>
                  Save preferences
                </Button>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* ─── DELETE MODAL ─── */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/35 z-[200] flex items-center justify-center" onClick={() => setShowDeleteModal(false)}>
          <div className="bg-white rounded-xl w-[420px] shadow-lg p-7" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-[16px] font-bold text-zinc-950 mb-2 tracking-[-0.3px]">Delete account</h2>
            <p className="text-[13.5px] text-zinc-600 leading-relaxed mb-5">
              This will permanently delete your account, all <strong className="text-zinc-900">projects</strong>, all reports and audit history, and cancel your subscription immediately. You will lose access instantly.
              <br /><br />
              This action <strong className="text-zinc-900">cannot be undone</strong>.
            </p>
            <div className="mb-4">
              <label className="text-[12.5px] font-medium text-zinc-600 block mb-1.5">
                Type <strong>DELETE</strong> to confirm
              </label>
              <Input value={deleteConfirm} onChange={(e) => setDeleteConfirm(e.target.value)} placeholder="DELETE"
                className="h-10 border-zinc-300 focus:border-red-500 focus:ring-red-500/10" />
            </div>
            <div className="flex gap-2.5 justify-end">
              <Button variant="outline" className="border-zinc-200 text-zinc-600 font-medium h-[38px] text-[13.5px]"
                onClick={() => { setShowDeleteModal(false); setDeleteConfirm(""); }}>
                Cancel
              </Button>
              <Button disabled={deleteConfirm !== "DELETE"}
                className={cn(
                  "bg-red-600 hover:bg-red-700 text-white font-semibold h-[38px] text-[13.5px] shadow-none border-none",
                  deleteConfirm !== "DELETE" && "opacity-40 pointer-events-none"
                )}
                onClick={() => { toast.success("Account deletion requested"); setShowDeleteModal(false); setDeleteConfirm(""); }}>
                Delete my account
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
