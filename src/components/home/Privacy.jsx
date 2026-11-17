import { Lock, User, Unlock } from "lucide-react";
import { BRAND } from "../../data/brand";
import Reveal from "../common/Reveal";
import "./Privacy.css";

export default function Privacy({ content }) {
  const { card } = content;

  return (
    <section id={content.id} className="section privacy">
      <div className="container privacy__grid">
        <div className="privacy__copy">
          <Reveal as="p" className="eyebrow eyebrow--accent-soft">
            {content.eyebrow}
          </Reveal>
          <Reveal as="h2" className="privacy__title" delay={0.08}>
            {content.title} <em>{content.accent}</em>
          </Reveal>
          <Reveal as="p" className="privacy__text" delay={0.16}>
            {content.text}
          </Reveal>

          <ul className="privacy__points">
            {content.points.map(({ icon: Icon, title, text }, i) => (
              <Reveal
                as="li"
                key={title}
                className="privacy__point"
                delay={0.2 + i * 0.07}
              >
                <span className="privacy__point-icon">
                  <Icon size={17} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="privacy__point-title">{title}</h3>
                  <p className="privacy__point-text">{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal as="p" className="privacy__disclaimer" delay={0.3}>
            {content.disclaimer}
          </Reveal>
        </div>

        <Reveal className="privacy__visual" delay={0.2} y={40}>
          <div
            className="profile-card"
            role="img"
            aria-label="Illustration d'une fiche de profil dont les coordonnées sont masquées"
          >
            <div className="profile-card__head">
              <span className="profile-card__avatar">
                <User size={22} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <div>
                <p className="profile-card__name">{card.name}</p>
                <p className="profile-card__meta">Membre {BRAND.name}</p>
              </div>
            </div>

            <dl className="profile-card__fields">
              {card.fields.map((field) => (
                <div key={field.label} className="profile-card__field">
                  <dt>{field.label}</dt>
                  <dd>{field.value}</dd>
                </div>
              ))}
            </dl>

            <div className="profile-card__contact">
              <p className="profile-card__contact-title">
                <Lock size={13} aria-hidden="true" />
                {card.contactTitle}
              </p>
              {card.contactRows.map((row) => (
                <div key={row} className="profile-card__contact-row">
                  <span className="profile-card__contact-label">{row}</span>
                  <span className="profile-card__blur" aria-hidden="true">
                    0• •• •• •• ••
                  </span>
                </div>
              ))}
            </div>

            <span className="profile-card__unlock">
              <Unlock size={14} aria-hidden="true" />
              {card.unlockLabel}
            </span>
            <p className="profile-card__note">{card.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
