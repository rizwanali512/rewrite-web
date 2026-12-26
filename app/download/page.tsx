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
  "Get Rewrite for Mac and Windows. Free to download, 20 rewrites a day included, no card needed. Linux is next.",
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
              <span className="grad">for Mac and Windows.</span>
            </h1>
            <p className={`rise d2 page-lead ${s.lead}`}>Free to download. 20 rewrites a day included, no card needed.</p>
          </div>
          <div className={`rise d3 float ${s.card}`}>
            <div className={s.app}>
              <Logo size={56} variant="icon" />
              <span>
                <span className={s.name}>Rewrite for Mac and Windows</span>
              </span>
            </div>
            <div className={s.platforms}>
              <div className={s.platform}>
                <a className={`btn ${s.get}`} href={DOWNLOAD.mac}>
                  <Icon name="laptop" size={20} weight={2.2} />
                  Download for Mac
                </a>
                <p>
                  Version {DOWNLOAD.version} · macOS&nbsp;{DOWNLOAD.minMacOS}+ · Apple Silicon &amp; Intel
                </p>
                <a className={s.sha} href={DOWNLOAD.checksum}>
                  SHA-256
                </a>
              </div>
              <div className={s.platform}>
                <a className={`btn ${s.get}`} href={DOWNLOAD.windows}>
                  <Icon name="windows" size={20} />
                  Download for Windows
                </a>
                <p>Version {DOWNLOAD.windowsVersion} · Windows 10/11 (64-bit)</p>
              </div>
            </div>
            <p className={s.note}>
              Windows may show a SmartScreen warning for new apps: click More info <span className={s.sys}>→</span> Run anyway.
            </p>
          </div>
        </div>
      </section>
      <Steps />
      <WaitlistCard />
    </>
  );
}
