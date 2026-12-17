import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router";

export default function App() {
  const [user, setUser] = useState(undefined); // undefined = verificando
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/me")
      .then((res) => (res.ok ? res.json() : null))
      .then(setUser)
      .catch(() => setUser(null));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const action = e.nativeEvent.submitter.value; // login o register
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch(`/api/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.error);
      setUser(data);
    } catch {
      setError("No se pudo conectar con el servidor");
    }
  }

  async function logout() {
    const res = await fetch("/api/logout", { method: "POST" });
    if (res.ok) setUser(null);
  }

  if (user === undefined) return <p>Cargando...</p>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/home" replace /> : (
          <main><h1>Inicio sin login</h1><Link to="/auth">Entrar</Link></main>
        )} />
        <Route path="/auth" element={user ? <Navigate to="/home" replace /> : (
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
        )} />
        <Route path="/home" element={user ? (
          <main><h1>Hola, {user.email}</h1><button onClick={logout}>Cerrar sesión</button></main>
        ) : <Navigate to="/auth" replace />} />
      </Routes>
    </BrowserRouter>
  );
}