import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { BY_SLUG, byRegion, plansFor, REGION_TITLE } from "../data/countries";
import { documentsFor, getPolicy } from "../data/policy";
import { CURRENCY, CURRENCY_NOTE } from "../config";
import { addDays, fmtShort } from "../lib/dates";
import { useWikiImage } from "../lib/wiki";
import { useNationality } from "../lib/nationality";
import type { VisaKind } from "../types";
import { Flag } from "../components/Flag";
import { Icon } from "../components/Icon";
import { NationalitySelect } from "../components/NationalitySelect";
import { RequirementCard } from "../components/RequirementCard";
import { Accordion } from "../components/Accordion";
import { CountryCard } from "../components/CountryCard";
import Simple from "./Simple";

const SECTIONS = [
  { id: "requirements", label: "Your requirements" },
  { id: "plan", label: "Plan Details" },
  { id: "disclaimer", label: "Plan Disclaimer" },
  { id: "schedule", label: "Visa Schedule" },
  { id: "documents", label: "Documents Required" },
  { id: "info", label: "Important Information" },
  { id: "faq", label: "FAQ" },
];

export default function CountryPage() {
  const { slug = "" } = useParams();
  const c = BY_SLUG[slug];
  const nav = useNavigate();
  const { nat, setNat } = useNationality();
  const [kind, setKind] = useState<VisaKind>("tourist");
  const [travellers, setTravellers] = useState(1);
  const [ready, setReady] = useState<Record<string, boolean>>({});
  const [active, setActive] = useState("requirements");
  const photo = useWikiImage(c?.wiki ?? "", 960, !!c);

  useEffect(() => { setKind("tourist"); setTravellers(1); setReady({}); }, [slug]);

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (vis) setActive(vis.target.id);
    }, { rootMargin: "-110px 0px -60% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [slug]);

  const plans = useMemo(() => (c ? plansFor(c) : []), [c]);
  if (!c) return <Simple title="Destination not found" text="We couldn't find that country. Try the destinations list." />;

  const plan = plans.find((p) => p.kind === kind)!;
  const policy = nat ? getPolicy(nat, c, kind) : null;
  const docs = documentsFor(c, kind, policy ?? getPolicy("xx", c, kind));
  const readyCount = docs.filter((d) => ready[d]).length;
  const today = new Date();
  const [dMin, dMax] = c.days;
  const schedule = [
    { d: today, t: "Process initiation", s: "Our representative will connect with you, if required." },
    { d: addDays(today, 1), t: "Application review", s: "Your application and documents are reviewed." },
    { d: addDays(today, 2), t: "Applied to embassy", s: "Application submitted to the embassy.", tag: "Embassy" },
    { d: addDays(today, dMax), t: "Application status", s: `Estimated completion in ${dMin}–${dMax} days.`, last: true },
  ];
  const more = byRegion(c.region).filter((x) => x.slug !== c.slug).slice(0, 5);
  const faq = [
    { q: `How long does the ${c.name} visa take?`, a: `The ${kind} visa usually takes ${dMin}–${dMax} days once your documents are verified.` },
    { q: `How long can I stay in ${c.name}?`, a: `A ${kind} visa allows a stay of ${plan.stay} with ${plan.validity} validity (${plan.entry.toLowerCase()} entry).` },
    { q: "Which documents do I need?", a: `You'll need: ${docs.join(", ")}. The checklist above updates with your nationality and visa type.` },
  ];

  return (
    <div className="country-layout">
      <aside className="side card">
        <h2>{c.name} Visa Application</h2>
        <p className="muted">Your plan summary is here</p>
        <nav aria-label="Page sections">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={active === s.id ? "on" : ""}
              onClick={(e) => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
              {s.label}
            </a>
          ))}
        </nav>
      </aside>

      <div className="country-main">
        <div className="banner" style={photo ? { backgroundImage: `url(${photo})` } : undefined}>
          <div className="banner-shade" />
          <div className="banner-in">
            <Flag iso={c.iso} className="banner-flag" title={`${c.name} flag`} />
            <div>
              <Link to={`/countries?region=${c.region}`} className="banner-region"><Icon name="mountain" size={16} /> {REGION_TITLE[c.region]}</Link>
              <h1>{c.name}</h1>
            </div>
          </div>
        </div>

        <section id="requirements" className="card block">
          <h2>Your requirements</h2>
          <p className="muted">Tell us which passport you hold and we'll show what applies when you travel to {c.name}.</p>
          <div className="nat-row"><NationalitySelect value={nat} onChange={setNat} id="country-nat" /></div>
          {nat ? <RequirementCard nat={nat} country={c} kind={kind} /> : (
            <p className="empty">Select your nationality to see the conditions for a {kind} visa to {c.name}.</p>
          )}
        </section>

        <section id="plan" className="card block">
          <div className="plan-top">
            <span className="pill">Processing in {dMin}–{dMax} days</span>
            {plans.map((p) => (
              <button key={p.kind} className={"tab" + (kind === p.kind ? " on" : "")} onClick={() => setKind(p.kind)}>{p.label}</button>
            ))}
            <span className="price"><Icon name="user" size={22} />{CURRENCY}{plan.fee}</span>
          </div>
          <div className="stats-4">
            <div><span>Visa type</span><strong>{plan.label}</strong></div>
            <div><span>Stay</span><strong>{plan.stay}</strong></div>
            <div><span>Validity</span><strong>{plan.validity}</strong></div>
            <div><span>Entry type</span><strong>{plan.entry}</strong></div>
          </div>
          <div className="buy">
            <div className="stepper">
              <button onClick={() => setTravellers((n) => Math.max(1, n - 1))} aria-label="Remove traveller">-</button>
              <span>{travellers} traveller{travellers > 1 ? "s" : ""}</span>
              <button onClick={() => setTravellers((n) => Math.min(9, n + 1))} aria-label="Add traveller">+</button>
              <span className="total">Total <strong>{CURRENCY}{plan.fee * travellers}</strong></span>
            </div>
            <button className="btn btn-primary" onClick={() => nav(`/apply?country=${c.slug}&kind=${kind}&travellers=${travellers}`)}>
              Apply for {plan.label} visa
            </button>
          </div>
        </section>

        <div className="two-col">
          <section id="schedule" className="card block">
            <h2>Visa Schedule</h2>
            <ol className="timeline">
              {schedule.map((s, i) => (
                <li key={s.t} className={s.last ? "last" : ""}>
                  <span className="dot" />
                  <div>
                    <p><b className="date">{fmtShort(s.d)}</b> {s.t} {s.tag && <span className="tag">{s.tag}</span>}</p>
                    <p className="muted">{s.s}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section className="card block">
            <h2 className="h-icon"><span className="h-ico"><Icon name="clock" size={22} /></span>Timings &amp; Holidays</h2>
            <div className="inset">
              <strong>Public holidays</strong>
              <p className="muted">Processing timelines may vary with public holidays in your country and in {c.name}.</p>
            </div>
          </section>
        </div>

        <section id="disclaimer" className="card block">
          <h2>Plan Disclaimer</h2>
          <p className="muted">Fees are shown in {CURRENCY_NOTE} and may change. The final decision on every visa is made by the embassy, and timelines are estimates.</p>
        </section>

        <section id="documents" className="card block">
          <div className="docs-head"><h2>Documents Required</h2><span className="muted">{readyCount}/{docs.length} ready</span></div>
          <div className="docs">
            {docs.map((d) => (
              <label key={d} className={"doc" + (ready[d] ? " on" : "")}>
                <input type="checkbox" checked={!!ready[d]} onChange={(e) => setReady((r) => ({ ...r, [d]: e.target.checked }))} />
                <span className="radio" />{d}
              </label>
            ))}
          </div>
        </section>

        <section id="info" className="card block">
          <h2>Important Information</h2>
          <ul className="bullets muted">
            <li>Your passport must be valid for at least 6 months.</li>
            <li>Keep the documents from the checklist ready.</li>
            <li>Processing starts after your documents are verified.</li>
            <li>Fees are shown per traveller in {CURRENCY_NOTE}.</li>
          </ul>
        </section>

        <section id="faq">
          <h2>FAQ</h2>
          <Accordion name={`faq-${c.slug}`} items={faq} />
        </section>

        <section className="more">
          <h2>More in {REGION_TITLE[c.region]}</h2>
          <div className="grid-cards">{more.map((x) => <CountryCard key={x.slug} country={x} />)}</div>
        </section>
      </div>
    </div>
  );
}
