"use client";
import { useState, type FormEvent } from "react";
import Icon from "@/components/Icon";
import { postJson, type FormStatus } from "@/lib/api";
import s from "./ContactForm.module.css";

const TOPICS = ["Support", "Billing", "Feedback", "Business"] as const;

export default function ContactForm() {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("Support");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");
  const sending = status === "sending";

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      // The API takes lowercase topics; the chips show them capitalised.
      await postJson(
        "/v1/contact",
        { ...fields, topic: topic.toLowerCase() },
        "Couldn’t send your message. Please try again, or email us.",
      );
      setStatus("sent");
    } catch (err) {
      setError((err as Error).message);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className={`pop ${s.sent}`} role="status">
        <span className={s.tick}>
          <Icon name="check" size={32} weight={2.6} color="#FFFFFF" />
        </span>
        <h2>Message sent</h2>
        <p>Thanks for writing about {topic.toLowerCase()}. We’ll reply to your email soon.</p>
        <button type="button" onClick={() => setStatus("idle")}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form aria-label="Contact form" className={s.form} onSubmit={send}>
      <div className={s.pair}>
        <div className={s.field}>
          <label htmlFor="c-name">Your name</label>
          <input id="c-name" name="name" required maxLength={100} autoComplete="name" placeholder="Ali Khan" />
        </div>
        <div className={s.field}>
          <label htmlFor="c-email">Email</label>
          <input id="c-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" />
        </div>
      </div>
      {/* Honeypot: people never see it, bots fill it in, and the API drops those messages. */}
      <div className={s.trap} aria-hidden="true">
        <label htmlFor="c-company">Company</label>
        <input id="c-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className={s.topic}>
        <span id="c-topic">What’s it about?</span>
        <div role="group" aria-labelledby="c-topic">
          {TOPICS.map((t) => (
            <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className={s.message}>
        <label htmlFor="c-msg">Message</label>
        <textarea id="c-msg" name="message" rows={6} required maxLength={5000} placeholder="Tell us what’s going on. For bugs, include the app you were typing in." />
      </div>
      {status === "error" && (
        <p role="alert" className={s.error}>
          {error}
        </p>
      )}
      <div className={s.foot}>
        <span>We only use your email to reply.</span>
        <button type="submit" className={`btn ${s.submit}`} disabled={sending}>
          {sending ? "Sending…" : "Send message"}
          <Icon name="arrow" />
        </button>
      </div>
    </form>
  );
}
