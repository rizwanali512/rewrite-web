"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades `.reveal` elements up once as they scroll into view (without JS they are simply visible), and pauses
 * the looping CSS animations of sections that are off screen.
 */
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.replace("pre", "in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    for (const el of document.querySelectorAll(".reveal:not(.in)")) {
      // Already on screen (or above it): leave it alone instead of blinking it out.
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      el.classList.add("pre");
      io.observe(el);
    }
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-offscreen", !e.isIntersecting)),
      { rootMargin: "120px 0px" },
    );
    document.querySelectorAll("main section, body footer").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
