import type { Metadata } from "next";
import DownloadButton from "@/components/DownloadButton";
import s from "@/components/checkout/checkout.module.css";
import SideLines from "@/components/home/SideLines";

export const metadata: Metadata = { title: "You’re Pro · Rewrite", robots: { index: false, follow: false } };

const STEPS = [
  { title: "Download the app", text: "Get Rewrite for Mac or Windows. Already have it? Just open it.", background: "var(--peach)" },
  { title: "Sign in", text: "Use the same email you paid with. We’ll send you a code.", background: "var(--pinkblue)" },
  { title: "You’re all set", text: "Pro is already active. Select any text and press the shortcut.", background: "var(--lavender)" },
];

export default function Thanks() {
  return (
    <>
      <section className={`page-hero page-hero-center ${s.hero}`}>
        <div className="glow" aria-hidden="true" />
        <SideLines area={560} first={320} />
        <span className="rise pill pill-page">THANK YOU</span>
        <h1 className={`rise d1 page-h1 ${s.h1}`}>
          You’re <span className="grad">Pro</span> 🎉
        </h1>
        <p className={`rise d2 page-lead ${s.lead}`}>Three quick steps and you’re writing. Your receipt is on its way from Paddle.</p>
        <div className={`rise d3 ${s.actions}`}>
          <DownloadButton />
        </div>
      </section>
      <ol className={s.steps}>
        {STEPS.map((step, i) => (
          <li key={step.title} className={`reveal scard ${s.step}`} style={{ background: step.background }}>
            <span className={s.no}>0{i + 1}</span>
            <h2>{step.title}</h2>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
