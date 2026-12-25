"use client";
import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ROUTES } from "@/lib/config";
import Icon from "./Icon";
import Logo from "./Logo";
import s from "./Nav.module.css";

const LINKS = [
  { href: ROUTES.home, label: "Features" },
  { href: ROUTES.pricing, label: "Pricing" },
  { href: ROUTES.download, label: "Download" },
  { href: ROUTES.contact, label: "Contact" },
];

const trim = (path: string) => path.replace(/\/+$/, "");

export default function Nav() {
  const path = usePathname();
  const bar = useRef<HTMLDivElement>(null);

  // The bar is a CSS scroll-driven animation. This covers browsers that don't have those yet.
  useEffect(() => {
    if (CSS.supports("animation-timeline: scroll()")) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className={s.header}>
      <div className={s.inner}>
        <Link href={ROUTES.home} className={s.brand}>
          <Logo size={38} />
          <span className={s.name}>Rewrite</span>
        </Link>
        <nav aria-label="Main" className={s.nav}>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`nl ${s.link}`}
              aria-current={trim(path) === trim(l.href) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href={ROUTES.download} className={`btn ${s.download}`}>
          <Icon name="download" />
          Download
        </Link>
      </div>
      <div ref={bar} className="prog" aria-hidden="true" />
    </header>
  );
}
