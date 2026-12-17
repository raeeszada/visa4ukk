import { Link } from "react-router-dom";
import { Flag } from "../components/Flag";
import { Icon } from "../components/Icon";
import { Accordion } from "../components/Accordion";
import { WorldBackdrop } from "../components/WorldBackdrop";
import { COUNTRIES } from "../data/countries";

const WHO = [
  { icon: "cap", title: "Students planning to study abroad", text: "Choose the right student visa and prepare the documents universities and embassies ask for." },
  { icon: "briefcase", title: "Professionals seeking jobs overseas", text: "Understand work visa rules for your destination before you accept an offer." },
  { icon: "users", title: "Families applying together", text: "Plan one application for the whole family and keep every passport and document in order." },
  { icon: "rocket", title: "Entrepreneurs and investors", text: "Find the visa that fits business trips, meetings and setting up in a new country." },
];

const SERVICES = [
  { icon: "users", title: "Visa consultancy", text: "One-to-one advice on study, work, family and visit visas — from choosing the right route to submitting your application." },
  { icon: "shield", title: "Travel insurance", text: "Cover that meets embassy requirements, including the €30,000 minimum for Schengen visas." },
  { icon: "doc", title: "Document review", text: "We check your passport, bank statements and letters against the embassy checklist before you apply." },
  { icon: "clock", title: "Appointment booking", text: "We find and book biometric and embassy appointments so you don't lose days waiting." },
];

const WHY = ["Clear updates at every step", "Documents checked before submission", "Straightforward fees shown up front", "Answers to your questions after approval"];

const FAQ = [
  { q: "Do I need a consultant to apply?", a: "No. Many visas can be applied for online. A consultant helps most when your case is complex, time is short, or you've been refused before." },
  { q: "Is travel insurance included in the visa fee?", a: "No, it's a separate service. We can arrange a policy that meets the embassy's requirements for your destination." },
  { q: "Can you guarantee my visa?", a: "No one can. The embassy makes the final decision. We make sure your application is complete and accurate." },
];

export default function Services() {
  return (
    <>
      <section className="hero hero-services">
        <WorldBackdrop />
        <div className="hero-in split">
          <div>
            <h1 className="display">Visa consultancy for study, work and travel</h1>
            <p className="lead">Get guidance on student, tourist and business visas, from choosing the right one to submitting your application.</p>
            <div className="btn-row">
              <Link to="/contact" className="btn btn-primary btn-lg">Book free consultation</Link>
              <Link to="/apply" className="btn btn-ghost btn-lg">Apply now</Link>
            </div>
            <dl className="mini-stats">
              <div><dt>{COUNTRIES.length}</dt><dd>Destinations</dd></div>
              <div><dt>3</dt><dd>Visa types per country</dd></div>
              <div><dt>4</dt><dd>Simple steps to apply</dd></div>
            </dl>
          </div>
          <div className="flag-grid" aria-hidden="true">
            {["ae", "gb", "us", "tr", "jp", "fr"].map((i) => <Flag key={i} iso={i} />)}
          </div>
        </div>
      </section>

      <section className="page">
        <h2 className="center-text">What we provide</h2>
        <div className="grid-4">
          {SERVICES.map((s) => (
            <article key={s.title} className="card feature">
              <span className="feature-ico"><Icon name={s.icon} size={26} /></span>
              <h3>{s.title}</h3><p className="muted">{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page">
        <h2 className="center-text">Who needs a visa consultant?</h2>
        <p className="muted center-text">Clients with different goals, one clear process.</p>
        <div className="grid-4">
          {WHO.map((s) => (
            <article key={s.title} className="card feature">
              <span className="feature-ico"><Icon name={s.icon} size={26} /></span>
              <h3>{s.title}</h3><p className="muted">{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="page">
          <h2 className="center-text">Why people choose us</h2>
          <p className="muted center-text">Care in every step of the visa process.</p>
          <ul className="why">
            {WHY.map((w) => <li key={w}><span className="why-ico"><Icon name="check" size={16} /></span>{w}</li>)}
          </ul>
        </div>
      </section>

      <section className="page">
        <div className="cta-band">
          <h2>Ready to start your journey abroad?</h2>
          <p>Let us guide you through every step of your visa application.</p>
          <div className="btn-row center">
            <Link to="/contact" className="btn btn-primary">Book free consultation</Link>
            <Link to="/contact" className="btn btn-ghost">Contact us</Link>
          </div>
        </div>
      </section>

      <section className="page narrow">
        <h2 className="center-text">Frequently asked questions</h2>
        <Accordion name="faq-services" items={FAQ} />
      </section>
    </>
  );
}
