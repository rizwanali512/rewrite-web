import LegalPage, { SupportEmail } from "@/components/legal/LegalPage";
import { LEGAL_NAME, ROUTES } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(ROUTES.privacy, "Privacy Policy · Rewrite", "How Rewrite handles your data.");

export default function Privacy() {
  return (
    <LegalPage title="Privacy" accent="Policy" updated="31 December 2026">
      <p>This policy explains what data Rewrite collects and why. Rewrite is provided by <strong>{LEGAL_NAME}</strong>, who is responsible for your data. Contact: <SupportEmail />.</p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Account:</strong> your email address, used to sign you in with one-time codes and to contact you about your account.</li>
        <li><strong>Usage counts:</strong> how many rewrites you make each day (a number, not the text), to apply plan limits.</li>
        <li><strong>Plan and billing status:</strong> your plan, renewal date and Paddle customer and subscription identifiers. We do not receive or store your card details.</li>
        <li><strong>Custom tones (Pro):</strong> the names and instructions of tones you save, so they sync across your devices.</li>
        <li><strong>Contact form and waitlist:</strong> the name, email address and message you send us, so we can reply; and, if you join a waitlist, your email address and chosen platform, so we can tell you when it is ready.</li>
        <li><strong>Technical logs:</strong> timing, text length, tone and error codes, kept only as long as needed to run and secure the service. Logs never contain your text or the rewritten text.</li>
      </ul>

      <h2>The text you rewrite</h2>
      <p>When you ask for a rewrite, the selected text is sent over an encrypted connection to our server and from there to our AI provider to generate the new version. <strong>We do not store your text or the result</strong> on our servers. Your list of recent rewrites stays only on your own computer. Rewrite does not read password fields.</p>

      <h2>Who we share data with</h2>
      <ul>
        <li><strong>Paddle.com</strong> (Merchant of Record) processes payments, taxes, receipts and refunds. Paddle handles your payment data under its own privacy policy: <a href="https://www.paddle.com/legal/privacy" rel="noopener">paddle.com/legal/privacy</a>.</li>
        <li><strong>OpenAI</strong> (and, as a backup, Anthropic) process the text you submit to generate rewrites. Data sent through their APIs is not used to train their models.</li>
        <li><strong>Resend</strong> sends our sign-in code emails and delivers the messages you send through our contact form.</li>
        <li><strong>Our hosting provider</strong> (Contabo) runs the servers our service runs on.</li>
      </ul>
      <p>We do not sell your data or use it for advertising.</p>

      <h2>Cookies and Paddle’s scripts</h2>
      <p>Our website itself does not use advertising or tracking cookies.</p>
      <p>Scripts from Paddle.com and its ProfitWell/Retain service load only when you start a checkout: when you click “Get Pro” or open a payment link from the app. These scripts may set their own cookies and collect data, such as your IP address, to process payments and prevent fraud. Paddle handles this data under its own privacy policy: <a href="https://www.paddle.com/legal/privacy" rel="noopener">paddle.com/legal/privacy</a>.</p>

      <p>To show the price for your country, our server sends your IP address to Paddle, which tells us the country. This loads no Paddle script and sets no cookies.</p>

      <h2>How long we keep data</h2>
      <p>We keep your account data while your account exists. If you ask us to delete your account, we delete your account data within 30 days, except records we must keep by law (Paddle keeps transaction records as the seller).</p>
      <p>We keep waitlist emails until we have told you the app is ready, then delete them. We keep contact messages only as long as we need to help you.</p>

      <h2>Your rights</h2>
      <p>You can ask to access, correct, export or delete your data, or object to how we use it, by emailing <SupportEmail />. If you are in the EU or UK you can also complain to your local data protection authority.</p>

      <h2>Legal basis</h2>
      <p>We process your data to provide the service you signed up for (contract), to keep it secure and working (legitimate interests), and to meet legal obligations.</p>

      <h2>Changes</h2>
      <p>We will post any changes here and update the date above. Significant changes will be announced by email or in the app.</p>
    </LegalPage>
  );
}
