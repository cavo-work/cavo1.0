import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export function useOnboardingCheck() {
  const { user, loading: authLoading } = useAuth();
  const [onboardingComplete, setOnboardingComplete] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setOnboardingComplete(null);
      setLoading(false);
      return;
    }

    supabase
      .from("users")
      .select("onboarding_complete")
      .eq("id", user.id)
      .single()
      .then(({ data, error }) => {
        if (error || !data) {
          setOnboardingComplete(false);
        } else {
          setOnboardingComplete(data.onboarding_complete);
        }
        setLoading(false);
      });
  }, [user, authLoading]);

  return { onboardingComplete, loading: loading || authLoading };
}
