import type { CheckoutOpenOptions, Paddle, PaddleEventData } from "@paddle/paddle-js";
import { API_BASE, PADDLE, ROUTES, SITE_URL } from "./config";

export type Interval = "monthly" | "yearly";

const SCRIPT = "https://cdn.paddle.com/paddle/v2/paddle.js";
const TIMEOUT_MS = 15_000;

const listeners = new Set<(event: PaddleEventData) => void>();
/** Calls `fn` for every Paddle checkout event until the returned function is called. */
export function onCheckoutEvent(fn: (event: PaddleEventData) => void) {
  listeners.add(fn);
  return () => void listeners.delete(fn);
}

/**
 * Loads the script before @paddle/paddle-js looks for it. The package remembers a failed load for good, so
 * without this "Please try again" could never work.
 */
function loadScript() {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      clearTimeout(timer);
      script.remove();
      reject(new Error("Paddle.js didn't load"));
    };
    const timer = setTimeout(fail, TIMEOUT_MS);
    script.src = SCRIPT;
    script.onerror = fail;
    script.onload = () => {
      clearTimeout(timer);
      resolve();
    };
    document.head.append(script);
  });
}

/** The env values, or the server's copy of them when no token is set. */
async function account(): Promise<{ environment: "sandbox" | "production"; token: string }> {
  if (PADDLE.token) return { environment: PADDLE.env, token: PADDLE.token };
  const res = await fetch(`${API_BASE}/billing/config`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  const { environment, clientToken } = (await res.json()) as { environment?: string; clientToken?: string | null };
  if (!res.ok || !clientToken) throw new Error("No Paddle client token");
  return { environment: environment === "production" ? "production" : "sandbox", token: clientToken };
}

async function start(): Promise<Paddle> {
  const [{ initializePaddle }, { environment, token }] = await Promise.all([
    import("@paddle/paddle-js"),
    account(),
    loadScript(),
  ]);
  const paddle = await initializePaddle({
    environment,
    token,
    checkout: { settings: { displayMode: "overlay", theme: "light" } },
    eventCallback: (event) => listeners.forEach((fn) => fn(event)),
  });
  // The package only logs a warning when Initialize throws.
  if (!paddle?.Initialized) throw new Error("Paddle.js didn't start");
  return paddle;
}

let loading: Promise<Paddle> | undefined;
/** Whether Paddle.js is running. When it starts, it opens the checkout for a _ptxn in the address by itself. */
export const paddleStarted = () => Boolean(window.PaddleBillingV1?.Initialized);

/** Paddle.js, loaded on first use only. A failed load is forgotten, so the next call tries again. */
export function getPaddle(): Promise<Paddle> {
  loading ??= start().catch((e: unknown) => {
    loading = undefined;
    throw e;
  });
  return loading;
}

export async function openProCheckout(interval: Interval) {
  const paddle = await getPaddle();
  const options: CheckoutOpenOptions = {
    items: [{ priceId: PADDLE.prices[interval], quantity: 1 }],
    settings: { displayMode: "overlay", theme: "light", successUrl: SITE_URL + ROUTES.thanks },
    customData: { source: "web" },
  };
  paddle.Checkout.open(options);
}
