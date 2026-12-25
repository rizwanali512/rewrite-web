import Link from "@/components/Link";
import { FaqList } from "@/components/FaqList";
import { ROUTES } from "@/lib/config";
import s from "./Faq.module.css";

const ITEMS = [
  { q: "Which apps does it work in?", a: "Any app where you can select text: email, chat, docs, browsers and notes. If you can copy it, Rewrite can rewrite it." },
  { q: "Do you store what I write?", a: "No. Your text is sent securely only to create the rewrite, then discarded." },
  { q: "Do I need a ChatGPT or other AI account?", a: "No. Everything is included. Just sign in with your email." },
  { q: "Is it on Windows and Linux?", a: "Rewrite is on Mac now. Windows is next, then Linux." },
  { q: "Which languages work?", a: "English is best supported. Roman Urdu and Urdu work well, and most major languages work too." },
];

export default function Faq() {
  return (
    <section id="faq" className={`section ${s.section}`}>
      <h2 className={`reveal h2 ${s.title}`}>Questions</h2>
      <FaqList items={ITEMS} />
      <p className={s.more}>
        Still curious? <Link href={ROUTES.contact}>Contact us</Link>
      </p>
    </section>
  );
}
