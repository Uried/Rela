import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { cn } from "../../utils/cn";
import "./form.css";

const ICONS = {
  success: CheckCircle2,
  info: Info,
  error: AlertCircle,
};

export default function FormNotice({ variant = "info", title, children }) {
  const Icon = ICONS[variant];

  return (
    <div
      className={cn("notice", `notice--${variant}`)}
      role={variant === "error" ? "alert" : "status"}
    >
      <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
      <div>
        <p className="notice__title">{title}</p>
        <p className="notice__text">{children}</p>
      </div>
    </div>
  );
}
