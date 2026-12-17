import { useState } from "react";
import { BRANCHES, HEAD_OFFICE } from "../data/offices";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="page narrow">
      <h1>Contact us</h1>
      <p className="muted lead">Book a free consultation or ask a question. We'll reply by email.</p>
      {(HEAD_OFFICE || BRANCHES.length > 0) && (
        <div className="card block">
          {[HEAD_OFFICE, ...BRANCHES].filter(Boolean).map((o) => (
            <div key={o!.country}><strong>{o!.country}</strong><p className="muted">{o!.address}</p></div>
          ))}
        </div>
      )}
      {sent ? (
        <div className="card block"><h2>Message ready to send</h2><p className="muted">Thanks — this form isn't connected to a mailbox yet. Wire it up in <code>pages/Contact.tsx</code>.</p></div>
      ) : (
        <form className="card block form-grid" onSubmit={(e) => { e.preventDefault(); /* TODO: POST to your API */ setSent(true); }}>
          <div className="field"><label htmlFor="c-name">Full name</label><input id="c-name" required /></div>
          <div className="field"><label htmlFor="c-email">Email</label><input id="c-email" type="email" required /></div>
          <div className="field"><label htmlFor="c-topic">I'm interested in</label>
            <select id="c-topic"><option>Visa application</option><option>Study visa consultancy</option><option>Work visa consultancy</option><option>Travel insurance</option><option>Something else</option></select>
          </div>
          <div className="field"><label htmlFor="c-msg">Message</label><textarea id="c-msg" rows={5} required /></div>
          <button className="btn btn-primary">Send message</button>
        </form>
      )}
    </div>
  );
}
