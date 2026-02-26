import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans">
      {/* NAV */}
      <nav className="border-b border-zinc-800 h-[58px] flex items-center justify-between shrink-0" style={{ padding: "0 max(24px, calc((100vw - 1080px)/2))" }}>
        <Link to="/" className="text-[18px] font-bold tracking-[-0.5px] text-white no-underline">cav<span className="text-coral">o</span></Link>
        <div className="flex gap-2 items-center">
          <Link to="/login?tab=login" className="px-[14px] py-[6px] text-[13.5px] font-medium text-zinc-400 border border-zinc-700 rounded-[5px] no-underline transition-all hover:text-white hover:border-zinc-500">Log in</Link>
          <Link to="/login?tab=signup" className="px-4 py-[7px] text-[13.5px] font-medium text-white bg-coral border-none rounded-[5px] no-underline transition-all hover:bg-coral-light">Start free trial</Link>
        </div>
      </nav>

      {/* MAIN */}
      <main className="flex-1 flex flex-col items-center justify-center p-16 text-center relative overflow-hidden">
        <div className="absolute font-bold text-[clamp(180px,30vw,360px)] leading-none tracking-[-0.05em] select-none pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap opacity-60" style={{ WebkitTextStroke: "1px hsl(var(--zinc-800))", color: "transparent" }}>404</div>

        <div className="relative z-[1] max-w-[480px]" style={{ animation: "fadeUp 0.4s ease both" }}>
          <div className="inline-flex items-center gap-[7px] bg-[rgba(232,80,58,0.12)] border border-[rgba(232,80,58,0.25)] rounded-full px-[14px] py-[5px] text-[12px] font-semibold text-coral tracking-[0.5px] uppercase mb-6">
            <svg viewBox="0 0 24 24" className="w-3 h-3 stroke-coral fill-none stroke-2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
            404 — Page not found
          </div>

          <h1 className="text-[clamp(28px,5vw,40px)] font-bold tracking-[-1px] text-white mb-[14px] leading-[1.15]">This page doesn't exist</h1>
          <p className="text-[16px] text-zinc-400 leading-[1.65] mb-9">The link you followed may be broken, or the page may have been moved. Let's get you back on track.</p>

          <div className="flex gap-[10px] justify-center flex-wrap mb-[52px]">
            <Link to="/" className="inline-flex items-center gap-2 px-[22px] py-[10px] text-[14.5px] font-semibold text-white bg-coral border-none rounded-lg no-underline transition-all hover:bg-coral-light hover:-translate-y-[1px]" style={{ boxShadow: "0 4px 16px rgba(232,80,58,0.3)" }}>
              <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none stroke-2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
              Back to homepage
            </Link>
            <Link to="/login" className="inline-flex items-center gap-2 px-[22px] py-[10px] text-[14.5px] font-medium text-zinc-300 bg-zinc-800 border border-zinc-700 rounded-lg no-underline transition-all hover:bg-zinc-700 hover:text-white hover:border-zinc-600">
              <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none stroke-2"><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3" /></svg>
              Go to app
            </Link>
          </div>

          <div className="border-t border-zinc-800 pt-9 flex gap-2 justify-center flex-wrap">
            {[
              { to: "/#features", icon: <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></>, label: "Features" },
              { to: "/#pricing", icon: <><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" /></>, label: "Pricing" },
              { to: "/privacy", icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />, label: "Privacy policy" },
              { to: "/terms", icon: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" /></>, label: "Terms" },
            ].map((l) => (
              <Link key={l.label} to={l.to} className="inline-flex items-center gap-[6px] px-4 py-2 text-[13px] font-medium text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-full no-underline transition-all hover:text-white hover:border-zinc-600 hover:bg-zinc-800">
                <svg viewBox="0 0 24 24" className="w-[13px] h-[13px] stroke-current fill-none" strokeWidth="1.5">{l.icon}</svg>
                {l.label}
              </Link>
            ))}
            <a href="mailto:cavo.work@gmail.com" className="inline-flex items-center gap-[6px] px-4 py-2 text-[13px] font-medium text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-full no-underline transition-all hover:text-white hover:border-zinc-600 hover:bg-zinc-800">
              <svg viewBox="0 0 24 24" className="w-[13px] h-[13px] stroke-current fill-none" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
              Contact us
            </a>
          </div>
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

      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
