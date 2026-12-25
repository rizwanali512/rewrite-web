import s from "./AppMarquee.module.css";

const APPS = ["Gmail", "Slack", "Notion", "WhatsApp Web", "Microsoft Word", "LinkedIn", "Outlook", "Apple Notes", "Google Docs", "Discord", "Upwork", "Teams"];

export default function AppMarquee() {
  return (
    <section aria-label="Works with" className={s.section}>
      <p className={s.title}>WORKS WHEREVER YOU TYPE</p>
      <p className="sr-only">{APPS.join(", ")}</p>
      <div className={s.mask} aria-hidden="true">
        {/* Listed twice so the loop has no seam. */}
        <div className="marquee">
          {[...APPS, ...APPS].map((app, i) => (
            <span key={i} className={s.app}>
              {app}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
