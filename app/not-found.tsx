import type { Metadata } from "next";
import Link from "@/components/Link";
import Icon from "@/components/Icon";
import SideLines from "@/components/home/SideLines";
import { ROUTES } from "@/lib/config";
import s from "./not-found.module.css";

export const metadata: Metadata = { title: "Page not found · Rewrite", robots: { index: false } };

export default function NotFound() {
  return (
    <section className={`page-hero page-hero-center ${s.hero}`}>
      <div className="glow" aria-hidden="true" />
      <SideLines area={560} first={320} />
      <span className="pill pill-page">404</span>
      <h1 className={`rise d1 page-h1 ${s.h1}`}>
        This page <span className="grad">isn’t here.</span>
      </h1>
      <p className="rise d2 page-lead">The link may be old or mistyped.</p>
      <Link href={ROUTES.home} className={`rise d3 btn btn-lg btn-brand ${s.cta}`}>
        Back to home
        <Icon name="arrow" />
      </Link>
    </section>
  );
}
