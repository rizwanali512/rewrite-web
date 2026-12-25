import Link from "@/components/Link";
import { ROUTES } from "@/lib/config";
import Logo from "./Logo";
import s from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={`on-dark ${s.footer}`}>
      <div className={`blob ${s.blob}`} />
      <div className={s.top}>
        <div className={s.about}>
          <span className={s.brand}>
            <Logo size={34} />
            <span className={s.name}>Rewrite</span>
          </span>
          <p>Better words in any app, one shortcut away.</p>
        </div>
        <div className={s.cols}>
          <div className={s.col}>
            <span className={s.title}>PRODUCT</span>
            <Link href={ROUTES.features}>Features</Link>
            <Link href={ROUTES.pricing}>Pricing</Link>
            <Link href={ROUTES.download}>Download</Link>
          </div>
          <div className={s.col}>
            <span className={s.title}>COMPANY</span>
            <Link href={ROUTES.contact}>Contact</Link>
            <Link href={ROUTES.terms}>Terms</Link>
            <Link href={ROUTES.privacy}>Privacy</Link>
            <Link href={ROUTES.refund}>Refund policy</Link>
          </div>
        </div>
      </div>
      <div className={s.bottom}>
        <span>© 2026 Rewrite. All rights reserved.</span>
        <span>Payments handled by Paddle, our Merchant of Record.</span>
      </div>
    </footer>
  );
}
