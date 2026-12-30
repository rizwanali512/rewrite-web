import type { Metadata } from "next";
import Logo from "@/components/Logo";
import PayStatus from "@/components/checkout/PayStatus";
import s from "@/components/checkout/checkout.module.css";
import SideLines from "@/components/home/SideLines";

export const metadata: Metadata = { title: "Checkout · Rewrite", robots: { index: false, follow: false } };

export default function Pay() {
  return (
    <section className={`page-hero page-hero-center ${s.hero}`}>
      <div className="glow" aria-hidden="true" />
      <SideLines area={560} first={320} />
      <Logo size={72} variant="icon" />
      <span className="pill pill-page" style={{ marginTop: 22 }}>
        Secure checkout by Paddle
      </span>
      <PayStatus />
    </section>
  );
}
