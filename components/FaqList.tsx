import s from "./FaqList.module.css";

interface Props {
  items: { q: string; a: string }[];
  /** The billing FAQ uses a slightly heavier outline and a grey "+". */
  variant?: "home" | "billing";
}

export function FaqList({ items, variant = "home" }: Props) {
  return (
    <div className={s.list}>
      {items.map((item) => (
        <details key={item.q} className={`reveal ${s.item} ${s[variant]}`}>
          <summary>
            {item.q}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
