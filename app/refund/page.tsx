import LegalPage, { Callout, SupportEmail } from "@/components/legal/LegalPage";
import { LEGAL_NAME, ROUTES } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(ROUTES.refund, "Refund Policy · Rewrite", "Rewrite offers a full refund within 14 days, no conditions.");

export default function Refund() {
  return (
    <LegalPage title="Refund" accent="Policy" updated="25 December 2026">
      <Callout><strong>14-day money-back guarantee.</strong> If you ask within 14 days of any payment for Rewrite Pro (monthly or yearly, first payment or renewal), you get a full refund. No conditions, no questions asked.</Callout>

      <h2>How to ask for a refund</h2>
      <ul>
        <li>Email <SupportEmail /> from the email address on your account, or</li>
        <li>Contact Paddle, our Merchant of Record, through <a href="https://paddle.net" rel="noopener">paddle.net</a> or the link in your receipt.</li>
      </ul>
      <p>Refunds are made by Paddle.com to your original payment method, usually within 5–10 business days depending on your bank.</p>

      <h2>What happens after a refund</h2>
      <p>The refunded subscription is cancelled and your account returns to the Free plan (20 rewrites a day). Your account and custom tones are kept; tones are locked until you upgrade again.</p>

      <h2>After 14 days</h2>
      <p>You can cancel any time to stop future payments. You keep Pro until the end of the period you paid for. Payments older than 14 days are not refunded, unless required by law.</p>

      <h2>Who handles refunds</h2>
      <p>Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders and handles returns and refunds. Rewrite is provided by {LEGAL_NAME}.</p>
    </LegalPage>
  );
}
