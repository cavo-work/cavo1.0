import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, RefreshCw } from "lucide-react";
import { toast } from "sonner";

interface Keyword {
  keyword: string;
  volume: number;
  volBar: number;
  difficulty: number;
  diffClass: string;
  position: number | null;
  posClass: string;
  change: string;
  changeColor: string;
}

const initialKeywords: Keyword[] = [
  { keyword: "florist dublin", volume: 2400, volBar: 80, difficulty: 72, diffClass: "bg-red-50 text-red-600", position: 4, posClass: "text-green-600", change: "↑ 3", changeColor: "text-green-600" },
  { keyword: "flower delivery dublin", volume: 1600, volBar: 53, difficulty: 68, diffClass: "bg-red-50 text-red-600", position: 18, posClass: "text-amber-500", change: "↑ 2", changeColor: "text-green-600" },
  { keyword: "wedding flowers ireland", volume: 880, volBar: 29, difficulty: 54, diffClass: "bg-amber-50 text-amber-600", position: 11, posClass: "text-amber-500", change: "→", changeColor: "text-zinc-400" },
  { keyword: "sympathy flowers ireland", volume: 590, volBar: 20, difficulty: 41, diffClass: "bg-amber-50 text-amber-600", position: 31, posClass: "text-zinc-400", change: "↓ 4", changeColor: "text-red-600" },
  { keyword: "birthday bouquet delivery", volume: 1100, volBar: 38, difficulty: 28, diffClass: "bg-green-50 text-green-600", position: 22, posClass: "text-amber-500", change: "↑ 5", changeColor: "text-green-600" },
  { keyword: "corporate flowers dublin", volume: 650, volBar: 22, difficulty: 33, diffClass: "bg-green-50 text-green-600", position: 15, posClass: "text-amber-500", change: "↑ 1", changeColor: "text-green-600" },
];

export function KeywordsTab() {
  const [keywords, setKeywords] = useState<Keyword[]>(initialKeywords);
  const [newKeyword, setNewKeyword] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const handleAdd = () => {
    const trimmed = newKeyword.trim();
    if (!trimmed) {
      toast.error("Please enter a keyword to track.");
      return;
    }
    if (keywords.some((k) => k.keyword.toLowerCase() === trimmed.toLowerCase())) {
      toast.error("This keyword is already being tracked.");
      return;
    }
    const entry: Keyword = {
      keyword: trimmed,
      volume: 0,
      volBar: 0,
      difficulty: 0,
      diffClass: "bg-zinc-100 text-zinc-500",
      position: null,
      posClass: "text-zinc-400",
      change: "—",
      changeColor: "text-zinc-400",
    };
    setKeywords((prev) => [...prev, entry]);
    setNewKeyword("");
    toast.success(`"${trimmed}" added — data will appear after the next refresh.`);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    // Simulate a data refresh with a short delay
    setTimeout(() => {
      setRefreshing(false);
      toast.success("Keyword rankings refreshed.");
    }, 1200);
  };

  return (
    <div className="max-w-[1200px] mx-auto space-y-4">
      {/* Add keyword row */}
      <div className="flex items-center gap-2">
        <Input
          value={newKeyword}
          onChange={(e) => setNewKeyword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Add a keyword to track…"
          className="flex-1 h-9 text-[13.5px] border-zinc-300 focus-visible:ring-coral focus-visible:border-coral"
        />
        <Button
          size="sm"
          onClick={handleAdd}
          className="h-9 bg-coral hover:bg-coral-light text-white font-medium text-[13px] shadow-none gap-1.5"
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          disabled={refreshing}
          className="h-9 border-zinc-200 text-zinc-600 font-medium text-[13px] hover:bg-zinc-50 gap-1.5"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
          {refreshing ? "Refreshing…" : "Refresh"}
        </Button>
      </div>

      {/* Keywords table */}
      <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#f4f4f4]">
                <th className="p-3.5 px-4 text-zinc-500 font-semibold text-[11.5px]">Keyword</th>
                <th className="p-3.5 px-4 text-zinc-500 font-semibold text-[11.5px] text-right">Volume</th>
                <th className="p-3.5 px-4 text-zinc-500 font-semibold text-[11.5px]">Difficulty</th>
                <th className="p-3.5 px-4 text-zinc-500 font-semibold text-[11.5px] text-right">Position</th>
                <th className="p-3.5 px-4 text-zinc-500 font-semibold text-[11.5px] text-right">Change</th>
              </tr>
            </thead>
            <tbody>
              {keywords.map((k) => (
                <tr key={k.keyword} className="border-b last:border-b-0 hover:bg-zinc-50/60 transition-colors border-[#f4f4f4]">
                  <td className="p-3.5 px-4 text-zinc-700">{k.keyword}</td>
                  <td className="p-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-[50px] h-1 bg-zinc-100 rounded-sm flex-shrink-0">
                        <div className="h-full bg-coral rounded-sm" style={{ width: `${k.volBar}%` }} />
                      </div>
                      <span className="text-zinc-800 font-medium tabular-nums">{k.volume.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="p-3.5 px-4">
                    <span className={`inline-block text-[11px] font-semibold px-[7px] py-[2px] rounded-full ${k.diffClass}`}>
                      {k.difficulty}
                    </span>
                  </td>
                  <td className={`p-3.5 px-4 text-right font-semibold tabular-nums ${k.posClass}`}>
                    {k.position !== null ? k.position : "—"}
                  </td>
                  <td className={`p-3.5 px-4 text-right font-medium tabular-nums ${k.changeColor}`}>{k.change}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <p className="text-[12px] text-zinc-400">Data via DataForSEO · refreshed 19 Feb 2026</p>
    </div>
  );
}
