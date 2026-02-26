import { Card } from "@/components/ui/card";
import { Info } from "lucide-react";

/* ─── Mockup-accurate data ─── */

const metrics = [
  { label: "Total clicks", value: "4,218", delta: "↑ 12% vs prev. period", color: "var(--coral, #E8503A)", spark: "M0,24 L12,21 L24,19 L36,15 L48,12 L60,9 L72,7 L80,5" },
  { label: "Impressions", value: "38,410", delta: "↑ 8% vs prev. period", color: "#2563EB", spark: "M0,26 L12,23 L24,22 L36,18 L48,15 L60,14 L72,11 L80,9" },
  { label: "Avg. CTR", value: "11.0%", delta: "↑ 0.4pp vs prev.", color: "#16A34A", spark: "M0,22 L12,21 L24,20 L36,19 L48,17 L60,15 L72,14 L80,12" },
  { label: "Avg. position", value: "14.3", delta: "↑ 2.1 positions", color: "#16A34A", spark: "M0,8 L12,10 L24,11 L36,13 L48,16 L60,18 L72,20 L80,22" },
];

const clicksWeekly = [
  { v: 2841, pct: 47 }, { v: 3012, pct: 51 }, { v: 2790, pct: 44 }, { v: 3380, pct: 59 },
  { v: 3210, pct: 55 }, { v: 3650, pct: 67 }, { v: 3540, pct: 64 }, { v: 3890, pct: 73 },
  { v: 3720, pct: 70 }, { v: 4010, pct: 79 }, { v: 4180, pct: 83 }, { v: 4218, pct: 90 },
];

const impressionsWeekly = [
  { v: 28100, pct: 52 }, { v: 29400, pct: 56 }, { v: 27800, pct: 50 }, { v: 31200, pct: 61 },
  { v: 30500, pct: 58 }, { v: 33800, pct: 68 }, { v: 32900, pct: 65 }, { v: 35400, pct: 72 },
  { v: 34600, pct: 69 }, { v: 36900, pct: 76 }, { v: 37800, pct: 80 }, { v: 38410, pct: 88 },
];

const weekLabels = ["w1 Nov", "", "w3", "", "w1 Dec", "", "w3", "", "w1 Jan", "", "w3", "Now"];

const dualData = [
  { ctr: "9.8%", ctrH: 56, pos: "18.5", posH: 72 },
  { ctr: "10.1%", ctrH: 58, pos: "18.0", posH: 70 },
  { ctr: "9.6%", ctrH: 55, pos: "17.4", posH: 68 },
  { ctr: "10.4%", ctrH: 60, pos: "16.8", posH: 65 },
  { ctr: "10.6%", ctrH: 62, pos: "16.2", posH: 63 },
  { ctr: "10.8%", ctrH: 64, pos: "15.6", posH: 60 },
  { ctr: "10.7%", ctrH: 63, pos: "15.1", posH: 58 },
  { ctr: "10.9%", ctrH: 65, pos: "14.8", posH: 55 },
  { ctr: "10.8%", ctrH: 66, pos: "14.5", posH: 52 },
  { ctr: "10.9%", ctrH: 67, pos: "14.1", posH: 49 },
  { ctr: "11.0%", ctrH: 68, pos: "14.3", posH: 47 },
  { ctr: "11.0%", ctrH: 70, pos: "14.3", posH: 46 },
];

const topQueries = [
  { query: "florist dublin", clicks: "892", impressions: "5,210", ctr: "17.1%", pos: "4.0", posClass: "text-green-600" },
  { query: "flower delivery dublin", clicks: "510", impressions: "6,800", ctr: "7.5%", pos: "18.2", posClass: "text-amber-600" },
  { query: "wedding flowers ireland", clicks: "380", impressions: "2,900", ctr: "13.1%", pos: "11.4", posClass: "text-amber-600" },
  { query: "bloom and co flowers", clicks: "340", impressions: "360", ctr: "94.4%", pos: "1.1", posClass: "text-green-600" },
  { query: "sympathy flowers ireland", clicks: "210", impressions: "2,100", ctr: "10.0%", pos: "31.0", posClass: "text-zinc-400" },
  { query: "birthday bouquet delivery", clicks: "190", impressions: "1,800", ctr: "10.6%", pos: "22.4", posClass: "text-amber-600" },
  { query: "corporate flowers dublin", clicks: "155", impressions: "1,100", ctr: "14.1%", pos: "15.3", posClass: "text-amber-600" },
];

const topPages = [
  { page: "/", clicks: "1,420", impressions: "12,400", ctr: "11.5%", pos: "6.2", posClass: "text-green-600" },
  { page: "/flowers/weddings", clicks: "680", impressions: "4,900", ctr: "13.9%", pos: "12.1", posClass: "text-amber-600" },
  { page: "/delivery", clicks: "540", impressions: "7,100", ctr: "7.6%", pos: "19.4", posClass: "text-amber-600" },
  { page: "/flowers/sympathy", clicks: "310", impressions: "3,800", ctr: "8.2%", pos: "28.3", posClass: "text-zinc-400" },
  { page: "/about", clicks: "210", impressions: "1,600", ctr: "13.1%", pos: "8.0", posClass: "text-green-600" },
  { page: "/flowers/birthday", clicks: "185", impressions: "2,200", ctr: "8.4%", pos: "21.5", posClass: "text-amber-600" },
];

