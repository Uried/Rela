import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";
import "./Logo.css";

export default function Logo({ tone = "dark", className }) {
  return (
    <Link
      to="/"
      className={cn("logo", tone === "light" && "logo--light", className)}
      aria-label="Rela — retour à l'accueil"
    >
      Rela<span className="logo__dot" aria-hidden="true" />
    </Link>
  );
}
