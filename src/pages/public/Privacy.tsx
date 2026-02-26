import { Link } from "react-router-dom";

export default function Privacy() {
  return (
    <div className="font-sans antialiased bg-white text-zinc-900" style={{ scrollBehavior: "smooth" }}>
      {/* NAV */}
      <nav className="sticky top-0 z-[100] bg-white/88 backdrop-blur-[14px] border-b border-zinc-200 h-[58px] flex items-center justify-between" style={{ padding: "0 max(24px, calc((100vw - 1080px)/2))" }}>
        <Link to="/" className="text-[18px] font-bold tracking-[-0.5px] text-zinc-950 no-underline">cav<span className="text-coral">o</span></Link>
        <div className="flex gap-2 items-center">
          <Link to="/login?tab=login" className="px-[14px] py-[6px] text-[13.5px] font-medium text-zinc-600 no-underline rounded-[5px] transition-all hover:text-zinc-900 hover:bg-zinc-100">Log in</Link>
          <Link to="/login?tab=signup" className="px-4 py-[7px] text-[13.5px] font-medium text-white bg-coral no-underline rounded-[5px] transition-all hover:bg-coral-light">Start free trial</Link>
        </div>
      </nav>

      {/* HERO */}
      <div className="border-b border-zinc-200" style={{ background: "linear-gradient(160deg, #FDF2F0 0%, white 60%)", padding: "64px max(24px, calc((100vw - 1080px)/2)) 52px" }}>
        <div className="text-[12px] font-semibold text-coral uppercase tracking-[1px] mb-3">Legal</div>
        <h1 className="text-[40px] font-bold tracking-[-1.5px] text-zinc-950 mb-3">Privacy Policy</h1>
        <div className="text-[13.5px] text-zinc-500 flex gap-5 flex-wrap">
          <span className="flex items-center gap-[6px]">
            <svg viewBox="0 0 24 24" className="w-[13px] h-[13px] stroke-zinc-400 fill-none" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
            Effective: 19 February 2026
          </span>
          <span className="flex items-center gap-[6px]">
            <svg viewBox="0 0 24 24" className="w-[13px] h-[13px] stroke-zinc-400 fill-none" strokeWidth="1.5"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>
            Last updated: 19 February 2026
          </span>
        </div>
      </div>

      {/* BODY */}
      <div className="max-w-[720px] mx-auto px-6" style={{ padding: "56px 24px 100px" }}>
        <div className="bg-coral-bg border border-coral-border rounded-lg p-[16px_18px] mb-10 text-[14px] text-zinc-700 leading-[1.65]">
          <strong className="text-zinc-900">Plain English summary:</strong> Cavo stores only what's needed to run your account. We connect to Google on your behalf to fetch SEO data — we never share it, sell it, or use it for advertising. You can delete your account and data at any time.
        </div>

        {[
          { title: "1. Overview", content: <><p>Cavo ("we", "us", "our") is a SaaS product operated at cavo.work. This Privacy Policy explains what personal data we collect, why we collect it, and how we protect it when you use Cavo's website and application.</p><p>By creating a Cavo account or using our services, you agree to the collection and use of information as described in this policy. If you do not agree, please do not use Cavo.</p><p>Cavo serves users primarily in the European Economic Area and processes personal data in accordance with the General Data Protection Regulation (GDPR). We act as the data controller for your account data.</p></> },
          { title: "2. Information we collect", content: <><h3 className="text-[15px] font-semibold text-zinc-800 mt-5 mb-2">Account information</h3><p>When you create a Cavo account we collect your name and email address. If you sign up via Google OAuth, we receive your name and email from Google. We do not receive or store your Google account password.</p><h3 className="text-[15px] font-semibold text-zinc-800 mt-5 mb-2">Billing information</h3><p>Payment is handled by Stripe. We never see or store your full card number. Stripe shares with us only what is necessary for billing management: your customer ID, subscription status, and invoice history.</p><h3 className="text-[15px] font-semibold text-zinc-800 mt-5 mb-2">Project data</h3><p>To use Cavo you create client projects. Each project contains a client name, website URL, and the client's email address for report delivery. This is stored securely in our database and is only accessible by you.</p><h3 className="text-[15px] font-semibold text-zinc-800 mt-5 mb-2">Usage data</h3><p>We collect standard server logs and analytics data about how you interact with the application — pages visited, features used, errors encountered. This is used solely to improve the product. We do not sell or share this data with advertisers.</p></> },
          { title: "3. How we use your information", content: <><p>We use the information we collect to:</p><ul><li>Provide, operate, and maintain the Cavo application</li><li>Process your subscription and send billing receipts</li><li>Send automated SEO reports to your clients on your behalf</li><li>Send you product updates, important notices, and support responses</li><li>Improve and develop Cavo's features</li><li>Respond to your support requests</li><li>Comply with legal obligations</li></ul><p>We do not use your data or your clients' data for advertising, profiling, or sale to third parties.</p></> },
          { title: "4. Google data", content: <><p>Cavo connects to Google Search Console, Google Analytics 4, and Google Drive on your behalf using OAuth 2.0. When you authorise this connection, Google grants Cavo access tokens that allow us to:</p><ul><li>Read search performance data from Google Search Console (clicks, impressions, CTR, keyword positions)</li><li>Read analytics data from Google Analytics 4 (sessions, users, bounce rate, conversions)</li><li>Create and manage files in a dedicated folder in your Google Drive</li></ul><p>We store your OAuth access token and refresh token encrypted in our database. These are used only to make authorised API calls on your behalf. We do not share your Google data with any third party, use it to train AI models, or retain it after you disconnect your account.</p><p>Google data fetched from the API is displayed in the Cavo interface on demand. It is not stored in our database — it is fetched live each time you view it and discarded after display.</p><p>You can revoke Cavo's access to your Google account at any time by visiting <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener" className="text-coral no-underline hover:underline">myaccount.google.com/permissions</a>. Revoking access will stop Cavo from fetching new Google data but will not delete reports already generated.</p><p>Our use and transfer of information received from Google APIs complies with the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener" className="text-coral no-underline hover:underline">Google API Services User Data Policy</a>, including the Limited Use requirements.</p></> },
          { title: "5. Third-party services", content: <><p>Cavo integrates with the following third-party services to operate. Each has its own privacy policy:</p><ul><li><strong>Supabase</strong> — database and authentication hosting.</li><li><strong>Stripe</strong> — payment processing. Card data is handled exclusively by Stripe.</li><li><strong>Resend</strong> — transactional email delivery. Used to send automated reports to your clients.</li><li><strong>Apify</strong> — website crawling for technical SEO audits. Only the client's public website URL is sent.</li><li><strong>DataForSEO</strong> — keyword research and SERP data. Only keyword strings and domain names are sent.</li><li><strong>Anthropic (Claude API)</strong> — AI-powered analysis. Project context data including GSC metrics and audit summaries is sent to Anthropic's API to generate insights and report narratives. This data is not used by Anthropic to train models.</li><li><strong>Vercel</strong> — application hosting and deployment.</li></ul><p>We do not sell, rent, or trade your personal data to any third party for marketing purposes.</p></> },
          { title: "6. Data retention", content: <><p>We retain your account data for as long as your account is active. If you cancel your subscription, your data is retained for 30 days to allow for reactivation, then deleted permanently.</p><p>Reports uploaded to your Google Drive are not deleted by Cavo when your account closes — you retain full control over your Drive files.</p><p>You can request deletion of your account and all associated data at any time by emailing <a href="mailto:hello@cavo.work" className="text-coral no-underline hover:underline">hello@cavo.work</a> or using the delete account option in Settings.</p></> },
          { title: "7. Your rights", content: <><p>If you are located in the European Economic Area, you have the following rights under the GDPR:</p><ul><li><strong>Right to access</strong> — request a copy of the personal data we hold about you</li><li><strong>Right to rectification</strong> — request correction of inaccurate data</li><li><strong>Right to erasure</strong> — request deletion of your personal data</li><li><strong>Right to restriction</strong> — request that we limit how we process your data</li><li><strong>Right to data portability</strong> — request your data in a structured, machine-readable format</li><li><strong>Right to object</strong> — object to certain types of processing</li><li><strong>Right to withdraw consent</strong> — where processing is based on consent, you may withdraw it at any time</li></ul><p>To exercise any of these rights, email us at <a href="mailto:hello@cavo.work" className="text-coral no-underline hover:underline">hello@cavo.work</a>. We will respond within 30 days.</p></> },
          { title: "8. Security", content: <><p>Our security measures include:</p><ul><li>All data transmitted between your browser and Cavo is encrypted via HTTPS/TLS</li><li>OAuth tokens are stored encrypted at rest in our database</li><li>API keys are stored as environment variables and never exposed to the frontend</li><li>Row-Level Security policies in our database ensure users can only access their own data</li><li>Stripe handles all card data — we never see or store payment credentials</li></ul><p>No method of transmission over the internet is 100% secure. If you believe your account has been compromised, contact us immediately at <a href="mailto:hello@cavo.work" className="text-coral no-underline hover:underline">hello@cavo.work</a>.</p></> },
          { title: "9. Cookies", content: <><p>Cavo uses only essential cookies required to operate the application — specifically, session cookies to keep you logged in. We do not use tracking cookies, advertising cookies, or third-party analytics cookies.</p><p>You can disable cookies in your browser settings, but doing so will prevent you from logging into Cavo.</p></> },
          { title: "10. Changes to this policy", content: <p>We may update this Privacy Policy from time to time. When we make significant changes, we will notify you by email at least 14 days before the changes take effect. Continued use of Cavo after changes take effect constitutes your acceptance of the updated policy.</p> },
          { title: "11. Contact", content: <><p>If you have questions about this Privacy Policy or how we handle your data, please contact us:</p><div className="bg-zinc-50 border border-zinc-200 rounded-[14px] p-[22px] mt-2"><p className="mb-2"><strong>Cavo</strong></p><p className="mb-2">Email: <a href="mailto:hello@cavo.work" className="text-coral font-medium no-underline hover:underline">hello@cavo.work</a></p><p className="mb-0">Website: <a href="https://cavo.work" className="text-coral font-medium no-underline hover:underline">cavo.work</a></p></div></> },
        ].map((s, i) => (
          <div key={i} className="mb-12">
            <h2 className="text-[19px] font-bold tracking-[-0.3px] text-zinc-950 mb-[14px] pb-3 border-b border-zinc-200">{s.title}</h2>
            <div className="[&_p]:text-[15px] [&_p]:text-zinc-600 [&_p]:leading-[1.8] [&_p]:mb-3 [&_ul]:my-2 [&_ul]:ml-5 [&_li]:text-[15px] [&_li]:text-zinc-600 [&_li]:leading-[1.8] [&_li]:mb-[5px]">{s.content}</div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <footer className="bg-zinc-950 border-t border-zinc-800 flex items-center justify-between flex-wrap gap-3" style={{ padding: "28px max(24px, calc((100vw - 1080px)/2))" }}>
        <div className="text-[16px] font-bold text-white tracking-[-0.3px]">cav<span className="text-coral">o</span></div>
        <div className="flex gap-5">
          <Link to="/#features" className="text-[12.5px] text-zinc-500 hover:text-zinc-300 transition-colors no-underline">Features</Link>
          <Link to="/#pricing" className="text-[12.5px] text-zinc-500 hover:text-zinc-300 transition-colors no-underline">Pricing</Link>
          <Link to="/privacy" className="text-[12.5px] text-zinc-500 hover:text-zinc-300 transition-colors no-underline">Privacy policy</Link>
          <Link to="/terms" className="text-[12.5px] text-zinc-500 hover:text-zinc-300 transition-colors no-underline">Terms</Link>
          <a href="mailto:cavo.work@gmail.com" className="text-[12.5px] text-zinc-500 hover:text-zinc-300 transition-colors no-underline">Contact</a>
        </div>
        <div className="text-[12px] text-zinc-600">© 2026 Cavo · cavo.work</div>
      </footer>
    </div>
  );
}
