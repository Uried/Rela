import { Check } from "lucide-react";
import Reveal from "../common/Reveal";
import "./HowItWorks.css";

export default function HowItWorks({ content }) {
  return (
    <section id={content.id} className="section how">
      <div className="container">
        <div className="how__head">
          <Reveal as="p" className="eyebrow">
            {content.eyebrow}
          </Reveal>
          <Reveal as="h2" className="how__title" delay={0.08}>
            {content.title} <em>{content.accent}</em>
          </Reveal>
        </div>

        <div className="how__list">
          {content.steps.map((step, i) => (
            <Reveal key={step.number} className="how-row" delay={i * 0.1}>
              <span className="how-row__num" aria-hidden="true">
                {step.number}
              </span>
              <div className="how-row__main">
                <h3 className="how-row__title">{step.title}</h3>
                {step.price && (
                  <p className="how-row__price">
                    <strong>{step.price.amount}</strong>
                    <span>{step.price.note}</span>
                  </p>
                )}
              </div>
              <p className="how-row__text">{step.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal as="p" className="how__note" delay={0.3}>
          <Check size={15} strokeWidth={2.4} aria-hidden="true" />
          {content.note}
        </Reveal>
      </div>
    </section>
  );
}
