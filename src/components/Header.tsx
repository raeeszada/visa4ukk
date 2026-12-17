import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { useTheme } from "../lib/theme";

const NAV = [
  { to: "/visa", label: "Visa" },
  { to: "/countries", label: "Countries" },
  { to: "/services", label: "Services" },
  { to: "/eligibility", label: "Eligibility" },
  { to: "/track", label: "Track" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const close = () => setOpen(false);
  return (
    <header className="header">
      <div className="header-in">
        <Logo />
        <nav className={"nav" + (open ? " open" : "")} aria-label="Main">
          {NAV.map((n) => <NavLink key={n.to} to={n.to} onClick={close}>{n.label}</NavLink>)}
          <div className="nav-mobile-actions">
            <Link to="/admin" onClick={close}>Admin</Link>
            <Link to="/login" onClick={close}>Log in</Link>
          </div>
        </nav>
        <div className="header-actions">
          <Link to="/admin" className="text-link hide-sm">Admin</Link>
          <Link to="/login" className="text-link hide-sm">Log in</Link>
          <button className="icon-btn" onClick={toggle} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} title="Toggle theme">
            <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
          </button>
          <Link to="/apply" className="btn btn-primary btn-sm">Apply now</Link>
          <button className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            <Icon name={open ? "x" : "menu"} size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
