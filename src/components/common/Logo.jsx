import { Link } from "react-router-dom";
import { BRAND } from "../../data/brand";
import { cn } from "../../utils/cn";
import "./Logo.css";

export default function Logo({ tone = "dark", className }) {
  return (
    <Link
      to="/"
      className={cn("logo", tone === "light" && "logo--light", className)}
      aria-label={`${BRAND.name} — retour à l'accueil`}
    >
      {BRAND.name}
      <span className="logo__dot" aria-hidden="true" />
    </Link>
  );
}
