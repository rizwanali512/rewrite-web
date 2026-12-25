import type { ReactNode } from "react";
import SideLines from "@/components/home/SideLines";
import { mailto, SUPPORT_EMAIL } from "@/lib/config";
import s from "./LegalPage.module.css";

interface Props {
  /** First part of the heading; `accent` follows it in the brand gradient. */
  title: string;
  accent: string;
  updated: string;
  children: ReactNode;
}

export default function LegalPage({ title, accent, updated, children }: Props) {
  return (
    <>
      <section className={`page-hero page-hero-center ${s.hero}`}>
        <div className="glow" aria-hidden="true" />
        <SideLines area={560} first={320} />
        <span className={`rise ${s.tag}`}>
          <span className="pill pill-page">LEGAL</span>
        </span>
        <h1 className={`rise d1 page-h1 ${s.h1}`}>
          {title} <span className="grad">{accent}</span>
        </h1>
        <p className="rise d2 page-lead">Last updated: {updated}</p>
      </section>
      <article className={s.text}>{children}</article>
    </>
  );
}

export const Callout = ({ children }: { children: ReactNode }) => <div className={s.callout}>{children}</div>;

export const SupportEmail = () => <a href={mailto(SUPPORT_EMAIL)}>{SUPPORT_EMAIL}</a>;
