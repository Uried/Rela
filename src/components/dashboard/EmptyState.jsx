import Button from "../common/Button";

export default function EmptyState({ icon: Icon, title, text, ctaTo, ctaLabel }) {
  return (
    <div className="empty">
      {Icon && (
        <p className="empty__icon">
          <Icon size={20} aria-hidden="true" />
        </p>
      )}
      <p className="empty__title">{title}</p>
      <p className="empty__text">{text}</p>
      {ctaTo && (
        <Button variant="secondary" to={ctaTo}>
          {ctaLabel}
        </Button>
      )}
    </div>
  );
}
