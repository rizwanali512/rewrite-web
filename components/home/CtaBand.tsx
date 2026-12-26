import DownloadButton from "@/components/DownloadButton";
import Logo from "@/components/Logo";
import s from "./CtaBand.module.css";

export default function CtaBand() {
  return (
    <section className={`on-dark ${s.band}`}>
      <div className={`gridbg ${s.grid}`} />
      <div className={`blob ${s.blobA}`} />
      <div className={`blob ${s.blobB}`} />
      <div className={`float ${s.icon}`}>
        <Logo size={110} variant="icon" className={s.logo} />
      </div>
      <h2 className={`reveal h2 ${s.title}`}>
        Better words are
        <br />
        <span className="grad">one shortcut away.</span>
      </h2>
      <p className={`reveal ${s.sub}`}>Free to start. Set up in under a minute.</p>
      <DownloadButton className={`reveal ${s.cta}`} />
    </section>
  );
}
