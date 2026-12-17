import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BY_SLUG, COUNTRIES, REGIONS } from "../data/countries";
import { CountrySection } from "../components/CountrySection";
import { DestinationSelect } from "../components/DestinationSelect";
import { WorldBackdrop } from "../components/WorldBackdrop";
import { Flag } from "../components/Flag";
import { Icon } from "../components/Icon";
import { Accordion } from "../components/Accordion";

const SPOTLIGHT = ["united-kingdom", "france", "united-arab-emirates", "turkey", "japan", "united-states", "australia", "thailand", "italy", "canada"].map((s) => BY_SLUG[s]);

const STEPS = [
  { icon: "globe", title: "Pick a destination", text: "See visa types, fees and the documents you need." },
  { icon: "doc", title: "Fill in the form", text: "Enter your passport and travel details." },
  { icon: "card", title: "Pay and submit", text: "Review everything, pay the fee and get a reference number." },
  { icon: "send", title: "Track and receive", text: "Follow your status and download your visa by email." },
];

const FAQ = [
  { q: "How long does processing take?", a: "Most visas take between 3 and 15 days once your documents are verified. Each destination page shows its own estimate." },
  { q: "Can I edit my application after submitting?", a: "You can correct details until the application is sent to the embassy. After that, contact us and we'll advise on the next step." },
  { q: "What if my visa is refused?", a: "The embassy makes the final decision. We'll explain the reason given and help you decide whether to re-apply or appeal." },
];

export default function Visa() {
  const nav = useNavigate();
  const [dest, setDest] = useState("");
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % SPOTLIGHT.length), 2600);
    return () => clearInterval(t);
  }, []);
  const spot = SPOTLIGHT[i];

  return (
    <>
      <section className="hero hero-search">
        <WorldBackdrop />
        <div className="hero-in center-text">
          <h1 className="display spot">
            <span>Get</span>
            <span className="spot-country" key={spot.slug}><Flag iso={spot.iso} />{spot.name}</span>
            <span>Visa Online</span>
          </h1>
          <form className="search-card" onSubmit={(e) => { e.preventDefault(); if (dest) nav(`/countries/${dest}`); }}>
            <DestinationSelect value={dest} onChange={setDest} id="hero-dest" hideLabel label="Destination" />
            <button className="btn btn-primary btn-lg" disabled={!dest}>Check requirements</button>
          </form>
          <ul className="checks">
            <li><Icon name="check" size={16} />{COUNTRIES.length}+ destinations</li>
            <li><Icon name="check" size={16} />Online tracking</li>
            <li><Icon name="check" size={16} />Secure online application</li>
          </ul>
        </div>
      </section>

      <div className="page">
        {REGIONS.map((r) => <CountrySection key={r.id} region={r.id} />)}
      </div>

      <section className="band">
        <div className="page">
          <h2>How it works</h2>
          <div className="grid-4">
            {STEPS.map((s) => (
              <div key={s.title} className="step">
                <span className="step-ico"><Icon name={s.icon} size={26} /></span>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page narrow">
        <h2>Common questions</h2>
        <Accordion name="faq-home" items={FAQ} />
      </section>
    </>
  );
}
