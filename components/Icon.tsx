const SHAPES = {
  download: <path d="M12 4v12M6 10l6 6 6-6M5 20h14" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  corner: <path d="M7 17L17 7M9 7h8v8" />,
  check: <path d="M5 12l5 5L20 7" />,
  minus: <path d="M6 12h12" />,
  plus: <path d="M12 5v14M5 12h14" />,
  bold: <path d="M7 5h6a4 4 0 0 1 0 8H7zM7 13h7a4 4 0 0 1 0 8H7z" />,
  italic: <path d="M14 5h-4M14 19h-4M15 5l-6 14" />,
  underline: <path d="M7 5v7a5 5 0 0 0 10 0V5M5 21h14" />,
  smile: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 14.5a4.5 4.5 0 0 0 7 0" />
    </>
  ),
  smileEyes: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 10h.01M15 10h.01" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="2" />
      <path d="M2 19h20" />
    </>
  ),
  windows: (
    <g fill="currentColor" stroke="none">
      <rect x="3" y="3" width="8.4" height="8.4" />
      <rect x="12.6" y="3" width="8.4" height="8.4" />
      <rect x="3" y="12.6" width="8.4" height="8.4" />
      <rect x="12.6" y="12.6" width="8.4" height="8.4" />
    </g>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    </>
  ),
  question: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01" />
    </>
  ),
};

interface Props {
  name: keyof typeof SHAPES;
  size?: number;
  weight?: number;
  color?: string;
  className?: string;
}

export default function Icon({ name, size = 18, weight = 2.4, color = "currentColor", className }: Props) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {SHAPES[name]}
    </svg>
  );
}

/** The tick used in feature lists. */
export function Check({ color = "#1E8E3E" }: { color?: string }) {
  return <Icon name="check" weight={2.6} color={color} className="check" />;
}
