import { useState } from "react";
import { Link } from "react-router";
import { authenticate } from "../api";
import Logo from "../components/Logo";
import PasswordField from "../components/PasswordField";
import Background from "../components/Background";

export default function Register({ onLogin }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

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

        <p className="switch">
          Already have an account? <Link to="/auth">Login</Link>
        </p>
      </form>
    </main>
  );
}