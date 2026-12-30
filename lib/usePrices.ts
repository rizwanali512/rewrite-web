"use client";
import { useEffect, useSyncExternalStore, type RefObject } from "react";
import { API_BASE, PRICES } from "./config";

interface ProPrices {
  monthly: string;
  yearly: string;
  /** The yearly price per month, and twelve monthly payments. */
  yearlyPerMonth: string;
  twelveMonths: string;
}

interface Answer {
  currency: string;
  monthly: { amount: number };
  yearly: { amount: number };
}

let current: ProPrices = PRICES;
let requested = false;
const subscribers = new Set<() => void>();

/** Asks our API for the price in the visitor's country. Throws when there is no usable answer. */
async function localize() {
  const res = await fetch(`${API_BASE}/v1/billing/prices`, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`Prices: ${res.status}`);
  const { currency, monthly, yearly } = (await res.json()) as Answer;

  // The page promises "N months free" for paying yearly. Prices that break the promise mean the catalog is
  // set up wrong, so keep the defaults. Converted currencies are rounded: allow a little slack.
  const freeMonths = 12 - yearly.amount / monthly.amount;
  if (!(Math.abs(freeMonths - Number(PRICES.yearlyFreeMonths)) < 0.15)) throw new Error("Prices: unexpected ratio");

  const money = new Intl.NumberFormat("en-US", { style: "currency", currency, trailingZeroDisplay: "stripIfInteger" });
  current = {
    monthly: money.format(monthly.amount),
    yearly: money.format(yearly.amount),
    yearlyPerMonth: money.format(yearly.amount / 12),
    twelveMonths: money.format(monthly.amount * 12),
  };
  subscribers.forEach((fn) => fn());
}

const subscribe = (fn: () => void) => {
  subscribers.add(fn);
  return () => void subscribers.delete(fn);
};

/**
 * Pro's prices: the ones in lib/config.ts first, then the visitor's local ones once `section` is on screen.
 * Without `section` this just follows what another component loads.
 */
export function usePrices(section?: RefObject<Element | null>): ProPrices {
  useEffect(() => {
    const el = section?.current;
    if (!el || requested) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      if (requested) return;
      requested = true;
      // On failure the default prices simply stay.
      localize().catch(() => {});
    });
    io.observe(el);
    return () => io.disconnect();
  }, [section]);
  return useSyncExternalStore(subscribe, () => current, () => PRICES);
}
