import { Compass, Handshake } from "lucide-react";
import { REQUESTER_LABELS } from "../../data/requesterContent";
import { cn } from "../../utils/cn";
import "../onboarding/requester.css";

export default function RequesterBadge({ type, className }) {
  if (type !== "principal" && type !== "secondaire") return null;
  const Icon = type === "principal" ? Compass : Handshake;
  return (
    <span className={cn("req-badge", `req-badge--${type}`, className)}>
      <Icon size={12} aria-hidden="true" />
      {REQUESTER_LABELS[type]}
    </span>
  );
}
