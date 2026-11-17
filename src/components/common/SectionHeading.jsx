import { cn } from "../../utils/cn";
import Reveal from "./Reveal";
import "./SectionHeading.css";

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "dark",
  className,
}) {
  return (
    <div
      className={cn(
        "section-heading",
        `section-heading--${align}`,
        tone === "light" && "section-heading--light",
        className,
      )}
    >
      {eyebrow && (
        <Reveal as="p" className={cn("eyebrow", tone === "light" && "eyebrow--accent-soft")}>
          {eyebrow}
        </Reveal>
      )}
      <Reveal as="h2" delay={0.08}>
        {title}
      </Reveal>
      {lead && (
        <Reveal as="p" className="lead section-heading__lead" delay={0.16}>
          {lead}
        </Reveal>
      )}
    </div>
  );
}
