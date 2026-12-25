import Link from "@/components/Link";
import Icon, { Check } from "@/components/Icon";
import { DOWNLOAD, ROUTES } from "@/lib/config";
import DemoWindow from "./DemoWindow";
import SideLines from "./SideLines";
import s from "./Hero.module.css";

const CHIPS = [
  { label: "Professional", dot: "#5B3BF5", pos: { top: 210, left: "5%" }, delay: "0s" },
  { label: "Friendly", dot: "#FF8AC8", pos: { top: 120, right: "9%" }, delay: "1.2s" },
  { label: "Shorter", dot: "#9B5CF6", pos: { top: 400, right: "6%" }, delay: "2.1s" },
  { label: "Fix grammar", dot: "#0E9F6E", pos: { top: 440, left: "8%" }, delay: "0.7s" },
];

export default function Hero() {
  return (
    <section className={s.hero}>
      <div className="gridbg" />
      <div className={`blob ${s.blobA}`} />
      <div className={`blob ${s.blobB}`} />
      <div className={s.glow} aria-hidden="true" />
      {CHIPS.map((c) => (
        <span key={c.label} className={`deco float ${s.chip}`} aria-hidden="true" style={{ ...c.pos, animationDelay: c.delay }}>
          <span style={{ background: c.dot }} />
          {c.label}
        </span>
      ))}
      <div className={`deco float ${s.sample} ${s.before}`} aria-hidden="true">
        <span>BEFORE</span>
        <div>pls send the files today need them asap</div>
      </div>
      <div className={`deco float ${s.sample} ${s.after}`} aria-hidden="true">
        <span>AFTER</span>
        <div>Could you share the files today? I need them soon.</div>
      </div>
      <SideLines area={640} first={380} />

      <div className={s.content}>
        <Link href={ROUTES.download} className={`rise ${s.news}`}>
          <span className={`pulse ${s.new}`}>NEW</span>
          Now on Mac · Windows is next
          <Icon name="arrow" />
        </Link>
        <h1 className={s.h1}>
          <span className="rise d1">Write</span> <span className="rise d2">it</span> <span className="rise d3">rough.</span>
          <br />
          <span className={`rise d4 ${s.right}`}>
            <span className="grad">Send it right.</span>
            <svg aria-hidden="true" viewBox="0 0 600 40" preserveAspectRatio="none" className={s.underline}>
              <defs>
                <linearGradient id="hero-underline" x1="0" x2="1">
                  <stop offset="0" stopColor="#5B3BF5" />
                  <stop offset="0.55" stopColor="#9B5CF6" />
                  <stop offset="1" stopColor="#FF8AC8" />
                </linearGradient>
              </defs>
              <path d="M6 28 C 150 6, 300 6, 594 22" fill="none" stroke="url(#hero-underline)" strokeWidth="7" strokeLinecap="round" strokeDasharray="700" />
            </svg>
          </span>
        </h1>
        <p className={`rise d2 ${s.lead}`}>
          Select any text, press one shortcut, and pick from three better versions in the tone you need. Works in every app
          on your Mac.
        </p>
        <div className={`rise d3 ${s.actions}`}>
          <a href={DOWNLOAD.mac} className="btn btn-lg btn-brand">
            <Icon name="download" />
            Download for Mac
          </a>
          <Link href={ROUTES.pricing} className={`btn btn-lg ${s.secondary}`}>
            See pricing
            <Icon name="arrow" />
          </Link>
        </div>
        <p className={`rise d4 ${s.trust}`}>
          {["Free: 20 rewrites a day", "No card needed", "Set up in a minute"].map((t) => (
            <span key={t}>
              <Check />
              {t}
            </span>
          ))}
        </p>
        <DemoWindow />
      </div>
    </section>
  );
}
