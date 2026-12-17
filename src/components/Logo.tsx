import { Link } from "react-router-dom";

export function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link to="/" className={"logo" + (footer ? " logo-footer" : "")} aria-label="Visa4.uk home">
      <span className="logo-word">Visa</span>
      <span className="logo-tile">4</span>
      <span className="logo-uk">.uk</span>
    </Link>
  );
}
