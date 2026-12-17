import { Link } from "react-router-dom";
import { byRegion, REGIONS } from "../data/countries";
import type { Region } from "../types";
import { CountryCard } from "./CountryCard";
import { Icon } from "./Icon";

export function CountrySection({ region, limit = 5 }: { region: Region; limit?: number }) {
  const meta = REGIONS.find((r) => r.id === region)!;
  const list = byRegion(region);
  return (
    <section className="section" aria-labelledby={`sec-${region}`}>
      <div className="section-head">
        <div>
          <h2 id={`sec-${region}`} className="h-icon"><span className="h-ico"><Icon name={meta.icon} size={26} /></span>{meta.title}</h2>
          <p className="muted">{meta.subtitle}</p>
        </div>
        <Link className="see-all" to={`/countries?region=${region}`}>See all {list.length}</Link>
      </div>
      <div className="grid-cards">
        {list.slice(0, limit).map((c) => <CountryCard key={c.slug} country={c} />)}
      </div>
    </section>
  );
}
