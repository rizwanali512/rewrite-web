"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Eases wheel scrolling toward its target. Touch, keyboard, scrollbar and anchor links stay native. */
export default function SmoothScroll() {
  const reduced = useReducedMotion();
  const path = usePathname();

  // Restarted per page, so a scroll still easing on the old page can't move the new one.
  useEffect(() => {
    if (reduced) return;
    let cur = 0;
    let target = 0;
    let raf = 0;
    const max = () => document.documentElement.scrollHeight - window.innerHeight;

    const tick = () => {
      cur += (target - cur) * 0.085;
      const done = Math.abs(target - cur) < 0.5;
      if (done) cur = target;
      window.scrollTo(0, cur);
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey || max() <= 40 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const box = e.target instanceof Element ? e.target.closest("textarea") : null;
      if (box && box.scrollHeight > box.clientHeight) return;
      e.preventDefault();
      let d = e.deltaY;
      if (e.deltaMode === 1) d *= 33;
      if (e.deltaMode === 2) d *= window.innerHeight;
      if (!raf) cur = target = window.scrollY;
      target = Math.max(0, Math.min(max(), target + d));
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("pointerdown", stop);
    window.addEventListener("keydown", stop);
    return () => {
      stop();
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [reduced, path]);
  return null;
}
