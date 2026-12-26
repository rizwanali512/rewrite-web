"use client";
import { memo, useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import ModKey from "@/components/ModKey";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { isReplacePressed, PANEL_TONES, phaseAt, SAMPLES, TICK_MS, TICKS, type Phase, type Sample } from "./demo";
import s from "./DemoWindow.module.css";

const TAGS = [
  { label: "CLOSEST TO YOURS", color: "#5B3BF5" },
  { label: "MORE DIRECT", color: "#9B5CF6" },
  { label: "SHORTEST", color: "#E0559E" },
];

const PASTEL = {
  violet: { background: "#EEEAFF", color: "#5B3BF5" },
  pink: { background: "#FFE8F3", color: "#C2387F" },
  green: { background: "#E3F7EE", color: "#0E7C55" },
  blue: { background: "#E5F0FF", color: "#2160C4" },
  orange: { background: "#FFF1E0", color: "#B45309" },
};

function Avatar({ name, tint, size }: { name: string; tint: keyof typeof PASTEL; size: number }) {
  return (
    <span className={s.avatar} style={{ width: size, height: size, fontSize: size < 30 ? 10 : 13, ...PASTEL[tint] }}>
      {name}
    </span>
  );
}

function Ready() {
  return (
    <span className={s.ready}>
      <Logo size={16} />
      Rewrite is ready
    </span>
  );
}

const Tool = ({ name }: { name: Parameters<typeof Icon>[0]["name"] }) => (
  <span className={s.tool}>
    <Icon name={name} size={15} weight={2.2} />
  </span>
);

/* ---- Parts that never change, so the 70ms tick skips them ---- */

const MAILS = [
  { who: "CL", tint: "violet", name: "Client", line: "Re: Report timeline" },
  { who: "AR", tint: "pink", name: "Ali Raza", line: "Invoice for December" },
  { who: "TM", tint: "green", name: "Team", line: "Standup notes, Thursday" },
  { who: "SK", tint: "blue", name: "Sara Khan", line: "Can you send the files?" },
] as const;

const MailSide = memo(function MailSide() {
  return (
    <div className={`deco ${s.mailSide}`}>
      <div className={s.search}>Search</div>
      <span className={s.inbox}>INBOX</span>
      {MAILS.map((m) => (
        <div key={m.who} className={s.mailRow}>
          <Avatar name={m.who} tint={m.tint} size={34} />
          <span className={s.rowText}>
            <span>{m.name}</span>
            <span>{m.line}</span>
          </span>
        </div>
      ))}
    </div>
  );
});

const MailHead = memo(function MailHead() {
  return (
    <>
      <div className={s.mailBar}>
        <Tool name="bold" />
        <Tool name="italic" />
        <Tool name="underline" />
        <span className={s.fill} />
        <Ready />
      </div>
      <div className={s.fields}>
        <div className={s.to}>
          To
          <span>
            <span />
            client@company.com
          </span>
        </div>
        <div className={s.subject}>
          Subject <span>Report update</span>
        </div>
      </div>
    </>
  );
});

const DMS = [
  { who: "SK", tint: "blue", name: "Sara Khan" },
  { who: "OM", tint: "orange", name: "Omar" },
  { who: "AR", tint: "pink", name: "Ali Raza" },
] as const;

const ChatSide = memo(function ChatSide() {
  return (
    <div className={`deco ${s.chatSide}`}>
      <span className={s.space}>Acme Studio</span>
      <span className={s.label}>CHANNELS</span>
      <span className={s.channel}># general</span>
      <span className={`${s.channel} ${s.current}`}># launch</span>
      <span className={`${s.channel} ${s.unread}`}># design</span>
      <span className={s.channel}># random</span>
      <span className={`${s.label} ${s.labelDm}`}>DIRECT MESSAGES</span>
      {DMS.map((d) => (
        <span key={d.who} className={s.dm}>
          <Avatar name={d.who} tint={d.tint} size={20} />
          {d.name}
        </span>
      ))}
    </div>
  );
});

const POSTS = [
  { who: "OM", tint: "orange", name: "Omar", time: "10:12 AM", text: "Is the deck ready for tomorrow’s meeting?" },
  { who: "SK", tint: "blue", name: "Sara Khan", time: "10:14 AM", text: "Almost! Just waiting on the final files." },
] as const;

const ChatFeed = memo(function ChatFeed() {
  return (
    <>
      <div className={s.chatBar}>
        <span className={s.chatName}># launch</span>
        <span className={s.members}>4 members</span>
        <span className={s.fill} />
        <Ready />
      </div>
      <div className={s.posts}>
        {POSTS.map((p) => (
          <div key={p.who} className={s.post}>
            <Avatar name={p.who} tint={p.tint} size={38} />
            <div>
              <span className={s.postName}>
                <b>{p.name}</b> <span>{p.time}</span>
              </span>
              <span className={s.postText}>{p.text}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
});

const ChatTools = memo(function ChatTools() {
  return (
    <div className={s.chatTools}>
      <Tool name="plus" />
      <Tool name="bold" />
      <Tool name="smile" />
      <span className={s.fill} />
      <span className={s.chatSend}>
        <Icon name="arrow" size={15} />
      </span>
    </div>
  );
});

const CHATS = [
  { who: "AR", tint: "pink", name: "Ali Raza", line: "Client ka kya scene hai?" },
  { who: "AM", tint: "green", name: "Ammi", line: "Khana kha liya?" },
  { who: "FD", tint: "orange", name: "Freelance Dev", line: "Sent the invoice" },
  { who: "BR", tint: "blue", name: "Bilal", line: "Match dekha?" },
] as const;

const MsgSide = memo(function MsgSide() {
  return (
    <div className={`deco ${s.msgSide}`}>
      <span className={s.chats}>Chats</span>
      {CHATS.map((c) => (
        <div key={c.who} className={s.msgRow}>
          <Avatar name={c.who} tint={c.tint} size={40} />
          <span className={s.rowText}>
            <span>{c.name}</span>
            <span>{c.line}</span>
          </span>
        </div>
      ))}
    </div>
  );
});

const MsgFeed = memo(function MsgFeed() {
  return (
    <>
      <div className={s.msgBar}>
        <Avatar name="AR" tint="pink" size={38} />
        <span className={s.contact}>
          <span>Ali Raza</span>
          <span>online</span>
        </span>
        <span className={s.fill} />
        <Ready />
      </div>
      <div className={s.bubbles}>
        <div className={s.theirs}>
          Bhai, client ka kya scene hai? Invoice gaya?<span>10:18</span>
        </div>
        <div className={s.mine}>
          Abhi bhejta hoon, 2 min<span>10:19</span>
        </div>
      </div>
    </>
  );
});

/* ---- Moving parts ---- */

/** The text being written: typed out, then selected, then replaced. */
function Draft({ sample, phase, t }: { sample: Sample; phase: Phase; t: number }) {
  if (phase === "typing") {
    return (
      <>
        <span>{sample.original.slice(0, t * 2)}</span>
        <span className="caret" />
      </>
    );
  }
  if (phase === "replaced") return <span className={`pop ${s.replaced}`}>{sample.versions[0]}</span>;
  return (
    <>
      <span className={s.selected}>{sample.original}</span>
      <svg className={`pop ${s.pointer}`} width="18" height="22" viewBox="0 0 18 22">
        <path d="M2 1 L2 18 L6.5 13.8 L9.5 20.5 L12.2 19.3 L9.3 12.8 L15.5 12.6 Z" fill="#1F1F24" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </>
  );
}

const Panel = memo(function Panel({ sample, phase, pressed }: { sample: Sample; phase: Phase; pressed: boolean }) {
  const open = phase === "loading" || phase === "results";
  return (
    // Keyed so opening replays .pop. On phones the panel sits below the window and stays in place (see CSS).
    <div key={open ? "open" : "idle"} className={`pop dpanel ${s.panel}`} data-open={open}>
      <div className={s.panelHead}>
        <Logo size={30} />
        <span className={s.panelName}>Rewrite</span>
        <span className={s.badge} style={{ background: "#5B3BF5" }}>
          3 VERSIONS
        </span>
      </div>
      <div className={s.tones}>
        {PANEL_TONES.map((n) => (
          <span key={n} data-on={n === sample.tone}>
            {n}
          </span>
        ))}
      </div>
      <div className={s.panelBody}>
        {phase === "results" || phase === "replaced"
          ? sample.versions.map((text, i) => (
              <div key={text} className={`pop ${s.version}`} style={{ animationDelay: `${i * 90}ms` }}>
                <span className={s.badge} style={{ background: TAGS[i].color }}>
                  {TAGS[i].label}
                </span>
                <span className={s.versionText}>{text}</span>
              </div>
            ))
          : [70, 55, 40].map((w) => (
              <div key={w} className={s.skeleton}>
                <span className="skel" style={{ width: 96, height: 12, borderRadius: 999 }} />
                <span className="skel" style={{ width: "100%", height: 10 }} />
                <span className="skel" style={{ width: `${w}%`, height: 10 }} />
              </div>
            ))}
      </div>
      <div className={s.panelFoot}>
        <span className={s.copy}>Copy</span>
        <span className={s.replace} data-pressed={pressed}>
          Replace
        </span>
      </div>
    </div>
  );
});

export default function DemoWindow() {
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root);
  const reduced = useReducedMotion();
  // t = -1 is the finished "replaced" state: what the server renders and what reduced motion keeps.
  const [{ t, i }, setStep] = useState({ t: -1, i: 0 });

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      setStep((p) => (p.t + 1 > TICKS ? { t: 0, i: (p.i + 1) % SAMPLES.length } : { t: p.t + 1, i: p.i }));
    }, TICK_MS);
    return () => clearInterval(id);
  }, [inView, reduced]);

  const sample = SAMPLES[i];
  const tick = reduced ? -1 : t;
  const phase = phaseAt(sample, tick);
  const draft = (app: Sample["app"]) => sample.app === app && <Draft sample={sample} phase={phase} t={tick} />;
  const view = (app: Sample["app"]) => ({ className: s.view, "data-on": sample.app === app });

  return (
    <div ref={root} className={`rise d5 ${s.demo}`}>
      <p className="sr-only">
        Product demo: a rough message is typed in a mail, team chat or messages app, selected, and replaced with a clearer
        version picked from three.
      </p>
      <div className={s.halo} />
      <div className={s.tabs} aria-hidden="true">
        {SAMPLES.map((d) => (
          <span key={d.app} data-on={d === sample}>
            {d.app}
          </span>
        ))}
      </div>
      <div className={`dwin ${s.window}`} aria-hidden="true">
        <div className={s.titlebar}>
          <span style={{ background: "#FF6159" }} />
          <span style={{ background: "#FFBD2E" }} />
          <span style={{ background: "#28C941" }} />
          <span className={s.title}>{sample.app}</span>
          <span className={s.titleEnd} />
        </div>
        <div className={s.views}>
          <div {...view("Mail")}>
            <MailSide />
            <div className={s.pane}>
              <MailHead />
              <div className={s.letter}>
                <span>Hi,</span>
                <span className={s.mailDraft}>{draft("Mail")}</span>
                <span>
                  Thanks,
                  <br />
                  <span className={s.sign}>Ayesha</span>
                </span>
              </div>
              <div className={s.sendRow}>
                <span>Send</span>
              </div>
            </div>
          </div>
          <div {...view("Team chat")}>
            <ChatSide />
            <div className={`${s.pane} ${s.white}`}>
              <ChatFeed />
              <div className={s.composer}>
                <div>
                  <div className={s.chatDraft}>{draft("Team chat")}</div>
                  <ChatTools />
                </div>
              </div>
            </div>
          </div>
          <div {...view("Messages")}>
            <MsgSide />
            <div className={`${s.pane} ${s.msgPane}`}>
              <MsgFeed />
              <div className={s.msgInput}>
                <div>
                  <Tool name="smileEyes" />
                  <span className={s.msgDraft}>{draft("Messages")}</span>
                </div>
                <span className={s.msgSend}>
                  <Icon name="arrow" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {phase === "keys" && (
        <div className={`pop dkeys ${s.keys}`} data-app={i} aria-hidden="true">
          <span><ModKey /></span>
          <span>Shift</span>
          <span>Space</span>
        </div>
      )}
      <div className={s.panelSlot} aria-hidden="true">
        <Panel sample={sample} phase={phase} pressed={isReplacePressed(sample, tick)} />
      </div>
    </div>
  );
}
