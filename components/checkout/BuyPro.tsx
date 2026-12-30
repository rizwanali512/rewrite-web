"use client";
import { useState } from "react";
import Link from "@/components/Link";
import { CHECKOUT_READY, ROUTES } from "@/lib/config";
import { openProCheckout, type Interval } from "@/lib/paddle";
import s from "./checkout.module.css";

/** "Get Pro" with the notes around it. Until the Paddle prices are set up it links to /download. */
export default function BuyPro({ interval, className = "" }: { interval: Interval; className?: string }) {
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");

  if (!CHECKOUT_READY) {
    return (
      <Link href={ROUTES.download} className={`btn btn-brand ${className}`}>
        Get Pro
      </Link>
    );
  }

  async function buy() {
    setState("loading");
    try {
      await openProCheckout(interval);
      setState("idle");
    } catch {
      setState("failed");
    }
  }

  return (
    <div className={s.buy}>
      <p className={s.email}>Use the same email you’ll sign in to Rewrite with.</p>
      <button type="button" className={`btn btn-brand ${className}`} disabled={state === "loading"} aria-busy={state === "loading"} onClick={buy}>
        {state === "loading" && <span className={s.spinner} aria-hidden="true" />}
        {state === "loading" ? "Opening checkout…" : "Get Pro"}
      </button>
      {state === "failed" && (
        <p role="alert" className={s.error}>
          Checkout couldn’t load. Please try again.
        </p>
      )}
      <p className={s.secure}>
        Secure checkout by Paddle · <Link href={ROUTES.refund}>Refund policy</Link>
      </p>
    </div>
  );
}
