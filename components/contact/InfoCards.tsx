import Link from "@/components/Link";
import Icon from "@/components/Icon";
import { BUSINESS_EMAIL, mailto, ROUTES, SUPPORT_EMAIL } from "@/lib/config";
import s from "./InfoCards.module.css";

const CARDS = [
  { title: "Support", text: "Help with the app, sign-in or a bug.", icon: "mail", background: "var(--peach)", href: mailto(SUPPORT_EMAIL), link: SUPPORT_EMAIL },
  { title: "Business and teams", text: "Plans for a team, partnerships or press.", icon: "briefcase", background: "var(--pinkblue)", href: mailto(BUSINESS_EMAIL), link: BUSINESS_EMAIL },
  { title: "Quick answers", text: "Prices, platforms and privacy are covered in the FAQ.", icon: "question", background: "var(--mint)", href: ROUTES.faq, link: "Read the FAQ" },
] as const;

export default function InfoCards() {
  return (
    <div className={s.cards}>
      {CARDS.map((c) => (
        <div key={c.title} className={`scard reveal ${s.card}`} style={{ background: c.background }}>
          <Link className={`carr ${s.arrow}`} href={c.href} aria-label={c.title}>
            <Icon name="corner" size={16} weight={2.6} />
          </Link>
          <span className={s.icon}>
            <Icon name={c.icon} size={20} weight={2} color="#FFFFFF" />
          </span>
          <h2 className={s.title}>{c.title}</h2>
          <p className={s.text}>{c.text}</p>
          <Link href={c.href} className={s.link}>
            {c.link}
          </Link>
        </div>
      ))}
    </div>
  );
}
