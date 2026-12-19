import { Link } from "react-router";
import { t } from "../i18n";

export default function Landing() {
  return (
    <main>
      <div>
        <h1>{t("home")}</h1>
        <Link to="/auth">{t("login")}</Link>
      </div>
    </main>
  );
}