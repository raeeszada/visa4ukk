import { useState } from "react";
import { Flag } from "../components/Flag";

type Mode = "login" | "signup";

export default function Login() {
  const [mode, setMode] = useState<Mode>("login");
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");
  const login = mode === "login";
  return (
    <div className="page">
      <div className="auth card">
        <aside className="auth-side">
          <h2>Your visa applications, in one place</h2>
          <p>Save your details, continue where you left off and track every status.</p>
          <div className="flag-grid" aria-hidden="true">{["ae", "gb", "us", "jp", "tr", "fr"].map((i) => <Flag key={i} iso={i} />)}</div>
        </aside>
        <div className="auth-form">
          <div className="seg" role="tablist">
            <button role="tab" aria-selected={login} className={login ? "on" : ""} onClick={() => { setMode("login"); setMsg(""); }}>Log in</button>
            <button role="tab" aria-selected={!login} className={!login ? "on" : ""} onClick={() => { setMode("signup"); setMsg(""); }}>Sign up</button>
          </div>
          <h1 className="h2">{login ? "Log in to your account" : "Create your account"}</h1>
          <button type="button" className="btn btn-outline btn-block" onClick={() => setMsg("Google sign-in isn't connected yet.")}>
            <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.5-4.2 7-10.3 7-17.6z"/><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>
            Continue with Google
          </button>
          <div className="or"><span>or use email</span></div>
          <form onSubmit={(e) => { e.preventDefault(); /* TODO: call your auth API */ setMsg("Authentication isn't connected yet."); }}>
            {!login && <div className="field"><label htmlFor="a-name">Full name</label><input id="a-name" autoComplete="name" required /></div>}
            <div className="field"><label htmlFor="a-email">Email</label><input id="a-email" type="email" autoComplete="email" required /></div>
            <div className="field"><label htmlFor="a-pass">Password</label>
              <div className="pass">
                <input id="a-pass" type={show ? "text" : "password"} autoComplete={login ? "current-password" : "new-password"} required minLength={8} />
                <button type="button" onClick={() => setShow((s) => !s)}>{show ? "Hide" : "Show"}</button>
              </div>
            </div>
            {login && <a className="forgot" href="#forgot" onClick={(e) => { e.preventDefault(); setMsg("Password reset isn't connected yet."); }}>Forgot password?</a>}
            <button className="btn btn-primary btn-block btn-lg">{login ? "Log in" : "Create account"}</button>
            {msg && <p className="notice" role="status">{msg}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}
