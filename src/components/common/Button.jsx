import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";
import "./Button.css";

export default function Button({
  to,
  href,
  type = "button",
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}) {
  const classes = cn("btn", `btn--${variant}`, `btn--${size}`, className);

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
