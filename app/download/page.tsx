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
  const intel = "Download for Intel Mac";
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
                <span className={s.version}>
                  Version {DOWNLOAD.version} · macOS {DOWNLOAD.minMacOS} or later
                </span>
              </span>
            </div>
            <a className={`btn ${s.silicon}`} href={DOWNLOAD.appleSilicon}>
              <Icon name="laptop" size={20} weight={2.2} />
              Download for Apple silicon
            </a>
            {DOWNLOAD.intel ? (
              <a className={`btn ${s.intel}`} href={DOWNLOAD.intel}>
                {intel}
              </a>
            ) : (
              <button type="button" className={`btn ${s.intel}`} disabled>
                {intel}
              </button>
            )}
            <p className={s.hint}>Not sure? Apple menu <span className={s.sys}>→</span> About This Mac. &quot;Chip: Apple M…&quot; means Apple silicon.</p>
          </div>
        </div>
      </section>
      <Steps />
      <WaitlistCard />
    </>
  );
}
