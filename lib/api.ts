import { API_BASE } from "./config";

export type FormStatus = "idle" | "sending" | "sent" | "error";

const FALLBACK = "Something went wrong. Please try again.";

/** POSTs JSON to the public API. Throws an Error with a message that can be shown to the visitor. */
export async function postJson(path: string, body: unknown): Promise<void> {
  let res: Response;
  try {
    res = await fetch(API_BASE + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    throw new Error("We couldn’t reach the server. Check your connection and try again.");
  }
  if (res.ok) return;
  if (res.status === 429) throw new Error("Too many tries. Please wait a while and try again.");
  const data = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
  throw new Error(data?.error?.message ?? FALLBACK);
}
