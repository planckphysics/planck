import { useState } from "react";
import { authenticate } from "../api";

export default function Auth({ onLogin }) {
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const action = e.nativeEvent.submitter.value;
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      onLogin(await authenticate(action, body));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main>
      <h1>Autenticación</h1>
      <form onSubmit={handleSubmit}>
        <input name="email" type="email" placeholder="Correo" required />
        <input name="password" type="password" placeholder="Contraseña" minLength={8} required />
        <button value="login">Entrar</button>
        <button value="register">Crear cuenta</button>
        {error && <p>{error}</p>}
      </form>
    </main>
  );
}