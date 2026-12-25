import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import s from "./Steps.module.css";

export default function Steps() {
  return (
    <section className={s.section}>
      <h2 className={`reveal h2 ${s.title}`}>Ready in under a minute</h2>
      <ol className={s.steps}>
        <li className={`reveal scard ${s.step}`} style={{ background: "var(--peach)" }}>
          <span className={s.no}>01</span>
          <div className={`${s.visual} ${s.drag}`} aria-hidden="true">
            <Logo size={54} variant="icon" />
            <Icon name="arrow" size={28} weight={2.2} color="#6B7380" />
            <span>Applications</span>
          </div>
          <h3>Drag to Applications</h3>
          <p>Open the downloaded file and drag Rewrite into your Applications folder.</p>
        </li>
        <li className={`reveal scard ${s.step}`} style={{ background: "var(--pinkblue)" }}>
          <span className={s.no}>02</span>
          <div className={`${s.visual} ${s.access}`} aria-hidden="true">
            <span>
              <span>Accessibility</span>
              <span>Rewrite</span>
            </span>
            <span className={s.switch}>
              <span />
            </span>
          </div>
          <h3>Allow access</h3>
          <p>Turn on Accessibility so Rewrite can read the text you select and paste the new version.</p>
        </li>
        <li className={`reveal scard ${s.step}`} style={{ background: "var(--lavender)" }}>
          <span className={s.no}>03</span>
          <div className={`${s.visual} ${s.keys}`} aria-hidden="true">
            <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>Space</kbd>
          </div>
          <h3>Select and press</h3>
          <p>Select any text, press the shortcut, and pick your favourite version.</p>
        </li>
      </ol>
    </section>
  );
}
