import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { BRANCHES, HEAD_OFFICE } from "../data/offices";

export function Footer() {
  const hasOffices = !!HEAD_OFFICE || BRANCHES.length > 0;
  return (
    <footer className="footer">
      <div className="footer-in">
        <div className="footer-brand">
          <Logo footer />
          <p>Apply for your visa online and track every step.</p>
        </div>

        {/* Offices appear here once you fill in src/data/offices.ts */}
        {hasOffices && (
          <>
            {HEAD_OFFICE && (
              <div><h4>Head Office</h4><strong>{HEAD_OFFICE.country}</strong><p>{HEAD_OFFICE.address}</p>{HEAD_OFFICE.phone && <p>{HEAD_OFFICE.phone}</p>}</div>
            )}
            {BRANCHES.length > 0 && (
              <div><h4>Branches</h4>{BRANCHES.map((b) => <div key={b.country}><strong>{b.country}</strong><p>{b.address}</p>{b.phone && <p>{b.phone}</p>}</div>)}</div>
            )}
          </>
        )}

        <div>
          <h4>Quick links</h4>
          <ul>
            <li><Link to="/countries">All countries</Link></li>
            <li><Link to="/eligibility">Eligibility check</Link></li>
            <li><Link to="/apply">Start an application</Link></li>
            <li><Link to="/track">Track application</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
            <li><Link to="/login">Log in</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-base">© {new Date().getFullYear()} Visa4.uk. All rights reserved.</div>
    </footer>
  );
}
