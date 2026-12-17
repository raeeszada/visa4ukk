import { NATIONALITIES } from "../data/nationalities";
import { Flag } from "./Flag";

interface Props { value: string; onChange: (code: string) => void; id?: string; label?: string }

export function NationalitySelect({ value, onChange, id = "nationality", label = "Your nationality" }: Props) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="select-wrap">
        {value && <Flag iso={value} className="select-flag" />}
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={value ? "has-flag" : ""}>
          <option value="">Select your nationality</option>
          {NATIONALITIES.map((n) => <option key={n.code} value={n.code}>{n.name}</option>)}
        </select>
      </div>
    </div>
  );
}
