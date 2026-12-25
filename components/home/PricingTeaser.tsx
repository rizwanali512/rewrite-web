import Link from "@/components/Link";
import Icon, { Check } from "@/components/Icon";
import { PRICES, ROUTES } from "@/lib/config";
import s from "./PricingTeaser.module.css";

export default function PricingTeaser() {
  return (
    <section className={`section ${s.section}`}>
      <div className="reveal sec-head">
        <span className="eyebrow">PRICING</span>
        <h2 className="h2">Free to start.</h2>
        <p className={s.sub}>Upgrade when Rewrite becomes part of your day.</p>
      </div>
      <div className={s.plans}>
        <div className={`lift reveal ${s.plan} ${s.free}`}>
          <h3 className={s.name}>Free</h3>
          <p className={s.price}>
            <span>{PRICES.free}</span>
            <span>forever</span>
          </p>
          <ul className="checks">
            <li><Check />20 rewrites a day</li>
            <li><Check />All 9 tones, 3 versions each</li>
          </ul>
          <Link href={ROUTES.download} className={`btn ${s.cta} ${s.ctaFree}`}>
            Download free
          </Link>
        </div>
        <div className={`lift reveal ring on-dark ${s.plan} ${s.pro}`}>
          <div className={`blob ${s.blob}`} />
          <h3 className={s.name}>
            Pro<span className={`pill ${s.popular}`}>POPULAR</span>
          </h3>
          <p className={s.price}>
            <span>{PRICES.monthly}</span>
            <span>/ month · or {PRICES.yearly} / year</span>
          </p>
          <ul className="checks">
            <li><Check color="#B9A6FF" />Unlimited rewrites (fair use)</li>
            <li><Check color="#B9A6FF" />Custom tones and best quality model</li>
          </ul>
          <Link href={ROUTES.pricing} className={`btn btn-brand ${s.cta}`}>
            Compare plans
            <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
