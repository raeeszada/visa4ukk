import { Icon } from "./Icon";

export function Accordion({ items, name }: { items: { q: string; a: string }[]; name: string }) {
  return (
    <div className="acc">
      {items.map((it) => (
        <details key={it.q} name={name}>
          <summary><span>{it.q}</span><Icon name="down" size={18} /></summary>
          <p className="muted">{it.a}</p>
        </details>
      ))}
    </div>
  );
}
