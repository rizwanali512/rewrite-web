/** The product demo's script. One tick is 70ms; each sample lasts 150 ticks, then the next app comes up. */
export const TICK_MS = 70;
export const TICKS = 150;

export interface Sample {
  app: "Mail" | "Team chat" | "Messages";
  tone: string;
  original: string;
  versions: [string, string, string];
}

export const SAMPLES: Sample[] = [
  {
    app: "Mail",
    tone: "Professional",
    original:
      "hey sorry i couldnt send the report yesterday, had some issues with the data. will send it by tomorrow evening",
    versions: [
      "Apologies for not sending the report yesterday. I ran into some data issues and will have it to you by tomorrow evening.",
      "The report was delayed by a data issue. You will have it by end of day tomorrow.",
      "Sorry for the delay. Report coming tomorrow evening.",
    ],
  },
  {
    app: "Team chat",
    tone: "Friendly",
    original: "pls send me the files today need them for the meeting tmrw",
    versions: [
      "Hey! Could you send me the files today? I need them for tomorrow’s meeting. Thanks so much!",
      "Could you send the files today? I need them for the meeting tomorrow.",
      "Files today, please? Need them for tomorrow.",
    ],
  },
  {
    app: "Messages",
    tone: "Translate",
    original: "bhai kal tak invoice bhej do, client wait kar raha hai",
    versions: [
      "Could you please send the invoice by tomorrow? The client is waiting for it.",
      "Please send the invoice by tomorrow. The client is waiting.",
      "Invoice by tomorrow, please. Client is waiting.",
    ],
  },
];

export const PANEL_TONES = ["Professional", "Friendly", "Concise", "Translate"];

export type Phase = "typing" | "select" | "keys" | "loading" | "results" | "replaced";

/** Phase at tick `t`. Before the first tick (t < 0) the demo rests on its finished state. */
export function phaseAt(sample: Sample, t: number): Phase {
  if (t < 0) return "replaced";
  const typed = Math.ceil(sample.original.length / 2);
  if (t < typed) return "typing";
  if (t < typed + 12) return "select";
  if (t < typed + 24) return "keys";
  if (t < typed + 38) return "loading";
  if (t < typed + 70) return "results";
  return "replaced";
}

/** The Replace button looks pressed just before the text is swapped. */
export const isReplacePressed = (sample: Sample, t: number) =>
  phaseAt(sample, t) === "results" && t > Math.ceil(sample.original.length / 2) + 58;
