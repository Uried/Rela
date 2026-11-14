import Reveal from "../common/Reveal";
import { cn } from "../../utils/cn";
import "./Philosophy.css";

export default function Philosophy({ content }) {
  return (
    <section id={content.id} className="section philosophy">
      <div className="container philosophy__grid">
        <Reveal className="philosophy__media" y={40}>
          <figure className="philosophy__figure">
            <img
              src={content.image.src}
              alt={content.image.alt}
              loading="lazy"
            />
            <figcaption>{content.image.caption}</figcaption>
          </figure>
        </Reveal>

        <div className="philosophy__copy">
          <Reveal as="p" className="eyebrow">
            {content.eyebrow}
          </Reveal>
          <Reveal as="h2" className="philosophy__title" delay={0.08}>
            {content.title} <em>{content.accent}</em>
          </Reveal>
          {content.paragraphs.map((paragraph, i) => (
            <Reveal
              key={paragraph.slice(0, 24)}
              as="p"
              className={cn(
                "philosophy__text",
                i === 0 && "philosophy__text--first",
              )}
              delay={0.14 + i * 0.06}
            >
              {paragraph}
            </Reveal>
          ))}
          <Reveal as="p" className="philosophy__sign" delay={0.32}>
            {content.signature}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
