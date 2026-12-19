import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { getMe, logout } from "./api";
import { t } from "./i18n";
import Landing from "./pages/Landing";
import Background from "./components/Background";
import Auth from "./pages/Auth";
import Register from "./pages/Register";
import Home from "./pages/Home";

export default function App() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    getMe().then(setUser).catch(() => setUser(null));
  }, []);

  async function handleLogout() {
    const res = await logout();
    if (res.ok) setUser(null);
  }

  if (user === undefined) return <p>{t("loading")}</p>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/home" replace /> : <Landing />} />
        <Route path="/auth" element={user ? <Navigate to="/home" replace /> : <Auth onLogin={setUser} />} />
        <Route path="/register" element={user ? <Navigate to="/home" replace /> : <Register onLogin={setUser} />} />
        <Route path="/home" element={user ? <Home user={user} onLogout={handleLogout} /> : <Navigate to="/auth" replace />} />
      </Routes>
    </BrowserRouter>
  );
}