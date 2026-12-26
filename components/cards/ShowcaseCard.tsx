import Link from "@/components/Link";
import type { ReactNode } from "react";
import Icon from "@/components/Icon";
import s from "./ShowcaseCard.module.css";

interface Props {
  /** Any CSS background, usually one of the gradient tokens. */
  background: string;
  figure: string;
  suffix?: string;
  text: ReactNode;
  href: string;
  /** Accessible name of the arrow button. */
  label: string;
  dark?: boolean;
  /** The illustration. */
  children: ReactNode;
}

export default function ShowcaseCard({ background, figure, suffix, text, href, label, dark, children }: Props) {
  return (
    <article className={`scard reveal ${s.card} ${dark ? `on-dark ${s.dark}` : ""}`} style={{ background }}>
      <h3 className={s.figure}>
        {figure}
        {suffix && (
          <>
            <span className="sr-only"> </span>
            <span className={s.suffix}>{suffix}</span>
          </>
        )}
      </h3>
      <p className={s.text}>{text}</p>
      <div className={`sart ${s.art}`} aria-hidden="true">
        <div className={s.fit}>{children}</div>
      </div>
      <Link className={`carr ${s.arrow}`} href={href} aria-label={label}>
        <Icon name="corner" size={16} weight={2.6} />
      </Link>
    </article>
  );
}
