import { Link } from "react-router-dom";

export default function Terms() {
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
        <h1 className="text-[40px] font-bold tracking-[-1.5px] text-zinc-950 mb-3">Terms of Service</h1>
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
      <div className="max-w-[720px] mx-auto" style={{ padding: "56px 24px 100px" }}>
        <div className="bg-coral-bg border border-coral-border rounded-lg p-[16px_18px] mb-10 text-[14px] text-zinc-700 leading-[1.65]">
          <strong className="text-zinc-900">Plain English summary:</strong> Use Cavo fairly, pay for your subscription, and don't misuse the service. Your data is yours. We can terminate accounts that violate these terms. These terms are governed by the laws of Romania.
        </div>

        {[
          { title: "1. Acceptance of terms", content: <><p>By accessing or using Cavo ("the Service") at cavo.work, you agree to be bound by these Terms of Service. If you are using Cavo on behalf of a business, you represent that you have the authority to bind that business to these terms.</p><p>If you do not agree to these terms, you may not access or use the Service.</p></> },
          { title: "2. Description of service", content: <><p>Cavo is a SaaS application designed for freelance SEO specialists. The Service connects to Google Search Console, Google Analytics 4, Google Drive, and third-party data providers to help users manage client SEO projects, generate reports, run technical audits, and research keywords.</p><p>We reserve the right to modify, suspend, or discontinue any part of the Service at any time. We will provide reasonable notice for significant changes that affect your use of the Service.</p></> },
          { title: "3. Accounts", content: <><p>You must create an account to use Cavo. You are responsible for maintaining the confidentiality of your login credentials and for all activity that occurs under your account.</p><p>You must provide accurate, current, and complete information when creating your account and keep it updated. You may not share your account credentials with others or create accounts on behalf of someone else without their consent.</p><p>You must be at least 18 years old to create a Cavo account. If you become aware of any unauthorised use of your account, please notify us immediately at <a href="mailto:hello@cavo.work" className="text-coral no-underline hover:underline">hello@cavo.work</a>.</p></> },
          { title: "4. Subscriptions and billing", content: <><p>Cavo offers three paid subscription plans: Starter (€29/month), Growth (€49/month), and Pro (€79/month). Pro users may also purchase add-on project packs at €35/month each, up to a maximum of two packs.</p><p>All subscriptions are billed monthly in advance. Payments are processed by Stripe. By providing payment details, you authorise Cavo to charge your payment method at the start of each billing period.</p><p>Subscriptions automatically renew unless cancelled before the renewal date. You can cancel or change your plan at any time from the Billing section in Settings. Cancellation takes effect at the end of the current billing period — you retain access until then.</p><p>We do not offer refunds for partial billing periods. If you believe you have been charged in error, contact us at <a href="mailto:hello@cavo.work" className="text-coral no-underline hover:underline">hello@cavo.work</a> within 14 days of the charge.</p><p>We reserve the right to change subscription pricing. We will notify you by email at least 30 days before any price change takes effect.</p></> },
          { title: "5. Free trial", content: <><p>New accounts receive a 14-day free trial. A valid payment method is required to start the trial. You will not be charged until day 15.</p><p>If you cancel before day 15, your payment method will not be charged. If you do not cancel, your subscription begins automatically and your payment method will be charged on day 15 at the rate of your selected plan.</p><p>Trial abuse — including creating multiple accounts to extend trial access — may result in account termination.</p></> },
          { title: "6. Acceptable use", content: <><p>You agree to use Cavo only for lawful purposes and in accordance with these terms. You may not:</p><ul><li>Use the Service to violate any applicable laws or regulations</li><li>Attempt to gain unauthorised access to the Service, other accounts, or our infrastructure</li><li>Reverse engineer, decompile, or attempt to extract the source code of the Service</li><li>Resell, sublicense, or provide access to the Service to third parties without our written consent</li><li>Use the Service in any way that could damage, disable, or overburden our infrastructure</li><li>Use the Service to manage projects or clients in violation of Google's API Terms of Service</li></ul></> },
          { title: "7. Your data", content: <><p>You retain ownership of all data you input into Cavo — client names, project details, and reports you create. We do not claim any intellectual property rights over your data.</p><p>By using the Service, you grant Cavo a limited, non-exclusive licence to store, process, and transmit your data solely as necessary to provide the Service to you.</p><p>You are responsible for ensuring that any client data you input into Cavo — including client email addresses — is handled in compliance with applicable data protection laws, including obtaining any necessary consents from your clients for receiving automated reports.</p><p>For full details of how we handle personal data, please see our <Link to="/privacy" className="text-coral no-underline hover:underline">Privacy Policy</Link>.</p></> },
          { title: "8. Google API usage", content: <><p>Cavo integrates with Google APIs (Search Console, Analytics 4, Drive) via OAuth 2.0 on your behalf. By connecting your Google account, you authorise Cavo to access these services using the permissions you grant.</p><p>Your use of Google services through Cavo is additionally subject to <a href="https://policies.google.com/terms" target="_blank" rel="noopener" className="text-coral no-underline hover:underline">Google's Terms of Service</a>. Cavo's use of data obtained via Google APIs complies with the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener" className="text-coral no-underline hover:underline">Google API Services User Data Policy</a>, including the Limited Use requirements.</p></> },
          { title: "9. Intellectual property", content: <><p>The Cavo application, including its design, code, and branding, is owned by Cavo and protected by applicable intellectual property laws. You may not copy, reproduce, or create derivative works of the Service without our prior written consent.</p><p>The Cavo name and logo are trademarks of Cavo. You may not use them without our express written permission.</p></> },
          { title: "10. Disclaimer of warranties", content: <><p>Cavo is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that the Service will be uninterrupted, error-free, or free from harmful components.</p><p>We make no warranty regarding the accuracy of data retrieved from third-party sources including Google Search Console, Google Analytics 4, and DataForSEO. You are responsible for verifying the accuracy of any data before relying on it for business decisions.</p><p>AI-generated content (including report narratives and audit summaries) is provided for informational purposes only and does not constitute professional SEO advice.</p></> },
          { title: "11. Limitation of liability", content: <><p>To the maximum extent permitted by applicable law, Cavo shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business opportunities, arising from your use of or inability to use the Service.</p><p>Our total liability to you for any claim arising from your use of the Service shall not exceed the amount you paid us in the 12 months preceding the claim.</p><p>Nothing in these terms limits liability for death or personal injury caused by negligence, fraud, or any other liability that cannot be limited by law.</p></> },
          { title: "12. Termination", content: <><p>You may terminate your account at any time from Settings or by emailing <a href="mailto:hello@cavo.work" className="text-coral no-underline hover:underline">hello@cavo.work</a>. Your access will continue until the end of your current billing period.</p><p>We may suspend or terminate your account if you violate these Terms of Service, fail to pay subscription fees, or engage in activity that is harmful to the Service or other users. On termination, your account data will be retained for 30 days then permanently deleted. Reports in your Google Drive will not be affected.</p></> },
          { title: "13. Changes to these terms", content: <p>We may update these Terms of Service from time to time. When we make significant changes, we will notify you by email at least 14 days before the changes take effect. Continued use of the Service after changes take effect constitutes acceptance of the updated terms.</p> },
          { title: "14. Governing law", content: <p>These Terms of Service are governed by the laws of Romania. Any disputes arising from these terms or your use of the Service shall be subject to the exclusive jurisdiction of the courts of Romania, without prejudice to your rights under mandatory consumer protection laws that may apply in your country of residence.</p> },
          { title: "15. Contact", content: <><p>If you have questions about these Terms of Service, please contact us:</p><div className="bg-zinc-50 border border-zinc-200 rounded-[14px] p-[22px] mt-2"><p className="mb-2"><strong>Cavo</strong></p><p className="mb-2">Email: <a href="mailto:hello@cavo.work" className="text-coral font-medium no-underline hover:underline">hello@cavo.work</a></p><p className="mb-0">Website: <a href="https://cavo.work" className="text-coral font-medium no-underline hover:underline">cavo.work</a></p></div></> },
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
