import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { COUNTRIES, REGIONS } from "../data/countries";
import { CountryCard } from "../components/CountryCard";
import type { Region } from "../types";
import { Icon } from "../components/Icon";

export default function Countries() {
  const [params, setParams] = useSearchParams();
  const region = (params.get("region") as Region | null) ?? null;
  const [q, setQ] = useState("");
  const list = useMemo(
    () => COUNTRIES.filter((c) => (!region || c.region === region) && c.name.toLowerCase().includes(q.trim().toLowerCase())),
    [region, q],
  );
  const setRegion = (r: Region | null) => setParams(r ? { region: r } : {});
  return (
    <div className="page">
      <h1>Countries</h1>
      <p className="muted lead">Choose where you're going to see visa types, fees and documents.</p>
      <div className="toolbar">
        <div className="search-input">
          <Icon name="search" size={18} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search countries" aria-label="Search countries" />
        </div>
        <div className="chips">
          <button className={"chip" + (!region ? " on" : "")} onClick={() => setRegion(null)}>All ({COUNTRIES.length})</button>
          {REGIONS.map((r) => (
            <button key={r.id} className={"chip" + (region === r.id ? " on" : "")} onClick={() => setRegion(r.id)}>{r.title}</button>
          ))}
        </div>
      </div>
      {list.length === 0 ? <p className="muted">No countries match "{q}". Try a different spelling.</p> : (
        <div className="grid-cards">{list.map((c) => <CountryCard key={c.slug} country={c} />)}</div>
      )}
    </div>
  );
}
