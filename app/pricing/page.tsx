import { FaqList } from "@/components/FaqList";
import ShowcaseCard from "@/components/cards/ShowcaseCard";
import { CoinsArt, LogoArt, OrbArt } from "@/components/cards/illustrations";
import SideLines from "@/components/home/SideLines";
import CompareTable from "@/components/pricing/CompareTable";
import PlanCards from "@/components/pricing/PlanCards";
import { PRICES, ROUTES } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";
import s from "./page.module.css";

export const metadata = pageMetadata(
  ROUTES.pricing,
  "Rewrite pricing",
  `Start free with 20 rewrites a day. Pro is ${PRICES.monthly} a month or ${PRICES.yearly} a year for unlimited rewrites, custom tones and the best quality model.`,
);

const FAQ = [
  { q: "Can I cancel anytime?", a: "Yes. Cancel from Settings in the app. You keep Pro until the end of the period you paid for." },
  { q: "What does fair use mean?", a: "Pro is unlimited for normal personal use. We only step in if an account is clearly automated or shared." },
  { q: "Do you offer local prices?", a: "Yes. In some countries, including Pakistan and India, checkout shows a lower local price automatically." },
  { q: "Which payment methods work?", a: "Cards and other methods supported by our payment partner, shown at checkout." },
];

export default function Pricing() {
  return (
    <>
      <PlanCards>
        <div className="glow" aria-hidden="true" />
        <SideLines area={560} first={320} />
        <div className={`blob ${s.blobA}`} />
        <div className={`blob ${s.blobB}`} />
        <span className={`rise ${s.tag}`}>
          <span className="pill pill-page">PRICING</span>
        </span>
        <h1 className={`rise d1 page-h1 ${s.h1}`}>
          Simple pricing.
          <br />
          <span className="grad">Cancel anytime.</span>
        </h1>
        <p className={`rise d2 page-lead ${s.lead}`}>Start free. Upgrade when Rewrite becomes part of your day.</p>
      </PlanCards>
      <p className={s.fine}>Lower prices in some countries are shown at checkout. *Fair use applies.</p>

      <section className={s.adds}>
        <h2 className={`reveal h2 ${s.addsTitle}`}>What Pro adds</h2>
        <div className="card-grid">
          <ShowcaseCard background="var(--lavender)" figure="∞" suffix="rewrites" text="Rewrites a day on Pro, with the best quality model behind every version." href={ROUTES.download} label="Get Pro">
            <LogoArt />
          </ShowcaseCard>
          <ShowcaseCard background="var(--pinkblue)" figure="Yours" text="Custom tones: save how you like to sound and use it anywhere with one shortcut." href={ROUTES.download} label="Get Pro">
            <OrbArt />
          </ShowcaseCard>
          <ShowcaseCard background="var(--cream)" figure={PRICES.yearlySaving} suffix="saved" text={`Saved when you pay yearly: ${PRICES.yearly} a year instead of ${PRICES.twelveMonths}.`} href={ROUTES.download} label="Get Pro yearly">
            <CoinsArt />
          </ShowcaseCard>
        </div>
      </section>

      <CompareTable />

      <section className={s.faq}>
        <h2 className={`reveal h2 ${s.faqTitle}`}>Billing questions</h2>
        <FaqList items={FAQ} variant="billing" />
      </section>
    </>
  );
}
