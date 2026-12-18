import { useState } from "react";
import { Link } from "react-router";
import { authenticate } from "../api";
import Logo from "../components/Logo";
import PasswordField from "../components/PasswordField";
import Background from "../components/Background";

export default function Auth({ onLogin }) {
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const soon = () => setNotice("Coming soon");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      onLogin(await authenticate("login", body));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <main>
      <Background />
      <form className="card" onSubmit={handleSubmit}>
        <div>
          <Logo />
        </div>

        <div className="field">
          <label htmlFor="email">Email or username</label>
          <input id="email" name="email" type="text" autoComplete="username" required />
        </div>

        <PasswordField autoComplete="current-password" />
        <button type="button" className="link right" onClick={soon}>
          Forgot password?
        </button>

        {error && <div className="error" role="alert">{error}</div>}
        <button className="primary" disabled={busy}>
          {busy ? "Signing in..." : "Login"}
        </button>

        <div className="divider">or</div>

        <div className="socials">
          <button type="button" className="secondary" onClick={soon}>Continue with Google</button>
          <button type="button" className="secondary" onClick={soon}>Continue with Apple</button>
        </div>
        {notice && <p className="notice" role="status">{notice}</p>}

        <p className="switch">
          New to Planck? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </main>
  );
}