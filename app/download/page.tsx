import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import Steps from "@/components/download/Steps";
import WaitlistCard from "@/components/download/WaitlistCard";
import SideLines from "@/components/home/SideLines";
import { DOWNLOAD, ROUTES } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";
import s from "./page.module.css";

export const metadata = pageMetadata(
  ROUTES.download,
  "Download Rewrite",
  "Get Rewrite for Mac. Free to download, 20 rewrites a day included, no card needed. Windows and Linux are next.",
);

export default function Download() {
  return (
    <>
      <section className={`page-hero ${s.hero}`}>
        <div className="glow" aria-hidden="true" />
        <SideLines area={560} first={320} />
        <div className={`blob ${s.blobA}`} />
        <div className={`blob ${s.blobB}`} />
        <div className={s.row}>
          <div className={s.copy}>
            <span className="rise">
              <span className="pill pill-page">DOWNLOAD</span>
            </span>
            <h1 className={`rise d1 page-h1 ${s.h1}`}>
              Get Rewrite
              <br />
              <span className="grad">for Mac.</span>
            </h1>
            <p className={`rise d2 page-lead ${s.lead}`}>Free to download. 20 rewrites a day included, no card needed.</p>
          </div>
          <div className={`rise d3 float ${s.card}`}>
            <div className={s.app}>
              <Logo size={56} variant="icon" />
              <span>
                <span className={s.name}>Rewrite for macOS</span>
              </span>
            </div>
            <a className={`btn ${s.mac}`} href={DOWNLOAD.mac}>
              <Icon name="laptop" size={20} weight={2.2} />
              Download for Mac
            </a>
            <div className={s.meta}>
              <p>
                Version {DOWNLOAD.version} · macOS {DOWNLOAD.minMacOS}+ · Apple Silicon &amp; Intel
              </p>
              <a href={DOWNLOAD.checksum}>SHA-256</a>
            </div>
          </div>
        </div>
      </section>
      <Steps />
      <WaitlistCard />
    </>
  );
}
