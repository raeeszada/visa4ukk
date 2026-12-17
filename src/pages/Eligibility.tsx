import { useState } from "react";
import { Link } from "react-router-dom";
import { BY_SLUG } from "../data/countries";
import { useNationality } from "../lib/nationality";
import { NationalitySelect } from "../components/NationalitySelect";
import { DestinationSelect } from "../components/DestinationSelect";
import { RequirementCard } from "../components/RequirementCard";
import type { VisaKind } from "../types";

const KINDS: { id: VisaKind; label: string }[] = [
  { id: "tourist", label: "Tourist" }, { id: "business", label: "Business" }, { id: "transit", label: "Transit" },
];

export default function Eligibility() {
  const { nat, setNat } = useNationality();
  const [dest, setDest] = useState("");
  const [kind, setKind] = useState<VisaKind>("tourist");
  const c = BY_SLUG[dest];
  return (
    <div className="page narrow">
      <h1>Eligibility check</h1>
      <p className="muted lead">Find out in seconds whether you need a visa, a travel authorisation, or nothing at all.</p>
      <div className="card block form-grid">
        <NationalitySelect value={nat} onChange={setNat} id="elig-nat" label="I hold a passport from" />
        <DestinationSelect value={dest} onChange={setDest} id="elig-dest" label="I'm travelling to" placeholder="Select a destination" />
        <div className="field">
          <span className="label">Purpose of visit</span>
          <div className="chips">
            {KINDS.map((k) => <button type="button" key={k.id} className={"chip" + (kind === k.id ? " on" : "")} onClick={() => setKind(k.id)}>{k.label}</button>)}
          </div>
        </div>
      </div>
      {nat && c ? (
        <>
          <RequirementCard nat={nat} country={c} kind={kind} />
          <div className="btn-row">
            <Link to={`/countries/${c.slug}`} className="btn btn-primary">See {c.name} visa details</Link>
            <Link to={`/apply?country=${c.slug}&kind=${kind}`} className="btn btn-ghost">Apply now</Link>
          </div>
        </>
      ) : <p className="empty">Choose your nationality and a destination to see the result.</p>}
    </div>
  );
}
