"use client";
import { useRef } from "react";
import { usePrices } from "@/lib/usePrices";

/** The home teaser's Pro price. */
export function TeaserPrice({ className }: { className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { monthly, yearly } = usePrices(ref);
  return (
    <p ref={ref} className={className}>
      <span>{monthly}</span>
      <span>/ month · or {yearly} / year</span>
    </p>
  );
}

/** Text of the "months free" card on the pricing page. */
export function YearlySaving() {
  const { yearly, twelveMonths } = usePrices();
  return `Pay yearly: ${yearly} a year instead of ${twelveMonths}.`;
}
