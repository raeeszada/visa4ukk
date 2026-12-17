import type { Country, VisaKind } from "../types";
import { getPolicy } from "../data/policy";
import { NAT_BY_CODE } from "../data/nationalities";
import { Flag } from "./Flag";
import { Icon } from "./Icon";

export function RequirementCard({ nat, country, kind = "tourist" }: { nat: string; country: Country; kind?: VisaKind }) {
  const p = getPolicy(nat, country, kind);
  return (
    <div className={"req req-" + p.tone}>
      <div className="req-top">
        <div className="req-route">
          <Flag iso={nat} /> <span>{NAT_BY_CODE[nat]?.name}</span>
          <Icon name="arrow" size={16} />
          <Flag iso={country.iso} /> <span>{country.name}</span>
        </div>
        <span className="badge">{p.label}</span>
      </div>
      <h3>{p.headline}</h3>
      <ul className="ticks">
        {p.points.map((t) => <li key={t}><Icon name="check" size={16} />{t}</li>)}
      </ul>
    </div>
  );
}