export function GscDataTab() {
  return (
    <div className="max-w-[1200px] mx-auto space-y-5">
      {/* Header controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[13px] text-zinc-500">Google Search Console</span>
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
                  <path d={m.spark} fill="none" stroke={m.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={m.spark} fill="none" stroke={m.color} strokeWidth="8" opacity="0.07" />
                </svg>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Clicks + Impressions evolution side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {/* Clicks */}
        <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
          <div className="p-4 border-b border-[#f4f4f4]">
            <h3 className="text-[13px] font-semibold text-zinc-800">Clicks — weekly evolution</h3>
          </div>
          <div className="p-4 px-[18px]">
            <div className="flex items-end gap-1 h-[110px]">
              {clicksWeekly.map((d, i) => (
                <div key={i} className="flex-1 relative group cursor-pointer">
                  <div
                    className="w-full rounded-t-[2px] bg-coral hover:opacity-80 transition-opacity"
                    style={{
                      height: `${d.pct}%`,
                      boxShadow: i === clicksWeekly.length - 1 ? "0 0 0 2px #FAD0C8" : undefined,
                    }}
                  />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-zinc-900 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {d.v.toLocaleString()}{i === clicksWeekly.length - 1 ? " ★" : ""}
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

        {/* Impressions */}
        <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
          <div className="p-4 border-b border-[#f4f4f4]">
            <h3 className="text-[13px] font-semibold text-zinc-800">Impressions — weekly evolution</h3>
          </div>
          <div className="p-4 px-[18px]">
            <div className="flex items-end gap-1 h-[110px]">
              {impressionsWeekly.map((d, i) => (
                <div key={i} className="flex-1 relative group cursor-pointer">
                  <div
                    className="w-full rounded-t-[2px] bg-blue-600 transition-opacity hover:opacity-80"
                    style={{
                      height: `${d.pct}%`,
                      opacity: i === impressionsWeekly.length - 1 ? 1 : 0.55 + (i * 0.03),
                    }}
                  />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-zinc-900 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {d.v.toLocaleString()}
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
      </div>

      {/* CTR & Avg. Position dual chart */}
      <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
        <div className="p-4 border-b border-[#f4f4f4] flex items-center justify-between">
          <h3 className="text-[13px] font-semibold text-zinc-800">CTR &amp; Avg. Position — evolution</h3>
          <div className="flex items-center gap-3.5">
            <span className="flex items-center gap-[5px] text-[11.5px] text-zinc-500">
              <span className="inline-block w-[10px] h-[3px] rounded-sm bg-coral" />CTR %
            </span>
            <span className="flex items-center gap-[5px] text-[11.5px] text-zinc-500">
              <span className="inline-block w-[10px] h-[3px] rounded-sm bg-blue-200" />Position
            </span>
          </div>
        </div>
        <div className="p-4 px-[18px]">
          <div className="flex items-end gap-[3px] h-[100px]">
            {dualData.map((d, i) => (
              <div key={i} className="flex-1 flex items-end gap-[1px] group relative">
                <div
                  className="flex-1 rounded-t-[2px] bg-coral"
                  style={{ height: `${d.ctrH}px`, opacity: i === dualData.length - 1 ? 1 : 0.85 }}
                  title={`CTR ${d.ctr}`}
                />
                <div
                  className="flex-1 rounded-t-[2px]"
                  style={{
                    height: `${d.posH}px`,
                    background: i === dualData.length - 1 ? "#2563EB" : "#BFDBFE",
                    opacity: i === dualData.length - 1 ? 0.35 : 1,
                  }}
                  title={`Pos ${d.pos}`}
                />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-zinc-900 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  CTR {d.ctr} · Pos {d.pos}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-zinc-400 pt-1">
            <span>Nov</span><span /><span>Dec</span><span /><span>Jan</span><span /><span>Feb</span>
          </div>
        </div>
      </Card>

      {/* Top queries + Top pages side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {/* Top queries */}
        <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
          <div className="p-4 border-b border-[#f4f4f4] flex items-center justify-between">
            <h3 className="text-[13px] font-semibold text-zinc-800">Top queries</h3>
            <span className="text-[11px] text-zinc-400">Last 28 days · sorted by clicks</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-zinc-200">
                  <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px]">Query</th>
                  <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">Clicks</th>
                  <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">Impr.</th>
                  <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">CTR</th>
                  <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">Pos.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f4f4f4]">
                {topQueries.map((q) => (
                  <tr key={q.query} className="hover:bg-zinc-50/50">
                    <td className="p-3.5 text-zinc-700">{q.query}</td>
                    <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{q.clicks}</td>
                    <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{q.impressions}</td>
                    <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{q.ctr}</td>
                    <td className={`p-3.5 text-right font-semibold tabular-nums ${q.posClass}`}>{q.pos}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Top pages */}
        <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
          <div className="p-4 border-b border-[#f4f4f4] flex items-center justify-between">
            <h3 className="text-[13px] font-semibold text-zinc-800">Top pages</h3>
            <span className="text-[11px] text-zinc-400">Last 28 days · sorted by clicks</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-zinc-200">
                  <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px]">Page</th>
                  <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">Clicks</th>
                  <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">Impr.</th>
                  <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">CTR</th>
                  <th className="p-3.5 text-zinc-500 font-semibold text-[11.5px] text-right">Pos.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f4f4f4]">
                {topPages.map((p) => (
                  <tr key={p.page} className="hover:bg-zinc-50/50">
                    <td className="p-3.5 text-zinc-700">{p.page}</td>
                    <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{p.clicks}</td>
                    <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{p.impressions}</td>
                    <td className="p-3.5 text-right font-medium text-zinc-800 tabular-nums">{p.ctr}</td>
                    <td className={`p-3.5 text-right font-semibold tabular-nums ${p.posClass}`}>{p.pos}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
