import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

serve(async (req) => {
  try {
    const url = new URL(req.url);
    const code = url.searchParams.get("code");
    const stateEncoded = url.searchParams.get("state");
    const error = url.searchParams.get("error");

    if (error) {
      return new Response(`<html><body><script>window.opener?.postMessage({type:'google-oauth-error',error:'${error}'},'*');window.close();</script>OAuth error: ${error}</body></html>`, {
        headers: { "Content-Type": "text/html" },
      });
    }

    if (!code || !stateEncoded) {
      return new Response("Missing code or state", { status: 400 });
    }

    const state = JSON.parse(atob(stateEncoded));
    const { projectId, redirectUri } = state;

    const GOOGLE_CLIENT_ID = Deno.env.get("GOOGLE_CLIENT_ID");
    const GOOGLE_CLIENT_SECRET = Deno.env.get("GOOGLE_CLIENT_SECRET");
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
      throw new Error("Google OAuth credentials not configured");
    }

    const callbackUrl = `${SUPABASE_URL}/functions/v1/google-oauth-callback`;

    // Exchange code for tokens
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: GOOGLE_CLIENT_ID,
        client_secret: GOOGLE_CLIENT_SECRET,
        redirect_uri: callbackUrl,
        grant_type: "authorization_code",
      }),
    });

    const tokens = await tokenRes.json();
    if (tokens.error) {
      throw new Error(`Token exchange failed: ${tokens.error_description || tokens.error}`);
    }

    const expiresAt = new Date(Date.now() + tokens.expires_in * 1000).toISOString();

    // Store tokens in project record using service role
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const { error: updateError } = await supabase
      .from("projects")
      .update({
        google_access_token: tokens.access_token,
        google_refresh_token: tokens.refresh_token || null,
        google_token_expiry: expiresAt,
      })
      .eq("id", projectId);

    if (updateError) {
      throw new Error(`Failed to store tokens: ${updateError.message}`);
    }

    // Redirect back to app with success message
    const successRedirect = `${redirectUri}?google_connected=true`;
    return new Response(`<html><body><script>window.location.href="${successRedirect}";</script>Redirecting...</body></html>`, {
      headers: { "Content-Type": "text/html" },
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    console.error("Google OAuth callback error:", msg);
    return new Response(`<html><body><h2>Connection failed</h2><p>${msg}</p></body></html>`, {
      status: 500,
      headers: { "Content-Type": "text/html" },
    });
  }
});
