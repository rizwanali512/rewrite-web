import Link from "@/components/Link";
import LegalPage, { Callout, SupportEmail } from "@/components/legal/LegalPage";
import { LEGAL_NAME, PRICES, ROUTES } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(ROUTES.terms, "Terms of Service · Rewrite", "The terms for using Rewrite.");

export default function Terms() {
  return (
    <LegalPage title="Terms of" accent="Service" updated="25 December 2026">
      <p>These terms apply to the Rewrite desktop app, the website rewrite.devtooldock.com and the Rewrite service (together, “Rewrite”). Rewrite is provided by <strong>{LEGAL_NAME}</strong> (“we”, “us”). By using Rewrite you agree to these terms.</p>

      <Callout><strong>Payments.</strong> Our order process is conducted by our online reseller <strong>Paddle.com</strong>. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns.</Callout>

      <h2>1. What Rewrite is</h2>
      <p>Rewrite is a desktop app that rewrites text you select in other apps using artificial intelligence (AI). You select text, choose a tone, and Rewrite replaces it with a new version or shows you three versions to choose from.</p>

      <h2>2. Your account</h2>
      <p>You sign in with your email address and a one-time code. You are responsible for activity on your account and for keeping access to your email secure. You must be at least 16 years old to use Rewrite.</p>

      <h2>3. Plans and pricing</h2>
      <ul>
        <li><strong>Free:</strong> {PRICES.free}, up to 20 rewrites per day, built-in tones.</li>
        <li><strong>Pro:</strong> {PRICES.monthly} per month or {PRICES.yearly} per year (US dollars, plus any applicable tax). Unlimited rewrites subject to fair use (up to 500 per day), custom tones and the best-quality model option.</li>
      </ul>
      <p>We may change prices for future billing periods. We will tell you in advance, and you can cancel before the change takes effect.</p>

      <h2>4. Subscriptions, renewal and cancellation</h2>
      <p>Pro is a subscription that renews automatically at the end of each billing period (monthly or yearly) until you cancel. You can cancel at any time in the app (Settings → Account → Manage billing) or through the link in your Paddle receipt. After cancelling you keep Pro until the end of the period you have paid for, and then your account returns to the Free plan. If a renewal payment fails, we may keep Pro active for a short time while Paddle retries the payment.</p>

      <h2>5. Refunds</h2>
      <p>You can get a full refund within 14 days of any payment, with no conditions. See our <Link href={ROUTES.refund}>Refund Policy</Link>.</p>

      <h2>6. Acceptable use</h2>
      <p>Do not use Rewrite to break the law, to create spam, malware, harassment or content that infringes others’ rights, to try to get around usage limits, or to disrupt, reverse engineer or overload the service. We may suspend accounts that do.</p>

      <h2>7. Your content and AI output</h2>
      <p>You keep all rights to the text you submit and to the rewritten text. We use your text only to produce the rewrite (see our <Link href={ROUTES.privacy}>Privacy Policy</Link>). AI output can be inaccurate or unsuitable; review it before you use or send it. You are responsible for how you use the output.</p>

      <h2>8. Availability and changes</h2>
      <p>We work to keep Rewrite available but do not guarantee it will always be uninterrupted or error-free. We may improve, change or discontinue features. If we discontinue Pro, we will refund the unused part of any prepaid period.</p>

      <h2>9. Disclaimer and limitation of liability</h2>
      <p>Rewrite is provided “as is”. To the extent allowed by law, we are not liable for indirect or consequential losses, and our total liability for any claim is limited to the amount you paid us in the 12 months before the claim. Nothing in these terms limits rights you have under consumer protection law that cannot be excluded.</p>

      <h2>10. Ending your use</h2>
      <p>You can stop using Rewrite and ask us to delete your account at any time by emailing us. We may end or suspend access if you seriously or repeatedly break these terms.</p>

      <h2>11. Changes to these terms</h2>
      <p>We may update these terms. If changes are significant we will notify you by email or in the app before they take effect. Continuing to use Rewrite after that means you accept the new terms.</p>

      <h2>12. Contact</h2>
      <p>{LEGAL_NAME}, email: <SupportEmail />.</p>
    </LegalPage>
  );
}
