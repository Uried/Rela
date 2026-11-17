import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "../common/Button";
import Reveal from "../common/Reveal";
import "./CTASection.css";

gsap.registerPlugin(ScrollTrigger);

export default function CTASection({ content }) {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    const section = sectionRef.current;
    if (
      !img ||
      !section ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="cta">
      <div className="cta__media">
        <img
          ref={imgRef}
          src={content.image.src}
          alt={content.image.alt}
          className="cta__img"
          loading="lazy"
        />
        <span className="cta__veil" aria-hidden="true" />
      </div>

      <div className="container cta__inner">
        <Reveal as="p" className="cta__eyebrow">
          {content.eyebrow}
        </Reveal>
        <Reveal as="h2" className="cta__title" delay={0.08}>
          {content.title} <em>{content.accent}</em>
        </Reveal>
        <Reveal as="p" className="cta__text" delay={0.16}>
          {content.text}
        </Reveal>
        <Reveal className="cta__actions" delay={0.24}>
          <Button to={content.button.to} variant="primary" size="lg">
            {content.button.label}
            <ArrowRight size={18} aria-hidden="true" />
          </Button>
        </Reveal>
        <Reveal as="p" className="cta__note" delay={0.3}>
          {content.note}
        </Reveal>
      </div>
    </section>
  );
}
