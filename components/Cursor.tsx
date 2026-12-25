"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import s from "./Cursor.module.css";

const TRAIL = [
  { size: 7, color: "#6B4BF5" },
  { size: 6, color: "#7A52F6" },
  { size: 6, color: "#8A57F6" },
  { size: 5, color: "#9B5CF6" },
  { size: 4, color: "#B565E9" },
  { size: 4, color: "#CC6FDC" },
  { size: 3, color: "#E37BD0" },
  { size: 3, color: "#FF8AC8" },
];

const at = (x: number, y: number) => `translate3d(${x}px,${y}px,0)`;

/** Dot, trailing ring, 8 trail dots, spotlight and click ripple. Mouse only; off with reduced motion. */
export default function Cursor() {
  const spot = useRef<HTMLDivElement>(null);
  const trail = useRef<(HTMLDivElement | null)[]>([]);
  const ripple = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const root = document.documentElement;
    const spotEl = spot.current;
    const ringEl = ring.current;
    const dotEl = dot.current;
    const ripEl = ripple.current;
    if (reduced || !fine.matches || !spotEl || !ringEl || !dotEl || !ripEl) return;
    const trailEls = trail.current.filter((el) => el !== null);
    const ripIn = ripEl.firstElementChild as HTMLElement;

    const c = { x: -300, y: -300, rx: -300, ry: -300, tr: trailEls.map(() => ({ x: -300, y: -300 })) };
    let raf = 0;

    const tick = () => {
      c.rx += (c.x - c.rx) * 0.2;
      c.ry += (c.y - c.ry) * 0.2;
      ringEl.style.transform = spotEl.style.transform = at(c.rx, c.ry);
      let px = c.x;
      let py = c.y;
      let moving = Math.abs(c.x - c.rx) + Math.abs(c.y - c.ry) > 0.3;
      c.tr.forEach((p, i) => {
        p.x += (px - p.x) * 0.42;
        p.y += (py - p.y) * 0.42;
        px = p.x;
        py = p.y;
        trailEls[i].style.transform = at(p.x, p.y);
        if (Math.abs(c.x - p.x) + Math.abs(c.y - p.y) > 0.3) moving = true;
      });
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const fade = (on: boolean) => {
      spotEl.style.opacity = ringEl.style.opacity = dotEl.style.opacity = on ? "1" : "0";
      trailEls.forEach((el, i) => (el.style.opacity = on ? String(0.55 - i * 0.06) : "0"));
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      root.classList.add("cz");
      c.x = e.clientX;
      c.y = e.clientY;
      const el = e.target instanceof Element ? e.target : null;
      const hot = el?.closest("a, button, summary, [role=tab], label");
      const text = !hot && el?.closest("p, h1, h2, h3, li, input, textarea");
      ringEl.dataset.mode = dotEl.dataset.mode = hot ? "hot" : text ? "text" : "";
      fade(true);
      dotEl.style.transform = at(c.x, c.y);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => fade(false);
    const down = () => {
      ringEl.style.scale = "0.82";
      ripEl.style.transform = at(c.x, c.y);
      ripIn.style.animation = "none";
      void ripIn.offsetWidth;
      ripIn.style.animation = "rip .6s cubic-bezier(.2,.8,.2,1)";
    };
    const up = () => {
      ringEl.style.scale = "1";
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    root.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("cz");
      fade(false);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      root.removeEventListener("pointerleave", leave);
    };
  }, [reduced]);

  return (
    <div aria-hidden="true">
      <div ref={spot} className={`cur ${s.spot}`} />
      {TRAIL.map((t, i) => (
        <div
          key={i}
          ref={(el) => {
            trail.current[i] = el;
          }}
          className={`cur ${s.trail}`}
          style={{ width: t.size, height: t.size, margin: `${-t.size / 2}px 0 0 ${-t.size / 2}px`, background: t.color }}
        />
      ))}
      <div ref={ripple} className={`cur ${s.ripple}`}>
        <span />
      </div>
      <div ref={ring} className={`cur ${s.ring}`}>
        <span className="cring" />
      </div>
      <div ref={dot} className={`cur ${s.dot}`} />
    </div>
  );
}
