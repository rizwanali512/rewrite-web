import ShowcaseCard from "@/components/cards/ShowcaseCard";
import { ChatArt, KeysArt, LockArt, LogoArt, OrbArt, VersionsArt } from "@/components/cards/illustrations";
import ModKey from "@/components/ModKey";
import { ROUTES } from "@/lib/config";
import s from "./FeatureCards.module.css";

export default function FeatureCards() {
  return (
    <section id="features" className="section">
      <div className="reveal sec-head">
        <span className="eyebrow">FEATURES</span>
        <h2 className="h2">
          Small app. <span className="grad">Big difference.</span>
        </h2>
      </div>
      <div className={`card-grid ${s.grid}`}>
        <ShowcaseCard background="var(--peach)" figure="3" suffix="versions" text="Versions every time: closest to yours, more direct, and shortest. Pick, don’t regenerate." href={ROUTES.pricing} label="See how versions work">
          <VersionsArt />
        </ShowcaseCard>
        <ShowcaseCard background="var(--pinkblue)" figure="9+" suffix="tones" text="Tones built in, from Professional to Funny, plus custom tones that sound like you." href={ROUTES.pricing} label="Explore tones">
          <OrbArt />
        </ShowcaseCard>
        <ShowcaseCard dark background="radial-gradient(80% 60% at 70% 80%, rgba(91,59,245,0.35), transparent 70%), var(--card-dark)" figure="1" suffix="shortcut" text={<>Shortcut for every app: <ModKey /> + Shift + Space. Hands stay on the keyboard.</>} href={ROUTES.download} label="Get the app">
          <KeysArt />
        </ShowcaseCard>
        <ShowcaseCard background="var(--lavender)" figure="∞" suffix="on Pro" text="Rewrites on Pro, with the best quality model and your own instructions." href={ROUTES.pricing} label="See Pro">
          <LogoArt />
        </ShowcaseCard>
        <ShowcaseCard background="var(--mint)" figure="UR→EN" text="Roman Urdu stays Roman Urdu, or turns into clean English when you ask." href={ROUTES.tones} label="Try a tone">
          <ChatArt />
        </ShowcaseCard>
        <ShowcaseCard background="var(--cream)" figure="0" suffix="stored" text="Words stored. Your text is used only to make the rewrite, and your clipboard comes back." href={ROUTES.contact} label="Privacy questions">
          <LockArt />
        </ShowcaseCard>
      </div>
    </section>
  );
}
