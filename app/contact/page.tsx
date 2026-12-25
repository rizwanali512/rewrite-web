import ContactForm from "@/components/contact/ContactForm";
import InfoCards from "@/components/contact/InfoCards";
import SideLines from "@/components/home/SideLines";
import { ROUTES } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";
import s from "./page.module.css";

export const metadata = pageMetadata(
  ROUTES.contact,
  "Contact Rewrite",
  "Questions, bugs, ideas or billing. Send us a note and a real person will read it.",
);

export default function Contact() {
  return (
    <>
      <section className={`page-hero page-hero-center ${s.hero}`}>
        <div className="glow" aria-hidden="true" />
        <SideLines area={560} first={320} />
        <div className={`blob ${s.blobA}`} />
        <div className={`blob ${s.blobB}`} />
        <span className={`rise ${s.tag}`}>
          <span className="pill pill-page">CONTACT</span>
        </span>
        <h1 className={`rise d1 page-h1 ${s.h1}`}>
          Let’s <span className="grad">talk.</span>
        </h1>
        <p className={`rise d2 page-lead ${s.lead}`}>Questions, bugs, ideas or billing. Send us a note and a real person will read it.</p>
      </section>
      <section className={s.body} aria-label="Contact options">
        <div className={`rise d3 ${s.card}`}>
          <ContactForm />
        </div>
        <InfoCards />
      </section>
    </>
  );
}
