"use client";
import { useId, useState, type FormEvent } from "react";
import { Check } from "@/components/Icon";
import { postJson, type FormStatus } from "@/lib/api";
import s from "./WaitlistCard.module.css";

export default function WaitlistCard() {
  const id = useId();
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
        { email, platform: "linux" },
        "Couldn’t add you to the list. Please try again, or email us.",
      );
      setStatus("sent");
    } catch (err) {
      setError((err as Error).message);
      setStatus("error");
    }
  }

  return (
    <section className={s.section}>
      <div className={`reveal on-dark ${s.card}`}>
        <div className={`blob ${s.blob}`} />
        <div className={s.copy}>
          <span className={`pill ${s.soon}`}>COMING SOON</span>
          <h2 className={`h2 ${s.title}`}>Linux is next.</h2>
          <p>Leave your email and we’ll tell you the day it’s ready. One email, no spam.</p>
        </div>
        <form aria-label="Join the Linux waitlist" className={s.form} onSubmit={join}>
          {status === "sent" ? (
            <div className={`pop ${s.joined}`} role="status">
              <Check color="#FFFFFF" />
              You’re on the list for Linux.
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
