import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { Chrome } from "lucide-react";

interface GoogleConnectButtonProps {
  variant?: "connect" | "reconnect";
}

export function GoogleConnectButton({ variant = "connect" }: GoogleConnectButtonProps) {
  const handleConnect = () => {
    toast({ title: "Coming soon", description: "Google account connection will be available soon." });
  };

  return (
    <Button
      size="sm"
      variant={variant === "reconnect" ? "outline" : "default"}
      onClick={handleConnect}
      className={
        variant === "reconnect"
          ? "h-7 text-[11px] border-amber-200 text-amber-600 hover:bg-amber-50"
          : "h-7 text-[11px] bg-coral hover:bg-coral-light text-white shadow-none"
      }
    >
      <Chrome className="h-3 w-3 mr-1" />
      {variant === "reconnect" ? "Reconnect Google" : "Connect Google"}
    </Button>
  );
}
