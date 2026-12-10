import { Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import useProfileData from "../hooks/useProfileData";
import { profileEntryStep } from "../utils/profileValidation";
import { ROUTES } from "../routes/routes";
import { ACCESS } from "../data/accessContent";
import Logo from "../components/common/Logo";
import Button from "../components/common/Button";
import Footer from "../components/layout/Footer";
import "./access.css";

export default function Access() {
  const { user } = useApp();
  const profile = useProfileData();
  if (user) {
    const step = profileEntryStep(profile);
    return <Navigate replace to={step === null ? ROUTES.profiles : `${ROUTES.createProfile}?etape=${step}`} />;
  }
  return (
    <div className="access-shell">
      <main className="access">
        <Logo />
        <section className="access__panel">
          <h1>{ACCESS.title}</h1>
          <div className="access__actions">
            <Button to={ROUTES.login}>{ACCESS.login}</Button>
            <Button to={ROUTES.signup} variant="secondary">{ACCESS.signup}</Button>
          </div>
          <p>{ACCESS.demo}</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
