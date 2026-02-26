import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CavoLogo } from "@/components/CavoLogo";

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[13px] h-[13px] stroke-success fill-none stroke-[2.5] shrink-0 mt-[2px]">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-coral">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export default function Homepage() {
  const navigate = useNavigate();
  const revealRefs = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).style.opacity = "1";
            (e.target as HTMLElement).style.transform = "none";
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.07, rootMargin: "0px 0px -30px 0px" }
    );
    revealRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const addReveal = (el: HTMLElement | null, delay = 0) => {
    if (el) {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`;
      revealRefs.current.push(el);
    }
  };

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="font-sans antialiased bg-white text-zinc-900 overflow-x-clip" style={{ scrollBehavior: "smooth" }}>
      {/* NAV */}
      <nav className="sticky top-0 z-[100] bg-white/88 backdrop-blur-[14px] border-b border-zinc-200 h-[58px] flex items-center justify-between" style={{ padding: "0 max(24px, calc((100vw - 1080px)/2))" }}>
        <Link to="/" className="text-[18px] font-bold tracking-[-0.5px] text-zinc-950 no-underline">
          cav<span className="text-coral">o</span>
        </Link>
        <div className="flex gap-[2px]">
          <button onClick={() => scrollTo("#features")} className="px-[14px] py-[6px] text-[13.5px] font-normal text-zinc-500 rounded-[5px] cursor-pointer transition-all hover:text-zinc-900 hover:bg-zinc-100 bg-transparent border-none">Features</button>
          <button onClick={() => scrollTo("#pricing")} className="px-[14px] py-[6px] text-[13.5px] font-normal text-zinc-500 rounded-[5px] cursor-pointer transition-all hover:text-zinc-900 hover:bg-zinc-100 bg-transparent border-none">Pricing</button>
        </div>
        <div className="flex gap-2 items-center">
          <button onClick={() => navigate("/login?tab=login")} className="px-[14px] py-[6px] text-[13.5px] font-medium text-zinc-600 bg-transparent border-none rounded-[5px] cursor-pointer transition-all hover:text-zinc-900 hover:bg-zinc-100">Log in</button>
          <button onClick={() => navigate("/login?tab=signup")} className="px-4 py-[7px] text-[13.5px] font-medium text-white bg-coral border-none rounded-[5px] cursor-pointer transition-all hover:bg-coral-light">Start 14-day trial</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center" style={{ padding: "100px max(24px, calc((100vw - 1080px)/2)) 80px", background: "linear-gradient(160deg, #FDF2F0 0%, white 52%)" }}>
        <div>
          <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-coral uppercase tracking-[0.8px] mb-[22px]">
            <div className="w-[22px] h-[1.5px] bg-coral rounded-sm" />
            For freelance SEO specialists
          </div>
          <h1 className="text-[52px] font-bold tracking-[-2px] leading-[1.06] text-zinc-950 mb-5">
            More clients.<br /><em className="not-italic text-coral">Same hours.</em>
          </h1>
          <p className="text-[16.5px] font-normal text-zinc-500 leading-[1.7] mb-9 max-w-[420px]">
            Cavo connects Google Search Console, Analytics 4, Drive, and AI in one workspace — so audits, tasks, and reports run themselves while you focus on actual SEO work.
          </p>
          <div className="flex gap-[10px] items-center mb-4">
            <button onClick={() => navigate("/login?tab=signup")} className="px-6 py-[11px] text-[14.5px] font-semibold text-white bg-coral border-none rounded-lg cursor-pointer transition-all hover:bg-coral-light hover:-translate-y-[1px]" style={{ boxShadow: "0 2px 8px rgba(232,80,58,0.25)" }}>
              Start your 14-day free trial
            </button>
            <button onClick={() => scrollTo("#features")} className="px-[22px] py-[10px] text-[14px] font-medium text-zinc-700 bg-white border border-zinc-300 rounded-lg cursor-pointer transition-all hover:border-zinc-500 hover:text-zinc-950">
              See how it works
            </button>
          </div>
          <div className="flex items-center gap-[6px] text-[12.5px] text-zinc-400">
            <svg viewBox="0 0 24 24" className="w-[13px] h-[13px] stroke-zinc-400 fill-none" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>
            14 days free · Cancel before day 14 and you won't be charged
          </div>
        </div>

        {/* Hero Preview Card */}
        <div className="bg-white border border-zinc-200 rounded-[14px] overflow-hidden animate-[float_5s_ease-in-out_infinite]" style={{ boxShadow: "0 12px 40px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.05)" }}>
          <div className="bg-zinc-50 border-b border-zinc-200 px-[14px] py-[10px] flex items-center gap-[6px]">
            <div className="w-[9px] h-[9px] rounded-full" style={{ background: "#F87171" }} />
            <div className="w-[9px] h-[9px] rounded-full" style={{ background: "#FCD34D" }} />
            <div className="w-[9px] h-[9px] rounded-full" style={{ background: "#4ADE80" }} />
            <span className="text-[11.5px] text-zinc-400 ml-[6px]">Acme Corp — cavo.work</span>
          </div>
          <div className="p-[18px]">
            <div className="text-[13.5px] font-bold text-zinc-950 mb-[2px]">Acme Corp</div>
            <div className="text-[11.5px] text-zinc-400 mb-4">acmecorp.com &nbsp;·&nbsp; Last 30 days</div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-zinc-50 border border-zinc-100 rounded-[5px] p-[10px_12px]">
                <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-[0.5px] mb-[5px]">Clicks</div>
                <div className="text-[22px] font-bold tracking-[-0.5px] text-zinc-950">4,821</div>
                <div className="text-[11px] text-success font-semibold mt-[2px]">↑ +18% vs last month</div>
              </div>
              <div className="bg-zinc-50 border border-zinc-100 rounded-[5px] p-[10px_12px]">
                <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-[0.5px] mb-[5px]">Avg. position</div>
                <div className="text-[22px] font-bold tracking-[-0.5px] text-zinc-950">14.2</div>
                <div className="text-[11px] text-success font-semibold mt-[2px]">↑ +3.1 improvement</div>
              </div>
            </div>
            <div className="bg-zinc-50 border border-zinc-100 rounded-[5px] p-3 mb-[10px]">
              <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-[0.5px] mb-[10px]">Impressions — last 8 weeks</div>
              <div className="flex items-end gap-[3px] h-10">
                {[38, 50, 44, 58, 53, 66, 60, 88].map((h, i) => (
                  <div key={i} className={`flex-1 rounded-t-[2px] ${i === 7 ? "bg-coral" : "bg-zinc-200"}`} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
            <div className="bg-coral-bg border border-coral-border rounded-[5px] p-[10px_12px] flex gap-[9px] items-start">
              <div className="w-[18px] h-[18px] bg-coral rounded-[4px] shrink-0 mt-[1px] flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-[10px] h-[10px] stroke-white fill-none"><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></svg>
              </div>
              <div className="text-[11.5px] text-zinc-600 leading-[1.5]">
                <strong className="text-zinc-900 font-semibold">AI insight —</strong> Branded traffic up 34% this month. Non-branded queries have low CTR — a quick title tag optimisation could convert that impressions volume into clicks.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTEGRATIONS BAR */}
      <div className="border-t border-b border-zinc-200 bg-zinc-50 flex items-center gap-9" style={{ padding: "20px max(24px, calc((100vw - 1080px)/2))" }}>
        <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-[0.8px] whitespace-nowrap">Connects with</span>
        <div className="flex items-center gap-7 flex-wrap">
          {["Google Search Console", "Google Analytics 4", "Google Drive", "Claude AI"].map((s) => (
            <span key={s} className="text-[12.5px] font-medium text-zinc-400 transition-colors hover:text-zinc-600 cursor-default">{s}</span>
          ))}
        </div>
      </div>

      {/* PAIN SECTION */}
      <section className="bg-white" style={{ padding: "100px max(24px, calc((100vw - 1080px)/2))" }}>
        <div ref={(el) => addReveal(el)}>
          <div className="text-[12px] font-semibold text-coral uppercase tracking-[1px] mb-[14px]">The problem</div>
          <h2 className="text-[38px] font-bold tracking-[-1.2px] leading-[1.15] text-zinc-950 mb-[14px] max-w-[540px]">Your expertise isn't the ceiling.<br />Your hours are.</h2>
          <p className="text-[15.5px] text-zinc-500 leading-[1.7] max-w-[480px] mb-14">The work that actually moves rankings — strategy, content, link building — keeps getting pushed back by the operational overhead of running client accounts.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { icon: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></>, title: "Reporting eats a week every month", desc: "Pull GSC data. Open Analytics. Copy into Sheets. Write the narrative. Format the PDF. Send the email. Repeat for every client. That's 40+ hours you didn't bill for." },
            { icon: <><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></>, title: "Five tools, zero single view", desc: "GSC in one tab. Analytics in another. Tasks in a Notion. Audit findings in a doc nobody checks. Client email in Gmail. There's no place where a client just exists." },
            { icon: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35M11 8v3l2 2" /></>, title: "Audits that go nowhere", desc: "You find 40 issues. You paste them into a doc. Three months later the same issues are still there because there was no system to turn findings into tracked work." },
            { icon: <><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></>, title: "Reactive, not proactive", desc: "Client objectives set at kick-off, rarely revisited until renewal. By then you're explaining why targets were missed instead of showing progress you tracked all along." },
          ].map((card, i) => (
            <div key={i} ref={(el) => addReveal(el, i % 2 === 0 ? 0.08 : 0.16)} className="border border-zinc-200 rounded-[14px] p-7 bg-white transition-all hover:border-coral-border hover:bg-coral-bg group" style={{ transition: "all 0.2s" }}>
              <div className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center mb-4 transition-colors group-hover:bg-coral-border">
                <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-zinc-600 fill-none transition-colors group-hover:stroke-coral" strokeWidth="1.5">{card.icon}</svg>
              </div>
              <h3 className="text-[15.5px] font-bold text-zinc-950 mb-2 tracking-[-0.2px]">{card.title}</h3>
              <p className="text-[13.5px] text-zinc-500 leading-[1.6]">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCT / FEATURES */}
      <section id="features" className="bg-zinc-950" style={{ padding: "100px max(24px, calc((100vw - 1080px)/2))" }}>
        <div ref={(el) => addReveal(el)}>
          <div className="text-[12px] font-semibold text-coral uppercase tracking-[1px] mb-[14px]">The solution</div>
          <h2 className="text-[38px] font-bold tracking-[-1.2px] leading-[1.15] text-white mb-[14px] max-w-[540px]">Everything connected.<br />Nothing manual.</h2>
          <p className="text-[15.5px] text-zinc-400 leading-[1.7] max-w-[480px] mb-14">One workspace. Every client. All your data — GSC, Analytics 4, audits, tasks, reports — connected and automated.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-zinc-800 border border-zinc-800 rounded-[14px] overflow-hidden mt-[52px]">
          {[
            { badge: "Search Console", badgeClass: "text-[#60A5FA] bg-[rgba(96,165,250,0.12)]", icon: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />, title: "Live GSC data per client", desc: "Connect once. Every project pulls real-time clicks, impressions, CTR, and keyword positions directly from Google. No copy-pasting, ever." },
            { badge: "Analytics 4", badgeClass: "text-[#4ADE80] bg-[rgba(74,222,128,0.12)]", icon: <path d="M18 20V10M12 20V4M6 20v-6" />, title: "GA4 without logging in", desc: "Sessions, bounce rate, top pages, conversions — all in one view per client. Same OAuth login as GSC. One connection covers both." },
            { badge: "Claude AI", badgeClass: "text-coral bg-[rgba(232,80,58,0.12)]", icon: <><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></>, title: "AI that knows your clients", desc: "Ask questions in plain English. The AI already has each project's GSC data, GA4 metrics, open tasks, and audit findings — no context needed from you." },
            { badge: "Technical audits", badgeClass: "text-[#F87171] bg-[rgba(248,113,113,0.12)]", icon: <><polyline points="9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" /></>, title: "Audits with built-in follow-through", desc: "Run a full site crawl. Review AI-explained findings by severity. Turn any issue into a tracked task in one click. Nothing gets lost in a doc." },
            { badge: "Reports", badgeClass: "text-[#FCD34D] bg-[rgba(252,211,77,0.12)]", icon: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>, title: "Reports that write themselves", desc: "AI writes the narrative, the PDF generates automatically, and the report lands in your client's inbox every month — saved to their Google Drive folder automatically, with a copy to you as confirmation." },
            { badge: "Keyword Research", badgeClass: "text-[#A78BFA] bg-[rgba(167,139,250,0.12)]", icon: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35M11 8v3l2 2" /></>, title: "Keyword data without the expensive tool", desc: "Add target keywords per client and get live search volume, difficulty scores, and current Google ranking positions — all pulled directly from DataForSEO on demand. No Ahrefs or Semrush subscription needed." },
          ].map((f, i) => (
            <div key={i} ref={(el) => addReveal(el, i * 0.08)} className="bg-zinc-900 p-[30px] transition-colors hover:bg-zinc-800">
              <div className={`inline-flex items-center gap-[6px] text-[10.5px] font-semibold tracking-[0.6px] uppercase px-[9px] py-[3px] rounded-full mb-[14px] ${f.badgeClass}`}>
                <svg viewBox="0 0 24 24" className="w-[10px] h-[10px] fill-none stroke-current stroke-2">{f.icon}</svg>
                {f.badge}
              </div>
              <h3 className="text-[14.5px] font-semibold text-zinc-100 mb-2 tracking-[-0.2px]">{f.title}</h3>
              <p className="text-[13px] text-zinc-400 leading-[1.65]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-zinc-50" style={{ padding: "100px max(24px, calc((100vw - 1080px)/2))" }}>
        <div ref={(el) => addReveal(el)} className="text-center mb-16">
          <div className="text-[12px] font-semibold text-coral uppercase tracking-[1px] mb-[14px]">How it works</div>
          <h2 className="text-[38px] font-bold tracking-[-1.2px] leading-[1.15] text-zinc-950 mb-3 mx-auto">Up and running in 10 minutes</h2>
          <p className="text-[15.5px] text-zinc-500 leading-[1.7] mx-auto">One Google connection. Everything else is automatic.</p>
        </div>
        <div ref={(el) => addReveal(el)} className="grid grid-cols-2 md:grid-cols-4 gap-0 relative">
          <div className="absolute top-6 left-[12.5%] right-[12.5%] h-[1px] bg-zinc-200 hidden md:block" />
          {[
            { n: "1", t: "Create a project", d: "Add a client name, website URL, and their email. That's all Cavo needs to get started." },
            { n: "2", t: "Connect Google", d: "One OAuth click grants access to GSC, GA4, and Drive at the same time. No separate logins." },
            { n: "3", t: "Run your first audit", d: "Cavo crawls the site, the AI explains every finding in plain English, and you turn issues into tasks." },
            { n: "4", t: "Reports run automatically", d: "Monthly reports generate, save to Drive, and land in the client's inbox — with zero manual work from you." },
          ].map((s) => (
            <div key={s.n} className="px-4 text-center">
              <div className="w-12 h-12 rounded-full bg-white border-2 border-zinc-200 flex items-center justify-center text-[14px] font-bold text-coral mx-auto mb-[18px] relative z-[1]">{s.n}</div>
              <h4 className="text-[14px] font-bold text-zinc-900 mb-2 tracking-[-0.1px]">{s.t}</h4>
              <p className="text-[13px] text-zinc-500 leading-[1.6]">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white" style={{ padding: "100px max(24px, calc((100vw - 1080px)/2))" }}>
        <div ref={(el) => addReveal(el)}>
          <div className="text-[12px] font-semibold text-coral uppercase tracking-[1px] mb-[14px]">Early users</div>
          <h2 className="text-[38px] font-bold tracking-[-1.2px] leading-[1.15] text-zinc-950">What freelancers are saying</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-14">
          {[
            { q: "\"I used to spend two full days every month pulling client reports together. With Cavo it just runs. I spend that time on actual strategy work — the stuff clients actually pay me for.\"", name: "Sara V.", role: "Freelance SEO specialist, Amsterdam", color: "#3B82F6" },
            { q: "\"The audit-to-task flow is the thing I didn't know I needed. I used to paste findings into a Notion and forget about them. Now everything's tracked and I can see what's actually been fixed.\"", name: "Marco T.", role: "SEO consultant, Milan", color: "#10B981" },
            { q: "\"My clients think I've hired someone. The reports look professional, they arrive on time, and they actually explain what's happening in language the client understands. It's just me and Cavo.\"", name: "Lena K.", role: "Freelance SEO, Berlin", color: "#8B5CF6" },
          ].map((t, i) => (
            <div key={i} ref={(el) => addReveal(el, i * 0.08)} className="border border-zinc-200 rounded-[14px] p-7 bg-white transition-shadow hover:shadow-md">
              <div className="flex gap-[3px] mb-[14px]">{Array(5).fill(0).map((_, j) => <StarIcon key={j} />)}</div>
              <p className="text-[14px] text-zinc-700 leading-[1.7] mb-[18px] italic">{t.q}</p>
              <div className="flex items-center gap-[10px]">
                <div className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[13px] font-bold text-white" style={{ background: t.color }}>{t.name[0]}</div>
                <div>
                  <div className="text-[13px] font-semibold text-zinc-900">{t.name}</div>
                  <div className="text-[11.5px] text-zinc-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-zinc-50 border-t border-zinc-200" style={{ padding: "100px max(24px, calc((100vw - 1080px)/2))" }}>
        <div ref={(el) => addReveal(el)}>
          <div className="text-[12px] font-semibold text-coral uppercase tracking-[1px] mb-[14px]">Pricing</div>
          <h2 className="text-[38px] font-bold tracking-[-1.2px] leading-[1.15] text-zinc-950 mb-[14px] max-w-[540px]">Simple pricing.<br />No per-seat fees.</h2>
          <p className="text-[15.5px] text-zinc-500 leading-[1.7] max-w-[480px] mb-14">Every plan starts with a 14-day free trial. Cancel before day 14 and you won't be charged. No lock-in.</p>
        </div>
        <div ref={(el) => addReveal(el)} className="bg-white border border-zinc-200 rounded-lg p-[14px_18px] flex items-center gap-2 text-[13px] text-zinc-500 mt-6">
          <svg viewBox="0 0 24 24" className="w-[15px] h-[15px] stroke-zinc-400 fill-none shrink-0" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>
          All plans include a 14-day free trial. Your card is required to start but you won't be charged until day 15. Cancel any time.
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-[52px]">
          {[
            { tier: "Starter", price: "€29", desc: "For freelancers who want to stop building reports by hand.", features: ["3 client projects", "GSC + GA4 integration", "Technical SEO audits", "AI assistant", "Report generation + automated delivery", "Task management + Google Drive sync"], featured: false },
            { tier: "Growth", price: "€49", desc: "For growing freelancers who need automation across multiple clients.", features: ["7 client projects", "Everything in Starter", "Email delivery tracking (opened / bounced)", "Monthly report scheduler per project", "Full audit history per client", "Email support"], featured: true },
            { tier: "Pro", price: "€79", desc: "For established freelancers with a full client roster who need maximum capacity.", features: ["15 client projects", "Everything in Growth", "White-label reports (your branding, not Cavo's)", "Add-on project packs (+5 projects, €35/mo)", "Priority support", "Early access to new features"], featured: false },
          ].map((plan, i) => (
            <div key={i} ref={(el) => addReveal(el, i * 0.08)} className={`border rounded-[14px] p-[30px] bg-white relative transition-shadow hover:shadow-md ${plan.featured ? "border-coral shadow-md" : "border-zinc-200"}`} style={plan.featured ? { boxShadow: "0 0 0 1px hsl(var(--coral)), 0 4px 20px rgba(0,0,0,0.08)" } : {}}>
              {plan.featured && <div className="absolute -top-[11px] left-7 bg-coral text-white text-[11px] font-semibold px-[11px] py-[3px] rounded-full">Most popular</div>}
              <div className="text-[12px] font-semibold text-zinc-400 uppercase tracking-[0.8px] mb-[18px]">{plan.tier}</div>
              <div className="text-[42px] font-bold tracking-[-2px] text-zinc-950 leading-none">{plan.price}<sub className="text-[16px] font-normal text-zinc-400 tracking-normal align-middle">/mo</sub></div>
              <p className="text-[13.5px] text-zinc-500 leading-[1.55] mt-3 mb-[22px]">{plan.desc}</p>
              <hr className="border-t border-zinc-200 mb-[18px]" />
              <ul className="list-none mb-7 space-y-[5px]">
                {plan.features.map((f, j) => (
                  <li key={j} className="text-[13px] text-zinc-600 flex gap-2 items-start py-[5px]">
                    <CheckIcon />{f}
                  </li>
                ))}
              </ul>
              <button onClick={() => navigate("/login?tab=signup")} className={`w-full py-[10px] text-[14px] font-medium rounded-lg cursor-pointer transition-all ${plan.featured ? "bg-coral border-none text-white hover:bg-coral-light" : "bg-transparent border border-zinc-300 text-zinc-600 hover:border-zinc-500 hover:text-zinc-950"}`}>Start 14-day trial</button>
              <p className="text-[11.5px] text-zinc-400 text-center mt-[10px]">No charge until day 15</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white" style={{ padding: "100px max(24px, calc((100vw - 1080px)/2))" }}>
        <div ref={(el) => addReveal(el)}>
          <div className="text-[12px] font-semibold text-coral uppercase tracking-[1px] mb-[14px]">Questions</div>
          <h2 className="text-[38px] font-bold tracking-[-1.2px] leading-[1.15] text-zinc-950">Frequently asked</h2>
        </div>
        <div className="max-w-[680px] mt-14">
          {[
            { q: "How does the 14-day trial work?", a: "You enter your card when you sign up, but nothing is charged until day 15. You get full access to your chosen plan from day one. If you cancel before day 15, the card is never charged. After the trial, billing starts automatically on your selected plan — you'll receive an email reminder on day 13." },
            { q: "Do I need to know how to code?", a: "Not at all. Cavo is a web app — you log in, connect your Google account, and start using it. No setup beyond clicking a few buttons. If you can use Google Analytics, you can use Cavo." },
            { q: "How does the Google integration work?", a: "One OAuth click gives Cavo read access to Google Search Console and Analytics 4, plus the ability to create and upload files to Google Drive on your behalf. We request the minimum permissions needed — Cavo can only see files it creates, not your entire Drive." },
            { q: "Can my clients see the data in Cavo?", a: "No. Cavo is your workspace, not a client portal. Clients receive automated report emails with a PDF attached and can access their project folder in Google Drive — but they don't log into Cavo itself. The workspace is yours." },
            { q: "What happens to my data if I cancel?", a: "Your account drops to the Starter plan limits on cancellation — projects and data remain intact, automated features pause. Reports already generated stay in your clients' Google Drive folders. We don't delete your data on cancellation. If you need to export everything before leaving, get in touch and we'll help." },
          ].map((faq, i) => (
            <div key={i} ref={(el) => addReveal(el)} className="border-b border-zinc-200">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex justify-between items-center w-full py-5 text-left text-[14.5px] font-semibold text-zinc-900 tracking-[-0.1px] gap-4 bg-transparent border-none cursor-pointer">
                {faq.q}
                <svg viewBox="0 0 24 24" className={`w-4 h-4 shrink-0 stroke-zinc-400 fill-none stroke-2 transition-transform ${openFaq === i ? "rotate-45 !stroke-coral" : ""}`}><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
              </button>
              <div className={`text-[13.5px] text-zinc-500 leading-[1.75] overflow-hidden transition-all ${openFaq === i ? "max-h-[200px] pb-5" : "max-h-0"}`}>{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-zinc-950 text-center relative overflow-hidden" style={{ padding: "100px max(24px, calc((100vw - 1080px)/2))" }}>
        <div className="absolute w-[500px] h-[500px] rounded-full -top-[100px] left-1/2 -translate-x-1/2 pointer-events-none" style={{ background: "radial-gradient(circle, rgba(232,80,58,0.18) 0%, transparent 70%)" }} />
        <h2 ref={(el) => addReveal(el)} className="text-[44px] font-bold tracking-[-1.5px] leading-[1.1] text-white mb-4 relative">Stop letting admin<br />set the <em className="not-italic text-coral">ceiling.</em></h2>
        <p ref={(el) => addReveal(el, 0.08)} className="text-[16px] text-zinc-400 leading-[1.65] mb-9 max-w-[480px] mx-auto relative">Your growth isn't limited by your SEO skills. It's limited by how much operational overhead you can carry alone. Cavo carries it for you.</p>
        <div ref={(el) => addReveal(el, 0.16)} className="flex gap-3 justify-center relative">
          <button onClick={() => navigate("/login?tab=signup")} className="px-7 py-[13px] text-[15px] font-semibold bg-coral text-white border-none rounded-lg cursor-pointer transition-all hover:bg-coral-light hover:-translate-y-[2px]" style={{ boxShadow: "0 4px 20px rgba(232,80,58,0.4)" }}>Start your 14-day free trial</button>
          <button onClick={() => scrollTo("#pricing")} className="px-7 py-[13px] text-[15px] font-semibold bg-transparent text-zinc-300 border border-zinc-700 rounded-lg cursor-pointer transition-all hover:border-zinc-500 hover:text-white">See pricing</button>
        </div>
        <div ref={(el) => addReveal(el, 0.24)} className="mt-[18px] text-[12.5px] text-zinc-600 relative flex items-center justify-center gap-4">
          {["14 days free", "Card required, not charged until day 15", "Cancel any time"].map((s, i) => (
            <span key={i} className="flex items-center gap-[5px]">
              <svg viewBox="0 0 24 24" className="w-3 h-3 stroke-zinc-600 fill-none stroke-2"><polyline points="20 6 9 17 4 12" /></svg>
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-zinc-950 border-t border-zinc-800 flex items-center justify-between flex-wrap gap-3" style={{ padding: "28px max(24px, calc((100vw - 1080px)/2))" }}>
        <div className="text-[16px] font-bold text-white tracking-[-0.3px]">cav<span className="text-coral">o</span></div>
        <div className="flex gap-5">
          <button onClick={() => scrollTo("#features")} className="text-[12.5px] text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer bg-transparent border-none">Features</button>
          <button onClick={() => scrollTo("#pricing")} className="text-[12.5px] text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer bg-transparent border-none">Pricing</button>
          <Link to="/privacy" className="text-[12.5px] text-zinc-500 hover:text-zinc-300 transition-colors no-underline">Privacy policy</Link>
          <Link to="/terms" className="text-[12.5px] text-zinc-500 hover:text-zinc-300 transition-colors no-underline">Terms</Link>
          <a href="mailto:cavo.work@gmail.com" className="text-[12.5px] text-zinc-500 hover:text-zinc-300 transition-colors no-underline">Contact</a>
        </div>
        <div className="text-[12px] text-zinc-600">© 2026 Cavo · cavo.work</div>
      </footer>

      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
      `}</style>
    </div>
  );
}
