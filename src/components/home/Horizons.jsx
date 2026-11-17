import Reveal from "../common/Reveal";
import { cn } from "../../utils/cn";
import "./Horizons.css";

export default function Horizons({ content }) {
  return (
    <section id={content.id} className="section horizons">
      <div className="container">
        <div className="horizons__head">
          <div>
            <Reveal as="p" className="eyebrow">
              {content.eyebrow}
            </Reveal>
            <Reveal as="h2" className="horizons__title" delay={0.08}>
              {content.title} <em>{content.accent}</em>
            </Reveal>
          </div>
          <Reveal as="p" className="horizons__lead" delay={0.16}>
            {content.lead}
          </Reveal>
        </div>

        <div className="horizons__grid">
          {content.blocks.map(
            ({ icon: Icon, index, title, text, tags, area, featured }, i) => (
              <Reveal
                key={title}
                className={`horizon-slot horizon-slot--${area}`}
                delay={i * 0.08}
              >
                <article className={cn("horizon", featured && "horizon--brand")}>
                  <span className="horizon__index" aria-hidden="true">
                    {index}
                  </span>
                  <span className="horizon__icon">
                    <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="horizon__title">{title}</h3>
                  <p className="horizon__text">{text}</p>
                  <ul className="horizon__tags" aria-label="Exemples">
                    {tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
