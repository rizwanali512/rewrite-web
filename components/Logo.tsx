import { useId } from "react";

/** The app icon's rounded square. */
const TILE =
  "M100.0 50.0 L100.0 66.8 L99.8 72.1 L99.6 76.0 L99.3 79.1 L98.9 81.8 L98.4 84.0 L97.9 86.1 L97.2 87.9 L96.4 89.5 L95.6 91.0 L94.6 92.3 L93.5 93.5 L92.3 94.6 L91.0 95.6 L89.5 96.4 L87.9 97.2 L86.1 97.9 L84.0 98.4 L81.8 98.9 L79.1 99.3 L76.0 99.6 L72.1 99.8 L66.8 100.0 L50.0 100.0 L33.2 100.0 L27.9 99.8 L24.0 99.6 L20.9 99.3 L18.2 98.9 L16.0 98.4 L13.9 97.9 L12.1 97.2 L10.5 96.4 L9.0 95.6 L7.7 94.6 L6.5 93.5 L5.4 92.3 L4.4 91.0 L3.6 89.5 L2.8 87.9 L2.1 86.1 L1.6 84.0 L1.1 81.8 L0.7 79.1 L0.4 76.0 L0.2 72.1 L0.0 66.8 L0.0 50.0 L0.0 33.2 L0.2 27.9 L0.4 24.0 L0.7 20.9 L1.1 18.2 L1.6 16.0 L2.1 13.9 L2.8 12.1 L3.6 10.5 L4.4 9.0 L5.4 7.7 L6.5 6.5 L7.7 5.4 L9.0 4.4 L10.5 3.6 L12.1 2.8 L13.9 2.1 L16.0 1.6 L18.2 1.1 L20.9 0.7 L24.0 0.4 L27.9 0.2 L33.2 0.0 L50.0 0.0 L66.8 0.0 L72.1 0.2 L76.0 0.4 L79.1 0.7 L81.8 1.1 L84.0 1.6 L86.1 2.1 L87.9 2.8 L89.5 3.6 L91.0 4.4 L92.3 5.4 L93.5 6.5 L94.6 7.7 L95.6 9.0 L96.4 10.5 L97.2 12.1 L97.9 13.9 L98.4 16.0 L98.9 18.2 L99.3 20.9 L99.6 24.0 L99.8 27.9 L100.0 33.2Z";

interface Props {
  size: number;
  /** "mark" is the R alone; "icon" puts it on the white app-icon tile. */
  variant?: "mark" | "icon";
  className?: string;
}

/** Same drawing as public/mark.svg and the app icon. Inline, so it scales and needs no request. */
export default function Logo({ size, variant = "mark", className }: Props) {
  const id = useId();
  const mark = (
    <>
      <path d="M36 24 H58 C72.5 24 80 32 80 41.5 C80 51 72.5 57 62 57 C56.5 57 54.5 61 58 65 L72.5 81.5" fill="none" stroke={`url(#${id}r)`} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" /><path d="M61 56.5 C56 56.5 54.5 60 57.5 63.5 L62 69" fill="none" stroke={`url(#${id}f)`} strokeWidth="16" strokeLinecap="round" /><line x1="14" y1="46" x2="35" y2="46" stroke={`url(#${id}l)`} strokeWidth="7.5" strokeLinecap="round" /><line x1="14" y1="58" x2="32" y2="58" stroke={`url(#${id}l)`} strokeWidth="7.5" strokeLinecap="round" /><line x1="14" y1="70" x2="29" y2="70" stroke={`url(#${id}l)`} strokeWidth="7.5" strokeLinecap="round" /><path d="M85 6 C86.4 13.6 88.4 15.6 96 17 C88.4 18.4 86.4 20.4 85 28 C83.6 20.4 81.6 18.4 74 17 C81.6 15.6 83.6 13.6 85 6Z" fill={`url(#${id}s)`} />
    </>
  );
  const icon = variant === "icon";
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      style={{ display: "block", flexShrink: 0 }}
      {...(icon ? { role: "img", "aria-label": "Rewrite app icon" } : { "aria-hidden": true })}
    >
      <defs>
        <linearGradient id={`${id}r`} x1="0.15" y1="0.1" x2="0.85" y2="0.95"><stop offset="0" stopColor="#5B3BF5" /><stop offset="0.55" stopColor="#9B5CF6" /><stop offset="1" stopColor="#FF8AC8" /></linearGradient><linearGradient id={`${id}l`} gradientUnits="userSpaceOnUse" x1="12" y1="0" x2="40" y2="0"><stop offset="0" stopColor="#5B3BF5" /><stop offset="1" stopColor="#8B6CFA" /></linearGradient><linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7A5CFA" /><stop offset="1" stopColor="#5B3BF5" /></linearGradient><linearGradient id={`${id}f`} gradientUnits="userSpaceOnUse" x1="56" y1="55" x2="66" y2="72"><stop offset="0" stopColor="#2A0E9C" stopOpacity="0.55" /><stop offset="1" stopColor="#2A0E9C" stopOpacity="0" /></linearGradient>
        {icon && (
          <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#F1EBFF" /></linearGradient>
        )}
      </defs>
      {icon ? (
        <>
          <path d={TILE} fill={`url(#${id}b)`} />
          <path d={TILE} fill="none" stroke="#E6DEFF" strokeWidth="0.8" />
          <g transform="translate(12 13) scale(0.76)">{mark}</g>
        </>
      ) : (
        mark
      )}
    </svg>
  );
}
