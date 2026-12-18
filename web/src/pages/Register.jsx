import { useState } from "react";
import { Link } from "react-router";
import { authenticate } from "../api";
import Background from "../components/Background";
import Logo from "../components/Logo";
import PasswordField from "../components/PasswordField";

export default function Register({ onLogin }) {
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const soon = () => setNotice("Coming soon");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const { email, password, confirm } = Object.fromEntries(new FormData(e.currentTarget));
    if (password !== confirm) return setError("Passwords don't match");
    setBusy(true);
    try {
      onLogin(await authenticate("register", { email, password }));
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
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>

        <PasswordField autoComplete="new-password" />
        <PasswordField name="confirm" label="Confirm password" autoComplete="new-password" />

        {error && <div className="error" role="alert">{error}</div>}
        <button className="primary" disabled={busy}>
          {busy ? "Creating account..." : "Create account"}
        </button>

        <div className="divider">or</div>

        <div className="socials">
          <button type="button" className="secondary" onClick={soon}>Continue with Google</button>
          <button type="button" className="secondary" onClick={soon}>Continue with Apple</button>
        </div>
        {notice && <p className="notice" role="status">{notice}</p>}

        <p className="switch">
          Already have an account? <Link to="/auth">Login</Link>
        </p>
      </form>
    </main>
  );
}