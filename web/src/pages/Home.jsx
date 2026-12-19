import { t } from "../i18n";

export default function Home({ user, onLogout }) {
  return (
    <main>
      <div>
        <h1>{t("hello")}{user.email}</h1>
        <button onClick={onLogout}>{t("logout")}</button>
      </div>
    </main>
  );
}