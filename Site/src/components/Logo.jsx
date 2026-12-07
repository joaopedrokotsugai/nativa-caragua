
import { Link } from "react-router-dom";

function Logo({ to = "/", className = "", variant = "default" }) {
  const isFooter = variant === "footer";

  return (
    <Link
      to={to}
      aria-label="Nativa Caraguá - página inicial"
      className={`inline-flex items-center gap-2 ${className}`}
    >
      <img
        src="/images/logo-simbolo.png"
        alt=""
        className="h-11 w-11 object-contain"
      />

      <img
        src="/images/logo-nome.png"
        alt="Nativa Caraguá"
        className={`h-8 w-auto max-w-[170px] object-contain ${
          isFooter ? "brightness-0 invert" : ""
        }`}
      />
    </Link>
  );
}

export default Logo;
