import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import Button from "../common/Button";
import Reveal from "../common/Reveal";
import "./Hero.css";

export default function Hero({ content }) {
  const imgRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale: 1.07 },
        { scale: 1, duration: 3.4, ease: "power2.out" },
      );
    }, img);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero">
      <div className="hero__media">
        <img
          ref={imgRef}
          src={content.image.src}
          alt={content.image.alt}
          className="hero__img"
          fetchPriority="high"
        />
        <span className="hero__veil" aria-hidden="true" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <Reveal as="p" className="hero__eyebrow">
            {content.eyebrow}
          </Reveal>

          <Reveal as="h1" className="hero__title" delay={0.08}>
            {content.title} <em>{content.accent}</em>
          </Reveal>

          <Reveal as="p" className="hero__lead" delay={0.16}>
            {content.lead}
          </Reveal>

          <Reveal className="hero__actions" delay={0.24}>
            <Button to={content.primaryCta.to} variant="primary" size="lg" className="hero__discover-cta">
              {content.primaryCta.label}
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Button
              to={content.secondaryCta.to}
              variant="outline-light"
              size="lg"
            >
              {content.secondaryCta.label}
            </Button>
          </Reveal>
        </div>
      </div>

      <Reveal className="hero__scroll" delay={0.7} aria-hidden="true">
        <span className="hero__scroll-label">Défiler</span>
        <span className="hero__scroll-line" />
      </Reveal>
    </section>
  );
}
