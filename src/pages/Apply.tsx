import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { BY_SLUG, plansFor } from "../data/countries";
import { CURRENCY } from "../config";
import { useNationality } from "../lib/nationality";
import { DestinationSelect } from "../components/DestinationSelect";
import { NationalitySelect } from "../components/NationalitySelect";
import { RequirementCard } from "../components/RequirementCard";
import type { VisaKind } from "../types";

export default function Apply() {
  const [params] = useSearchParams();
  const { nat, setNat } = useNationality();
  const [dest, setDest] = useState(params.get("country") ?? "");
  const [kind, setKind] = useState<VisaKind>((params.get("kind") as VisaKind) || "tourist");
  const [n, setN] = useState(Math.min(9, Math.max(1, Number(params.get("travellers")) || 1)));
  const [done, setDone] = useState<string | null>(null);
  const c = BY_SLUG[dest];
  const plan = c ? plansFor(c).find((p) => p.kind === kind) : undefined;

  if (done) {
    return (
      <div className="page narrow center-text">
        <h1>Application started</h1>
        <p className="lead muted">Your reference number is</p>
        <p className="ref">{done}</p>
        <p className="notice">Sample reference — applications save to your backend once it's connected.</p>
        <Link to="/track" className="btn btn-primary">Track application</Link>
      </div>
    );
  }
  return (
    <div className="page narrow">
      <h1>Start your application</h1>
      <p className="muted lead">Tell us where you're going and who's travelling.</p>
      <form className="card block form-grid" onSubmit={(e) => { e.preventDefault(); /* TODO: POST to your API */ setDone("V4UK-" + Math.floor(100000 + Math.random() * 900000)); }}>
        <DestinationSelect value={dest} onChange={setDest} id="ap-dest" label="Destination" placeholder="Select a destination" />
        <NationalitySelect value={nat} onChange={setNat} id="ap-nat" label="Nationality" />
        <div className="field"><span className="label">Visa type</span>
          <div className="chips">{(["tourist", "business", "transit"] as VisaKind[]).map((k) => (
            <button type="button" key={k} className={"chip" + (kind === k ? " on" : "")} onClick={() => setKind(k)}>{k[0].toUpperCase() + k.slice(1)}</button>))}</div>
        </div>
        {nat && c && <RequirementCard nat={nat} country={c} kind={kind} />}
        <div className="field"><label htmlFor="ap-name">Full name (as on passport)</label><input id="ap-name" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="ap-email">Email</label><input id="ap-email" type="email" required autoComplete="email" /></div>
        <div className="field"><label htmlFor="ap-pass">Passport number</label><input id="ap-pass" required /></div>
        <div className="field"><label htmlFor="ap-date">Planned travel date</label><input id="ap-date" type="date" required /></div>
        <div className="field"><label htmlFor="ap-n">Travellers</label><input id="ap-n" type="number" min={1} max={9} value={n} onChange={(e) => setN(Math.min(9, Math.max(1, Number(e.target.value) || 1)))} /></div>
        {plan && <p className="total-line">Total <strong>{CURRENCY}{plan.fee * n}</strong></p>}
        <button className="btn btn-primary btn-lg" disabled={!c || !nat}>Continue</button>
      </form>
    </div>
  );
}
