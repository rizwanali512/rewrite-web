"use client";
import { useEffect, useRef, useState, type TransitionEvent } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import s from "./Mascot.module.css";

const MESSAGES = [
  { text: "Woof! Report email fixed.", n: 26, delay: 0 },
  { text: "3 versions ready to send.", n: 26, delay: 3 },
  { text: "Roman Urdu → English: done.", n: 28, delay: 6 },
];

const DOG_SIZE = 170;
/** Walking speed in px per second. */
const SPEED = 300;

/**
 * Decorative puppy in the bottom right corner. Hovering it sends it walking to the other corner; hovering it
 * there sends it back. All motion is CSS except the scanlines, which are SVG animation.
 */
export default function Mascot() {
  const lane = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [side, setSide] = useState<"right" | "left">("right");
  /** Length of the current walk in ms; 0 while standing. */
  const [walk, setWalk] = useState(0);
  const reduced = useReducedMotion();

  // CSS reduced-motion rules don't reach <animateTransform>.
  useEffect(() => {
    if (reduced) svg.current?.pauseAnimations();
    else svg.current?.unpauseAnimations();
  }, [reduced]);

  function go() {
    if (walk || reduced || !lane.current) return;
    setWalk(((lane.current.clientWidth - DOG_SIZE) / SPEED) * 1000);
    setSide(side === "right" ? "left" : "right");
  }
  function arrive(e: TransitionEvent) {
    // The flip inside also bubbles a transform transition up to here.
    if (e.target === e.currentTarget && e.propertyName === "transform") setWalk(0);
  }

  return (
    <div ref={lane} className={`pup deco ${s.pup}`} data-side={side} data-walking={walk > 0} aria-hidden="true">
      <div className={`bub ${s.bubble}`}>
        {MESSAGES.map((m) => (
          <span
            key={m.text}
            className="m"
            style={
              {
                "--n": m.n,
                animationDelay: `${m.delay}s, ${m.delay}s`,
                animationTimingFunction: `steps(${m.n}), linear`,
              } as React.CSSProperties
            }
          >
            {m.text}
            <span className={s.block} />
          </span>
        ))}
        <span className={s.tail} />
      </div>
      <div
        className={s.walker}
        style={{ transitionDuration: `${walk}ms` }}
        onPointerEnter={go}
        onTransitionEnd={arrive}
        onTransitionCancel={arrive}
      >
        <svg ref={svg} className={s.dog} viewBox="0 0 200 200" width="170" height="170" aria-hidden="true"><defs><linearGradient id="pupGrad" gradientUnits="userSpaceOnUse" x1="10" y1="40" x2="190" y2="190"><stop offset="0" stopColor="#5B3BF5" /><stop offset="0.45" stopColor="#9B5CF6" /><stop offset="0.85" stopColor="#FF8AC8" /></linearGradient><pattern id="pupLines" patternUnits="userSpaceOnUse" width="200" height="5"><rect x="0" y="0" width="200" height="2.6" fill="url(#pupGrad)" /><animateTransform attributeName="patternTransform" type="translate" values="0 0;0 5" dur="1.4s" repeatCount="indefinite" /></pattern></defs><g fill="#1F1F24"><rect className="gl" x="150" y="40" width="34" height="2.2" /><rect className="gl ln2" x="160" y="52" width="22" height="2.2" /><rect className="gl ln3" x="140" y="64" width="44" height="2.2" /><rect className="gl ln2" x="0" y="150" width="18" height="2.2" /><rect className="gl" x="4" y="160" width="10" height="2.2" /></g><g className="shd" fill="#1F1F24" opacity="0.55"><rect x="38" y="188" width="140" height="2" /><rect x="56" y="193" width="110" height="2" opacity="0.6" /><rect x="74" y="198" width="70" height="2" opacity="0.35" /></g><g className="jump"><path className="tail" d="M164 120 C 178 112, 186 98, 184 80" fill="none" stroke="url(#pupLines)" strokeWidth="12" strokeLinecap="round" /><ellipse cx="114" cy="132" rx="56" ry="36" fill="url(#pupLines)" /><rect className={s.legA} x="72" y="146" width="16" height="38" rx="8" fill="url(#pupLines)" /><rect className={s.legB} x="94" y="150" width="15" height="34" rx="7.5" fill="url(#pupLines)" /><rect className={s.legB} x="134" y="148" width="16" height="36" rx="8" fill="url(#pupLines)" /><rect className={s.legA} x="152" y="144" width="15" height="40" rx="7.5" fill="url(#pupLines)" /><g className="head"><ellipse cx="96" cy="70" rx="13" ry="27" transform="rotate(24 96 70)" fill="url(#pupLines)" opacity="0.75" /><circle cx="74" cy="84" r="40" fill="url(#pupLines)" /><ellipse cx="44" cy="102" rx="22" ry="16" fill="url(#pupLines)" /><ellipse cx="74" cy="56" rx="11" ry="22" transform="rotate(-8 74 56)" fill="#1F1F24" /><ellipse className="eye" cx="60" cy="86" rx="6" ry="6.6" fill="#1F1F24" /><circle cx="62" cy="83.5" r="1.8" fill="#FFFFFF" /><ellipse cx="26" cy="96" rx="7" ry="5.2" fill="#1F1F24" /><path d="M30 108 Q 38 114 46 108" fill="none" stroke="#1F1F24" strokeWidth="2.2" strokeLinecap="round" /><path d="M44 120 C 60 128, 92 128, 108 116" fill="none" stroke="url(#pupGrad)" strokeWidth="7" strokeLinecap="round" /><circle cx="76" cy="128" r="5.5" fill="#FFFFFF" stroke="#5B3BF5" strokeWidth="2" /></g></g></svg>
      </div>
    </div>
  );
}
