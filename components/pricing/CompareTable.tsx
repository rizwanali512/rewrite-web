import Icon, { Check } from "@/components/Icon";
import s from "./CompareTable.module.css";

/** true = included, false = not included. */
const ROWS: { feature: string; free: string | boolean; pro: string | boolean }[] = [
  { feature: "Rewrites", free: "20 a day", pro: "Unlimited*" },
  { feature: "3 versions every time", free: true, pro: true },
  { feature: "9 built-in tones", free: true, pro: true },
  { feature: "Roman Urdu and translation", free: true, pro: true },
  { feature: "Custom tones", free: false, pro: true },
  { feature: "Best quality model", free: false, pro: true },
  { feature: "Recent rewrites history", free: true, pro: true },
  { feature: "Priority support", free: false, pro: true },
];

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "string") return <td className={s.value}>{value}</td>;
  return (
    <td>
      <span className={s.mark}>
        {value ? <Check /> : <Icon name="minus" weight={2.6} color="#B8BEC8" />}
        <span className="sr-only">{value ? "Included" : "Not included"}</span>
      </span>
    </td>
  );
}

export default function CompareTable() {
  return (
    <section className={s.section}>
      <h2 className={`reveal h2 ${s.title}`} id="compare">
        Compare plans
      </h2>
      <div className={`reveal ${s.frame}`}>
        <table aria-labelledby="compare">
          <thead>
            <tr>
              <th scope="col">FEATURE</th>
              <th scope="col">Free</th>
              <th scope="col">Pro</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.feature}>
                <th scope="row">{r.feature}</th>
                <Cell value={r.free} />
                <Cell value={r.pro} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
