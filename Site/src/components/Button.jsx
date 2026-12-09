
import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
  primary: "rounded-lg bg-brand-forest text-white hover:bg-brand-dark",
  deep: "rounded-lg bg-brand-deep text-white hover:bg-brand-dark",
  gray: "rounded-lg bg-neutral-600 text-white hover:bg-neutral-700",
  outline: "rounded-lg border border-brand-forest text-brand-forest hover:bg-brand-forest hover:text-white",
  leaf: "rounded-lg bg-brand-leaf text-brand-ink hover:bg-green-500",
  green: "rounded-lg bg-brand-green text-white hover:bg-green-700",
  danger: "rounded-lg border border-red-700 text-red-700 hover:bg-red-700 hover:text-white",

  // Nova variante bege para os cards de projetos
  sand: "rounded-full bg-[#F2EBD9] text-[#315B46] hover:bg-[#E9E0C8]",
};

// "to" = link interno; "href" = link externo; sem nenhum dos dois vira button.
function Button({
  to,
  href,
  variant = "primary",
  className = "",
  children,
  type = "button",
  ...props
}) {
  const classes = `${base} ${variants[variant] ?? variants.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
