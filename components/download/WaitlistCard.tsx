"use client";
import { useId, useState, type FormEvent } from "react";
import { Check } from "@/components/Icon";
import { postJson, type FormStatus } from "@/lib/api";
import s from "./WaitlistCard.module.css";

const PLATFORMS = ["Windows", "Linux"] as const;

export default function WaitlistCard() {
  const id = useId();
  const [platform, setPlatform] = useState<(typeof PLATFORMS)[number]>("Windows");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");
  const sending = status === "sending";

  async function join(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const email = String(new FormData(e.currentTarget).get("email"));
    setStatus("sending");
    try {
      await postJson(
        "/v1/waitlist",
        { email, platform: platform.toLowerCase() },
        "Couldn’t add you to the list. Please try again, or email us.",
      );
      setStatus("sent");
    } catch (err) {
      setError((err as Error).message);
      setStatus("error");
    }
  }

  function pick(p: (typeof PLATFORMS)[number]) {
    if (p === platform) return;
    setPlatform(p);
    // "You're on the list for Windows" is only true for Windows, so the other platform asks again.
    setStatus("idle");
  }

  return (
    <section className={s.section}>
      <div className={`reveal on-dark ${s.card}`}>
        <div className={`blob ${s.blob}`} />
        <div className={s.copy}>
          <span className={`pill ${s.soon}`}>COMING SOON</span>
          <h2 className={`h2 ${s.title}`}>Windows and Linux are next.</h2>
          <p>Leave your email and we’ll tell you the day it’s ready. One email, no spam.</p>
        </div>
        <form aria-label="Join the waitlist" className={s.form} onSubmit={join}>
          <div role="group" aria-label="Platform" className={s.platforms}>
            {PLATFORMS.map((p) => (
              <button key={p} type="button" aria-pressed={p === platform} disabled={sending} onClick={() => pick(p)}>
                {p}
              </button>
            ))}
          </div>
          {status === "sent" ? (
            <div className={`pop ${s.joined}`} role="status">
              <Check color="#FFFFFF" />
              You’re on the list for {platform}.
            </div>
          ) : (
            <div className={s.row}>
              <label htmlFor={id} className="sr-only">
                Email
              </label>
              <input
                id={id}
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                placeholder="you@example.com"
                aria-describedby={status === "error" ? `${id}-error` : undefined}
              />
              <button type="submit" className={`btn ${s.submit}`} disabled={sending}>
                {sending ? "Joining…" : "Notify me"}
              </button>
            </div>
          )}
          {status === "error" && (
            <p id={`${id}-error`} role="alert" className={s.error}>
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
