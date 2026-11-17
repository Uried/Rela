import { cn } from "../../utils/cn";

export default function StatusPill({ tone = "neutral", children }) {
  return <span className={cn("apill", `apill--${tone}`)}>{children}</span>;
}
