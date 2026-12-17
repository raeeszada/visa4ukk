import { COUNTRIES, REGIONS } from "../data/countries";

interface Props { value: string; onChange: (slug: string) => void; id?: string; label?: string; placeholder?: string; hideLabel?: boolean }

export function DestinationSelect({ value, onChange, id = "destination", label = "Destination", placeholder = "Where are you going?", hideLabel }: Props) {
  return (
    <div className="field">
      <label htmlFor={id} className={hideLabel ? "sr-only" : ""}>{label}</label>
      <div className="select-wrap">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">{placeholder}</option>
          {REGIONS.map((r) => (
            <optgroup key={r.id} label={r.title}>
              {COUNTRIES.filter((c) => c.region === r.id).map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </optgroup>
          ))}
        </select>
      </div>
    </div>
  );
}
