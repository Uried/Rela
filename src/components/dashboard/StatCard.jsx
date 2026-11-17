import { Link } from "react-router-dom";

export default function StatCard({ icon: Icon, label, value, to }) {
  const inner = (
    <>
      <span className="stat__icon">
        <Icon size={17} aria-hidden="true" />
      </span>
      <span className="stat__value">{value}</span>
      <span className="stat__label">{label}</span>
    </>
  );

  return to ? (
    <Link to={to} className="stat stat--link">
      {inner}
    </Link>
  ) : (
    <div className="stat">{inner}</div>
  );
}
