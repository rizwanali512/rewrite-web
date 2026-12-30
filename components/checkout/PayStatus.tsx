"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "@/components/Link";
import { ROUTES } from "@/lib/config";
import { getPaddle, onCheckoutEvent, paddleStarted } from "@/lib/paddle";
import s from "./checkout.module.css";

type State = "opening" | "open" | "done" | "closed" | "failed" | "empty";

const TEXT: Record<State, { title: string; accent: string; lead: string }> = {
  opening: { title: "Opening your", accent: "checkout…", lead: "This only takes a moment." },
  open: { title: "Finish your", accent: "payment.", lead: "Complete the checkout to unlock Rewrite Pro." },
  done: { title: "Payment", accent: "done.", lead: "Go back to Rewrite; Pro unlocks in a few seconds." },
  closed: { title: "Checkout", accent: "closed.", lead: "You can pick up where you left off." },
  failed: { title: "Checkout", accent: "couldn’t load.", lead: "Please try again." },
  empty: { title: "Nothing to", accent: "pay here.", lead: "Pick a plan on the pricing page, or start from the Rewrite app." },
};

const transaction = () => new URLSearchParams(window.location.search).get("_ptxn");

/** Paddle's default payment link. The app opens /pay?_ptxn=txn_... and Paddle.js shows that checkout itself. */
export default function PayStatus() {
  const [state, setState] = useState<State>("opening");

  useEffect(() => {
    let gone = false;
    const off = onCheckoutEvent(async ({ name }) => {
      const event = name as string | undefined;
      if (event === "checkout.loaded") setState("open");
      if (event === "checkout.completed") {
        setState("done");
        // Uncover the message that sends people back to the app.
        (await getPaddle()).Checkout.close();
      }
      // Closing also follows a finished payment.
      if (event === "checkout.closed") setState((now) => (now === "done" ? now : "closed"));
      if (event === "checkout.error") setState((now) => (now === "done" ? now : "failed"));
    });
    // Starting Paddle.js is enough: it reads _ptxn from the address.
    const ready = transaction() ? getPaddle().then(() => undefined) : Promise.resolve<State>("empty");
    ready.catch((): State => "failed").then((next) => {
      if (next && !gone) setState(next);
    });
    return () => {
      gone = true;
      off();
    };
  }, []);

  const retry = useCallback(async () => {
    const transactionId = transaction();
    if (!transactionId) return;
    setState("opening");
    try {
      const started = paddleStarted();
      const paddle = await getPaddle();
      // Starting it just now has already opened the checkout.
      if (started) paddle.Checkout.open({ transactionId });
    } catch {
      setState("failed");
    }
  }, []);

  const { title, accent, lead } = TEXT[state];
  return (
    <>
      <div role="status">
        <h1 className={`page-h1 ${s.h1}`}>
          {title} <span className="grad">{accent}</span>
        </h1>
        <p className={`page-lead ${s.lead}`}>{lead}</p>
      </div>
      {state === "opening" && <span className={s.wait} aria-hidden="true" />}
      {(state === "closed" || state === "failed") && (
        <div className={s.actions}>
          <button type="button" className="btn btn-lg btn-brand" onClick={retry}>
            Try again
          </button>
        </div>
      )}
      {state !== "done" && (
        <p className={s.foot}>
          <Link href={ROUTES.pricing}>See pricing</Link>
        </p>
      )}
    </>
  );
}
