import Icon from "@/components/Icon";
import ModKey from "@/components/ModKey";
import s from "./HowItWorks.module.css";

export default function HowItWorks() {
  return (
    <section className="section">
      <div className="reveal sec-head">
        <span className="eyebrow">HOW IT WORKS</span>
        <h2 className="h2">
          Three steps. <span className="grad">Two seconds.</span>
        </h2>
      </div>
      <ol className={s.steps}>
        <li className={`reveal scard ${s.step}`} style={{ background: "var(--peach)" }}>
          <div className={s.visual} aria-hidden="true">
            <p className={s.line}>
              <span className={s.swept}>pls send the files today</span>
              <span>for the meeting</span>
            </p>
          </div>
          <span className={s.no}>01</span>
          <h3>Select your text</h3>
          <p>In email, chat, docs or a browser. Anywhere you can type.</p>
        </li>
        <li className={`reveal scard ${s.step}`} style={{ background: "var(--pinkblue)" }}>
          <div className={`${s.visual} ${s.keys}`} aria-hidden="true">
            <span className="key"><ModKey /></span>
            <span className="key">Shift</span>
            <span className="key">Space</span>
          </div>
          <span className={s.no}>02</span>
          <h3>Press the shortcut</h3>
          <p>Three versions appear right next to your text in the tone you pick.</p>
        </li>
        <li className={`reveal scard ${s.step}`} style={{ background: "var(--lavender)" }}>
          <div className={`${s.visual} ${s.result}`} aria-hidden="true">
            <span className={`pulse ${s.done}`}>
              <Icon name="check" size={16} weight={2.8} color="#FFFFFF" />
            </span>
            <span>Could you share the files today? I need them for the meeting.</span>
          </div>
          <span className={s.no}>03</span>
          <h3>Press Enter</h3>
          <p>The new text replaces the old, right where it was. Your clipboard comes back too.</p>
        </li>
      </ol>
    </section>
  );
}
