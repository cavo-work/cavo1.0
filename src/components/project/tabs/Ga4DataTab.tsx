import { Card } from "@/components/ui/card";
import { Info } from "lucide-react";

/* ─── Mockup-accurate data ─── */

const metrics = [
  { label: "Sessions", value: "6,840", delta: "↑ 9% vs prev. period", color: "var(--coral, #E8503A)" },
  { label: "Users", value: "5,210", delta: "↑ 7% vs prev. period", color: "#2563EB" },
  { label: "Bounce rate", value: "48.2%", delta: "↓ 3.1pp — improving", color: "#16A34A" },
  { label: "Conversions", value: "142", delta: "↑ 18% vs prev. period", color: "#16A34A" },
];

const sparklines: Record<string, string> = {
  Sessions: "M0,25 L12,22 L24,20 L36,17 L48,14 L60,11 L72,9 L80,7",
  Users: "M0,26 L12,23 L24,21 L36,18 L48,16 L60,13 L72,11 L80,9",
  "Bounce rate": "M0,6 L12,9 L24,11 L36,14 L48,16 L60,19 L72,21 L80,23",
  Conversions: "M0,28 L12,25 L24,23 L36,21 L48,18 L60,14 L72,10 L80,7",
};

const weeklyData = [
  { v: 4210, pct: 43 }, { v: 4490, pct: 47 }, { v: 4050, pct: 41 }, { v: 5120, pct: 55 },
  { v: 4880, pct: 52 }, { v: 5690, pct: 63 }, { v: 5510, pct: 60 }, { v: 6100, pct: 71 },
  { v: 5880, pct: 67 }, { v: 6450, pct: 77 }, { v: 6720, pct: 82 }, { v: 6840, pct: 90 },
];
const weekLabels = ["w1 Nov", "", "w3", "", "w1 Dec", "", "w3", "", "w1 Jan", "", "w3", "Now"];

const donutChannels = [
  { name: "Organic", color: "#2563EB", pct: "41%", count: "2,804" },
  { name: "Paid search", color: "#F59E0B", pct: "24%", count: "1,642" },
  { name: "Direct", color: "#A1A1AA", pct: "18%", count: "1,231" },
  { name: "Referral", color: "#7C3AED", pct: "8%", count: "547" },
  { name: "Social", color: "#EC4899", pct: "6%", count: "410" },
  { name: "Email", color: "#16A34A", pct: "3%", count: "206" },
];

const sourceMedium = [
  { source: "google / organic", channel: "Organic", channelClass: "bg-blue-50 text-blue-700", sessions: "2,804", pctTotal: "41.0%", barW: 100, barColor: "#2563EB", barOp: 0.6, bounce: "45%", conv: "62" },
  { source: "google / cpc", channel: "Paid", channelClass: "bg-amber-50 text-amber-700", sessions: "1,251", pctTotal: "18.3%", barW: 45, barColor: "#F59E0B", barOp: 0.7, bounce: "52%", conv: "38" },
  { source: "meta / cpc", channel: "Paid", channelClass: "bg-amber-50 text-amber-700", sessions: "391", pctTotal: "5.7%", barW: 14, barColor: "#F59E0B", barOp: 0.7, bounce: "61%", conv: "9" },
  { source: "(direct) / (none)", channel: "Direct", channelClass: "bg-zinc-100 text-zinc-600", sessions: "1,231", pctTotal: "18.0%", barW: 44, barColor: "#A1A1AA", barOp: 1, bounce: "38%", conv: "18" },
  { source: "weddingsonline.ie / referral", channel: "Referral", channelClass: "bg-purple-50 text-purple-700", sessions: "312", pctTotal: "4.6%", barW: 11, barColor: "#7C3AED", barOp: 0.7, bounce: "41%", conv: "8" },
  { source: "bing / organic", channel: "Organic", channelClass: "bg-blue-50 text-blue-700", sessions: "235", pctTotal: "3.4%", barW: 8, barColor: "#2563EB", barOp: 0.4, bounce: "49%", conv: "5" },
  { source: "instagram / social", channel: "Social", channelClass: "bg-pink-50 text-pink-700", sessions: "248", pctTotal: "3.6%", barW: 9, barColor: "#EC4899", barOp: 0.7, bounce: "68%", conv: "3" },
  { source: "facebook / social", channel: "Social", channelClass: "bg-pink-50 text-pink-700", sessions: "162", pctTotal: "2.4%", barW: 6, barColor: "#EC4899", barOp: 0.5, bounce: "72%", conv: "1" },
  { source: "mailchimp / email", channel: "Email", channelClass: "bg-green-50 text-green-700", sessions: "206", pctTotal: "3.0%", barW: 7, barColor: "#16A34A", barOp: 0.7, bounce: "29%", conv: "6" },
];

