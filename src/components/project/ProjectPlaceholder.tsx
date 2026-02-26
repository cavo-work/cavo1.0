import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProjectPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-20 bg-white border border-dashed border-[#f4f4f4] rounded-xl">
      <div className="w-12 h-12 rounded-full bg-zinc-50 flex items-center justify-center mb-4">
        <Globe className="h-6 w-6 text-zinc-300" />
      </div>
      <h3 className="text-zinc-500 font-semibold mb-1">{label} Content</h3>
      <p className="text-zinc-400 text-sm">Connect your Google account to see live data here.</p>
      <Button className="mt-6 bg-coral hover:bg-coral-light text-white px-6 h-9">
        Connect Account
      </Button>
    </div>
  );
}
