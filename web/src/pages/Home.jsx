export default function Home({ user, onLogout }) {
  return (
    <main>
      <h1>Hola, {user.email}</h1>
      <button onClick={onLogout}>Cerrar sesión</button>
    </main>
  );
}