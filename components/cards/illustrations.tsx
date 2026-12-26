import { useId } from "react";
import Logo from "@/components/Logo";
import ModKey from "@/components/ModKey";
import s from "./illustrations.module.css";

/** Three stacked glass cards. */
export function VersionsArt() {
  return (
    <div className={`float ${s.versions}`}>
      {[0, 1, 2].map((i) => (
        <div key={i}>
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}

/** Glossy planet with a ring. */
export function OrbArt() {
  const id = useId();
  return (
    <svg className={`float ${s.svg}`} viewBox="0 0 260 220" width="260" height="220">
      <defs>
        <radialGradient id={`${id}orb`} cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.35" stopColor="#FFC6DD" />
          <stop offset="0.7" stopColor="#C39BFF" />
          <stop offset="1" stopColor="#7B5CF6" />
        </radialGradient>
        <linearGradient id={`${id}ring`} x1="0" x2="1">
          <stop offset="0" stopColor="#5B3BF5" />
          <stop offset="0.5" stopColor="#FF8AC8" />
          <stop offset="1" stopColor="#8FB4FF" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="112" rx="118" ry="30" transform="rotate(-16 130 112)" fill="none" stroke={`url(#${id}ring)`} strokeWidth="9" opacity="0.55" />
      <circle cx="130" cy="110" r="66" fill={`url(#${id}orb)`} />
      <path d="M 18 140 A 118 30 -16 0 0 242 84" fill="none" stroke={`url(#${id}ring)`} strokeWidth="9" strokeLinecap="round" />
      <circle cx="104" cy="84" r="16" fill="#FFFFFF" opacity="0.55" />
    </svg>
  );
}

/** Big Space key with Cmd (or Ctrl) and Shift. */
export function KeysArt() {
  return (
    <div className={s.keys}>
      <div className={s.keysGlow} />
      <div className={`key ${s.space}`}>
        <span className="grad">Space</span>
      </div>
      <div className={s.small}>
        <span><ModKey /></span>
        <span>Shift</span>
      </div>
    </div>
  );
}

/** The R mark on a frosted tile. */
export function LogoArt() {
  return (
    <div className={`float ${s.logo}`}>
      <div className={s.logoGlow} />
      <div className={s.tile}>
        <Logo size={130} />
      </div>
    </div>
  );
}

/** Roman Urdu in, English out. */
export function ChatArt() {
  return (
    <div className={`float ${s.chat}`}>
      <div>bhai kal tak bhej do</div>
      <div>Could you send it by tomorrow?</div>
    </div>
  );
}

export function LockArt() {
  const id = useId();
  return (
    <svg className={`float ${s.svg}`} viewBox="0 0 200 200" width="190" height="190">
      <defs>
        <linearGradient id={`${id}lock`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#FFE3A8" />
        </linearGradient>
        <linearGradient id={`${id}sh`} x1="0" x2="1">
          <stop offset="0" stopColor="#5B3BF5" />
          <stop offset="1" stopColor="#FF8AC8" />
        </linearGradient>
      </defs>
      <path d="M62 92 V68 a38 38 0 0 1 76 0 V92" fill="none" stroke={`url(#${id}sh)`} strokeWidth="16" strokeLinecap="round" />
      <rect x="40" y="86" width="120" height="96" rx="26" fill={`url(#${id}lock)`} stroke="#FFFFFF" strokeWidth="2" />
      <rect x="40" y="86" width="120" height="96" rx="26" fill="none" stroke="rgba(180,120,40,0.25)" strokeWidth="1" />
      <circle cx="100" cy="128" r="11" fill="#1F1F24" />
      <rect x="95" y="132" width="10" height="24" rx="5" fill="#1F1F24" />
    </svg>
  );
}

export function CoinsArt() {
  const id = useId();
  return (
    <svg className={`float ${s.svg}`} viewBox="0 0 220 200" width="220" height="200">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#FFD9A0" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" x2="1">
          <stop offset="0" stopColor="#5B3BF5" />
          <stop offset="1" stopColor="#FF8AC8" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="150" rx="62" ry="18" fill="#E8B46A" opacity="0.55" />
      <ellipse cx="80" cy="140" rx="62" ry="18" fill={`url(#${id}g)`} stroke="#FFFFFF" strokeWidth="2" />
      <ellipse cx="80" cy="122" rx="62" ry="18" fill="#E8B46A" opacity="0.55" />
      <ellipse cx="80" cy="112" rx="62" ry="18" fill={`url(#${id}g)`} stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="150" cy="80" r="56" fill={`url(#${id}b)`} />
      <circle cx="150" cy="80" r="44" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="3" />
      <text x="150" y="94" textAnchor="middle" className={s.dollar}>$</text>
    </svg>
  );
}
