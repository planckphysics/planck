import { Link } from "react-router";

export default function Landing() {
  return (
    <main>
      <h1>Inicio sin login</h1>
      <Link to="/auth">Entrar</Link>
    </main>
  );
}