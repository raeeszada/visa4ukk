import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";

export function ChatBubble() {
  const [open, setOpen] = useState(false);
  return (
    <div className="chat">
      {open && (
        <div className="chat-panel" role="dialog" aria-label="Help">
          <strong>Need a hand?</strong>
          <p className="muted">Pick a quick link, or send us a message and we'll reply by email.</p>
          <Link to="/eligibility" onClick={() => setOpen(false)}>Check my eligibility</Link>
          <Link to="/track" onClick={() => setOpen(false)}>Track an application</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Talk to a consultant</Link>
        </div>
      )}
      <button className="chat-btn" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close help" : "Open help"} aria-expanded={open}>
        <Icon name={open ? "x" : "chat"} size={24} />
      </button>
    </div>
  );
}
