"use client";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import ModKey from "@/components/ModKey";
import { useOS } from "@/lib/useOS";
import s from "./Steps.module.css";

export default function Steps() {
  const windows = useOS() === "windows";
  return (
    <section className={s.section}>
      <h2 className={`reveal h2 ${s.title}`}>Ready in under a minute</h2>
      <ol className={s.steps}>
        <li className={`reveal scard ${s.step}`} style={{ background: "var(--peach)" }}>
          <span className={s.no}>01</span>
          <div className={`${s.visual} ${s.drag}`} aria-hidden="true">
            {windows ? <span>Setup</span> : <Logo size={54} variant="icon" />}
            <Icon name="arrow" size={28} weight={2.2} color="#6B7380" />
            {windows ? <Logo size={54} variant="icon" /> : <span>Applications</span>}
          </div>
          <h3>{windows ? "Run the installer" : "Drag to Applications"}</h3>
          <p>
            {windows
              ? "Open the downloaded file and follow the setup. It only takes a moment."
              : "Open the downloaded file and drag Rewrite into your Applications folder."}
          </p>
        </li>
        <li className={`reveal scard ${s.step}`} style={{ background: "var(--pinkblue)" }}>
          <span className={s.no}>02</span>
          <div className={`${s.visual} ${s.access}`} aria-hidden="true">
            <span>
              <span>{windows ? "Sign in" : "Accessibility"}</span>
              <span>{windows ? "you@example.com" : "Rewrite"}</span>
            </span>
            {windows ? (
              <Icon name="check" size={24} weight={2.6} color="#1E8E3E" />
            ) : (
              <span className={s.switch}>
                <span />
              </span>
            )}
          </div>
          <h3>{windows ? "Sign in" : "Allow access"}</h3>
          <p>
            {windows
              ? "Open Rewrite from the Start menu and sign in with your email."
              : "Turn on Accessibility so Rewrite can read the text you select and paste the new version."}
          </p>
        </li>
        <li className={`reveal scard ${s.step}`} style={{ background: "var(--lavender)" }}>
          <span className={s.no}>03</span>
          <div className={`${s.visual} ${s.keys}`} aria-hidden="true">
            <kbd>
              <ModKey />
            </kbd>+<kbd>Shift</kbd>+<kbd>Space</kbd>
          </div>
          <h3>Select and press</h3>
          <p>Select any text, press the shortcut, and pick your favourite version.</p>
        </li>
      </ol>
    </section>
  );
}