const topPages = [
  { page: "/", sessions: "2,180", users: "1,890", bounce: "41%", avgTime: "2m 14s", conv: "48" },
  { page: "/flowers/weddings", sessions: "1,040", users: "890", bounce: "38%", avgTime: "3m 02s", conv: "31" },
  { page: "/delivery", sessions: "820", users: "710", bounce: "55%", avgTime: "1m 28s", conv: "22" },
  { page: "/flowers/sympathy", sessions: "490", users: "420", bounce: "44%", avgTime: "2m 45s", conv: "14" },
  { page: "/about", sessions: "380", users: "340", bounce: "62%", avgTime: "0m 58s", conv: "2" },
  { page: "/flowers/birthday", sessions: "290", users: "255", bounce: "49%", avgTime: "1m 52s", conv: "9" },
];

export function Ga4DataTab() {
  return (
    <div className="max-w-[1200px] mx-auto space-y-5">
      {/* Tab controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[13px] text-zinc-500">Google Analytics 4</span>
          <span className="text-[11.5px] text-zinc-400 bg-zinc-100 px-2 py-1 rounded-full">vs. previous period</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[13px] text-zinc-500">Date range:</span>
          <select className="px-2.5 py-1.5 text-[13px] border border-zinc-300 rounded-[5px] text-zinc-700 bg-white outline-none cursor-pointer">
            <option>Last 28 days</option>
            <option>Last 90 days</option>
            <option>Last 12 months</option>
          </select>
        </div>
      </div>

      {/* Metric cards with sparklines */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {metrics.map((m) => (
          <Card key={m.label} className="shadow-sm border-[#f4f4f4]">
            <div className="p-4 px-[18px]">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[12px] font-medium text-zinc-500 mb-1.5">{m.label}</div>
                  <div className="text-[24px] font-bold tracking-tight text-zinc-800 leading-none mb-1">{m.value}</div>
                  <div className="text-[12px] font-medium text-green-600 mt-1">{m.delta}</div>
                </div>
                <svg className="w-[80px] h-[30px] flex-shrink-0" viewBox="0 0 80 30" preserveAspectRatio="none">
                  <path d={sparklines[m.label]} fill="none" stroke={m.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={sparklines[m.label]} fill="none" stroke={m.color} strokeWidth="8" opacity="0.07" />
                </svg>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Sessions evolution + Donut chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {/* Sessions weekly evolution */}
        <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
          <div className="p-4 border-b border-[#f4f4f4]">
            <h3 className="text-[13px] font-semibold text-zinc-800">Sessions — weekly evolution</h3>
          </div>
          <div className="p-4 px-[18px]">
            <div className="flex items-end gap-1 h-[110px]">
              {weeklyData.map((d, i) => (
                <div key={i} className="flex-1 relative group cursor-pointer">
                  <div
                    className="w-full rounded-t-[2px] bg-coral hover:opacity-80 transition-opacity"
                    style={{
                      height: `${d.pct}%`,
                      boxShadow: i === weeklyData.length - 1 ? "0 0 0 2px #FAD0C8" : undefined,
                    }}
                  />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-zinc-900 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {d.v.toLocaleString()}{i === weeklyData.length - 1 ? " ★" : ""}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-1 pt-1.5">
              {weekLabels.map((l, i) => (
                <div key={i} className="flex-1 text-[9.5px] text-zinc-400 text-center">{l}</div>
              ))}
            </div>
          </div>
        </Card>

        {/* Sessions by channel donut */}
        <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
          <div className="p-4 border-b border-[#f4f4f4] flex items-center justify-between">
            <h3 className="text-[13px] font-semibold text-zinc-800">Sessions by channel</h3>
            <span className="text-[11px] text-zinc-400">Last 28 days</span>
          </div>
          <div className="p-4 px-[18px] flex items-center gap-6">
            <svg className="flex-shrink-0" width="110" height="110" viewBox="0 0 110 110">
              <circle r="45" cx="55" cy="55" fill="none" stroke="#DBEAFE" strokeWidth="18" strokeDasharray="282.7" strokeDashoffset="0" />
              <circle r="45" cx="55" cy="55" fill="none" stroke="#2563EB" strokeWidth="18" strokeDasharray="115.9 166.8" strokeDashoffset="0" transform="rotate(-90 55 55)" />
              <circle r="45" cx="55" cy="55" fill="none" stroke="#F59E0B" strokeWidth="18" strokeDasharray="67.8 214.9" strokeDashoffset="-115.9" transform="rotate(-90 55 55)" />
              <circle r="45" cx="55" cy="55" fill="none" stroke="#A1A1AA" strokeWidth="18" strokeDasharray="50.9 231.8" strokeDashoffset="-183.7" transform="rotate(-90 55 55)" />
              <circle r="45" cx="55" cy="55" fill="none" stroke="#7C3AED" strokeWidth="18" strokeDasharray="22.6 260.1" strokeDashoffset="-234.6" transform="rotate(-90 55 55)" />
              <circle r="45" cx="55" cy="55" fill="none" stroke="#EC4899" strokeWidth="18" strokeDasharray="17.0 265.7" strokeDashoffset="-257.2" transform="rotate(-90 55 55)" />
              <circle r="45" cx="55" cy="55" fill="none" stroke="#16A34A" strokeWidth="18" strokeDasharray="8.5 274.2" strokeDashoffset="-274.2" transform="rotate(-90 55 55)" />
              <text x="55" y="51" textAnchor="middle" fontSize="14" fontWeight="700" fill="#09090B">6,840</text>
              <text x="55" y="64" textAnchor="middle" fontSize="9" fill="#71717A">sessions</text>
            </svg>
            <div className="flex flex-col gap-2 flex-1">
              {donutChannels.map((c) => (
                <div key={c.name} className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-[7px]">
                    <div className="w-[9px] h-[9px] rounded-full flex-shrink-0" style={{ background: c.color }} />
                    <span className="text-[12.5px] text-zinc-600">{c.name}</span>
                  </div>
                  <span className="text-[12.5px] font-semibold text-zinc-800">{c.pct} · {c.count}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Source / Medium table */}
      <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
        <div className="p-4 border-b border-[#f4f4f4] flex items-center justify-between">
          <h3 className="text-[13px] font-semibold text-zinc-800">Sessions by source / medium</h3>
          <span className="text-[11px] text-zinc-400">Definitive for multi-campaign clients · sorted by sessions</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-zinc-200">
                <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px]">Source / Medium</th>
                <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px]">Channel</th>
                <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">Sessions</th>
                <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">% of total</th>
                <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px]">Share</th>
                <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">Bounce</th>
                <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">Conversions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f4f4f4]">
              {sourceMedium.map((s) => (
                <tr key={s.source} className="hover:bg-zinc-50/50">
                  <td className="p-3.5 font-medium text-zinc-700">{s.source}</td>
                  <td className="p-3.5">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11.5px] font-medium ${s.channelClass}`}>
                      {s.channel}
                    </span>
                  </td>
                  <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{s.sessions}</td>
                  <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{s.pctTotal}</td>
                  <td className="p-3.5">
                    <div className="w-[80px] h-[5px] bg-zinc-100 rounded-sm overflow-hidden">
                      <div className="h-full rounded-sm" style={{ width: `${s.barW}%`, background: s.barColor, opacity: s.barOp }} />
                    </div>
                  </td>
                  <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{s.bounce}</td>
                  <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{s.conv}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-2.5 bg-zinc-50 border-t border-zinc-100 flex items-center gap-1.5">
          <Info className="w-[13px] h-[13px] text-zinc-400 flex-shrink-0" />
          <span className="text-[11.5px] text-zinc-400">
            Organic SEO accounts for <strong className="text-zinc-600">41%</strong> of sessions and <strong className="text-zinc-600">43.7%</strong> of conversions — the highest converting channel. Google CPC contributes 18.3% sessions at €1.24 cost-per-conversion est.
          </span>
        </div>
      </Card>

      {/* Top pages by traffic */}
      <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
        <div className="p-4 border-b border-[#f4f4f4] flex items-center justify-between">
          <h3 className="text-[13px] font-semibold text-zinc-800">Top pages by traffic</h3>
          <span className="text-[11px] text-zinc-400">All channels combined</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-zinc-200">
                <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px]">Page</th>
                <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">Sessions</th>
                <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">Users</th>
                <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">Bounce rate</th>
                <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">Avg. time</th>
                <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">Conversions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f4f4f4]">
              {topPages.map((p) => (
                <tr key={p.page} className="hover:bg-zinc-50/50">
                  <td className="p-3.5 text-zinc-700">{p.page}</td>
                  <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{p.sessions}</td>
                  <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{p.users}</td>
                  <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{p.bounce}</td>
                  <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{p.avgTime}</td>
                  <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{p.conv}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
