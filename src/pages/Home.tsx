import { Link } from "react-router-dom";
import { WorldBackdrop } from "../components/WorldBackdrop";
import { Icon } from "../components/Icon";
import { Flag } from "../components/Flag";
import { COUNTRIES } from "../data/countries";

const OFFER = [
  { icon: "globe", title: "Visa applications", text: `Tourist, business and transit visas for ${COUNTRIES.length}+ destinations, applied for online.` },
  { icon: "search", title: "Eligibility checks", text: "Choose your nationality and destination to see exactly what applies to you before you pay anything." },
  { icon: "shield", title: "Consultancy and insurance", text: "Human guidance for study, work and family visas, plus travel insurance that meets embassy rules." },
];

export default function Home() {
  return (
    <>
      <section className="hero hero-home">
        <WorldBackdrop />
        <div className="hero-in">
          <h1 className="display">Your visa, from the first question to the approval.</h1>
          <p className="lead">Visa4.uk helps travellers in the UK and around the world check requirements, apply online and follow every step of their application.</p>
          <div className="btn-row">
            <Link to="/visa" className="btn btn-primary btn-lg">Check requirements</Link>
            <Link to="/contact" className="btn btn-ghost btn-lg">Book free consultation</Link>
          </div>
          <div className="flag-strip" aria-hidden="true">
            {["gb", "us", "ae", "tr", "jp", "fr", "au", "ca"].map((i) => <Flag key={i} iso={i} />)}
          </div>
        </div>
      </section>

      <section className="page">
        <div className="intro">
          <h2>A calmer way to apply for a visa</h2>
          <p className="lead muted">Visa rules change by passport and by destination. We turn them into a short checklist, take care of the paperwork with you, and keep you updated until your visa arrives.</p>
        </div>
        <div className="grid-3">
          {OFFER.map((o) => (
            <article className="card feature" key={o.title}>
              <span className="feature-ico"><Icon name={o.icon} size={26} /></span>
              <h3>{o.title}</h3>
              <p className="muted">{o.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page">
        <div className="cta-band">
          <h2>Ready to start your journey abroad?</h2>
          <p>Pick a destination or talk to a consultant. We'll guide you through every step.</p>
          <div className="btn-row center">
            <Link to="/visa" className="btn btn-primary">Browse destinations</Link>
            <Link to="/services" className="btn btn-ghost">See our services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
