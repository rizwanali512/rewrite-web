"use client";
import { useState } from "react";
import s from "./TonesTry.module.css";

const SAMPLES = {
  Professional: "Apologies for not sending the report yesterday. I ran into some issues with the data and will have it to you by tomorrow evening.",
  Friendly: "So sorry the report didn't make it yesterday, the data gave me some trouble! It'll be with you by tomorrow evening.",
  Concise: "Sorry, the report is delayed due to a data issue. Sending it tomorrow evening.",
  Funny: "The data and I had a disagreement yesterday. We've made up, and the report reaches you tomorrow evening.",
  Confident: "The report is delayed by a data issue I'm fixing now. You'll have it by tomorrow evening.",
  Polite: "I'm sorry I wasn't able to send the report yesterday. I had some trouble with the data, and I'll send it by tomorrow evening.",
  Persuasive: "I held the report back to fix a data issue so the numbers you get are right. It will be with you tomorrow evening.",
  "Fix grammar": "Hey, sorry I couldn't send the report yesterday. I had some issues with the data. I'll send it by tomorrow evening for sure.",
  Translate: "Maazrat, main kal report nahi bhej saka, data mein kuch masle the. Kal shaam tak zaroor bhej doon ga.",
};
type Tone = keyof typeof SAMPLES;
const TONES = Object.keys(SAMPLES) as Tone[];

export default function TonesTry() {
  const [tone, setTone] = useState<Tone>("Professional");
  return (
    <section id="tones" className={`section ${s.section}`}>
      <div className={`reveal ${s.pick}`}>
        <span className="eyebrow">TRY IT</span>
        <h2 className="h2">
          Tap a tone.
          <br />
          <span className="grad">Watch it change.</span>
        </h2>
        <div role="group" aria-label="Tones" className={s.tones}>
          {TONES.map((t) => (
            <button key={t} type="button" aria-pressed={t === tone} onClick={() => setTone(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className={`reveal ${s.card}`}>
        <div className={`blob ${s.blobA}`} />
        <div className={`blob ${s.blobB}`} />
        <div className={s.wrote}>
          <span>YOU WROTE</span>
          <span>hey sorry i couldnt send the report yesterday, had some issues with the data. will send it by tomorrow evening for sure</span>
        </div>
        <div aria-live="polite" className={s.live}>
          {/* Keyed so each new version pops in. */}
          <div key={tone} className={`pop ${s.result}`}>
            <span>{tone.toUpperCase()}</span>
            <span>{SAMPLES[tone]}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
