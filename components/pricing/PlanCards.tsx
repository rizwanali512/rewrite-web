"use client";
import Link from "@/components/Link";
import { useRef, useState, type ReactNode } from "react";
import BuyPro from "@/components/checkout/BuyPro";
import { Check } from "@/components/Icon";
import { PRICES, ROUTES } from "@/lib/config";
import { usePrices } from "@/lib/usePrices";
import s from "./PlanCards.module.css";

const PERIODS = ["Monthly", "Yearly"] as const;

/** The hero's billing toggle and the two plans under it. `children` is the hero's static content. */
export default function PlanCards({ children }: { children: ReactNode }) {
  const [period, setPeriod] = useState<(typeof PERIODS)[number]>("Yearly");
  const plans = useRef<HTMLElement>(null);
  const prices = usePrices(plans);
  const pro =
    period === "Monthly"
      ? { price: prices.monthly, per: "/ month", note: "Billed monthly. Switch to yearly any time." }
      : { price: prices.yearly, per: "/ year", note: `Billed once a year. Works out to ${prices.yearlyPerMonth} a month.` };
  return (
    <>
      <section className={`page-hero page-hero-center ${s.hero}`}>
        {children}
        <div className={`rise d3 ${s.toggle}`} role="group" aria-label="Billing period">
          {PERIODS.map((p) => (
            <button key={p} type="button" aria-pressed={p === period} onClick={() => setPeriod(p)}>
              {p}
            </button>
          ))}
        </div>
      </section>

      <section ref={plans} id="plans" className={s.plans} aria-label="Plans">
        <div className={`scard rise d3 ${s.plan} ${s.free}`}>
          <h2 className={s.name}>Free</h2>
          <p className={s.price}>
            <span className={s.amount}>{PRICES.free}</span>
            <span className={s.per}>forever</span>
          </p>
          <p className={s.note}>For trying it out and light daily use.</p>
          <ul className={`checks ${s.list}`}>
            <li><Check />20 rewrites a day</li>
            <li><Check />All 9 built-in tones</li>
            <li><Check />3 versions every time</li>
          </ul>
          <Link href={ROUTES.download} className={`btn ${s.cta} ${s.ctaFree}`}>
            Download free
          </Link>
        </div>
        <div className={`scard rise d4 on-dark ${s.plan} ${s.pro}`}>
          <div className={`blob ${s.blob}`} />
          <h2 className={s.name}>
            Pro<span className={`pill ${s.popular}`}>MOST POPULAR</span>
          </h2>
          <p className={s.price} aria-live="polite">
            <span className={`pop ${s.amount}`}>{pro.price}</span>
            <span className={s.per}>{pro.per}</span>
            {period === "Yearly" && prices.freeMonths > 1 && <span className={`pill ${s.save}`}>{prices.freeMonths} MONTHS FREE</span>}
          </p>
          <p className={s.note}>{pro.note}</p>
          <ul className={`checks ${s.list}`}>
            <li><Check color="#7EE2A0" />Unlimited rewrites*</li>
            <li><Check color="#7EE2A0" />Your own custom tones</li>
            <li><Check color="#7EE2A0" />Best quality model</li>
            <li><Check color="#7EE2A0" />Priority support</li>
          </ul>
          <BuyPro interval={period === "Monthly" ? "monthly" : "yearly"} className={s.cta} />
        </div>
      </section>
    </>
  );
}
