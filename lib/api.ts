import { API_BASE } from "./config";

export type FormStatus = "idle" | "sending" | "sent" | "error";

/**
 * POSTs JSON to the public API, which answers `{ ok: true }` or `{ error: "<code>" }`. Throws an Error with a
 * message that can be shown to the visitor: `failure` covers everything except rejected input.
 */
export async function postJson(path: string, body: unknown, failure: string): Promise<void> {
  let res: Response;
  try {
    res = await fetch(API_BASE + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    throw new Error(failure);
  }
  if (res.ok) return;
  throw new Error(res.status === 400 ? "Please check your details and try again." : failure);
}
