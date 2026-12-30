"use client";
import { useEffect, useSyncExternalStore, type RefObject } from "react";
import { CHECKOUT_READY, PADDLE, PRICES } from "./config";
import { getPaddle } from "./paddle";

export interface ProPrices {
  monthly: string;
  yearly: string;
  /** The yearly price per month, and twelve monthly payments. */
  yearlyPerMonth: string;
  twelveMonths: string;
  /** Whole months saved by paying yearly; 0 when that wouldn't be a true claim. */
  freeMonths: number;
}

const DEFAULTS: ProPrices = { ...PRICES, freeMonths: Number(PRICES.yearlyFreeMonths) };

let current = DEFAULTS;
let requested = false;
const subscribers = new Set<() => void>();

/** Where Paddle adds tax on top of the price. Everywhere else the price includes it. */
const TAX_ON_TOP = ["US", "CA"];

async function localize() {
  const paddle = await getPaddle();
  const ids = [PADDLE.prices.monthly, PADDLE.prices.yearly];
  const { data } = await paddle.PricePreview({ items: ids.map((priceId) => ({ priceId, quantity: 1 })) });

  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: data.currencyCode,
    trailingZeroDisplay: "stripIfInteger",
  });
  const digits = money.resolvedOptions().maximumFractionDigits ?? 2;
  const onTop = TAX_ON_TOP.includes(data.address?.countryCode ?? "US");
  const [monthly, yearly] = ids.map((id) => {
    const totals = data.details.lineItems.find((l) => l.price.id === id)?.unitTotals;
    const amount = Number(onTop ? totals?.subtotal : totals?.total) / 10 ** digits;
    if (!(amount > 0)) throw new Error("Price missing from preview");
    return amount;
  });

  // Converted currencies are rounded, so allow a little slack.
  const saved = 12 - yearly / monthly;
  const whole = Math.round(saved);
  current = {
    monthly: money.format(monthly),
    yearly: money.format(yearly),
    yearlyPerMonth: money.format(yearly / 12),
    twelveMonths: money.format(monthly * 12),
    freeMonths: whole > 0 && Math.abs(saved - whole) < 0.15 ? whole : 0,
  };
  subscribers.forEach((fn) => fn());
}

const subscribe = (fn: () => void) => {
  subscribers.add(fn);
  return () => void subscribers.delete(fn);
};

/**
 * Pro's prices: the ones in lib/config.ts first, then the visitor's local ones from Paddle. Paddle.js is
 * only loaded once `section` is on screen; without `section` this just follows what another component loads.
 */
export function usePrices(section?: RefObject<Element | null>): ProPrices {
  useEffect(() => {
    const el = section?.current;
    if (!el || requested || !CHECKOUT_READY) return;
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
  return useSyncExternalStore(subscribe, () => current, () => DEFAULTS);
}
