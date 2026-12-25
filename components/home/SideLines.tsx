import s from "./SideLines.module.css";

const LINES = Array.from({ length: 20 }, (_, i) => i);

interface Props {
  /** Height of the area the lines are centred in. */
  area: number;
  /** Height of the first, shortest line. Each next one is 18px taller and 10px wider. */
  first: number;
}

/** 20 + 20 pulsing curves on the left and right edges of a hero. */
export default function SideLines({ area, first }: Props) {
  return (
    <div className={`deco ${s.area}`} aria-hidden="true" style={{ height: area, "--first": `${first}px` } as React.CSSProperties}>
      {LINES.map((i) => (
        <span key={i} style={{ "--i": i } as React.CSSProperties}>
          <span className={`ln ${s.left}`} />
          <span className={`ln ${s.right}`} />
        </span>
      ))}
    </div>
  );
}
