import { useState } from "react";
import { Icon } from "../components/Icon";

const STAGES = ["Application received", "Documents verified", "Submitted to embassy", "Decision", "Visa sent by email"];

export default function Track() {
  const [ref, setRef] = useState("");
  const [shown, setShown] = useState<string | null>(null);
  return (
    <div className="page narrow">
      <h1>Track your application</h1>
      <p className="muted lead">Enter the reference number from your confirmation email.</p>
      <form className="card block inline-form" onSubmit={(e) => { e.preventDefault(); if (ref.trim()) setShown(ref.trim().toUpperCase()); }}>
        <div className="field grow">
          <label htmlFor="ref">Reference number</label>
          <input id="ref" value={ref} onChange={(e) => setRef(e.target.value)} placeholder="e.g. V4UK-482913" />
        </div>
        <button className="btn btn-primary">Track</button>
      </form>
      {shown && (
        <div className="card block">
          <h2>{shown}</h2>
          {/* TODO: replace this sample with a call to your tracking API. */}
          <p className="notice">Sample status — live tracking connects when your backend is ready.</p>
          <ol className="timeline">
            {STAGES.map((s, i) => (
              <li key={s} className={i === STAGES.length - 1 ? "last" : ""}>
                <span className={"dot" + (i > 1 ? " off" : "")} />
                <div><p><b>{s}</b></p><p className="muted">{i <= 1 ? "Completed" : "Pending"}</p></div>
              </li>
            ))}
          </ol>
        </div>
      )}
      {!shown && <p className="empty"><Icon name="search" size={18} /> Your status appears here.</p>}
    </div>
  );
}
