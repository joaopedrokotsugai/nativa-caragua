
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Container from "./Container";
import Logo from "./Logo";
import { ArrowRightIcon, CloseIcon, MenuIcon, UserIcon } from "./Icons";
import { useAuth } from "../context/useAuth";

const links = [
  { label: "Início", to: "/" },
  { label: "Projetos", to: "/projetos" },
  { label: "Campanhas", to: "/campanhas" },
  { label: "Denúncias", to: "/denuncia" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const { usuario: user } = useAuth();

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#eeeee5] bg-[#fafaf5] text-[#174b37]">

      <Container className="flex h-[72px] w-full max-w-[1360px] items-center justify-between sm:h-[80px]">

        {/* Logo à esquerda */}
        <Logo className="shrink-0" />

        {/* Navegação desktop */}
        <div className="hidden items-center gap-8 md:flex">

          <nav
            aria-label="Navegação principal"
            className="flex items-center gap-7"
          >
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `group relative inline-flex min-h-11 items-center text-[13px] transition-colors duration-200 ${
                    isActive
                      ? "font-semibold text-[#174b37]"
                      : "font-normal text-[#626b63] hover:text-[#174b37]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}

                    <span
                      className={`absolute bottom-0 left-1/2 h-[2px] w-full -translate-x-1/2 rounded-full bg-[#174b37] transition-transform duration-300 ease-out ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Conta e contribuição */}
          <div className="flex items-center gap-5">

            <Link
              to={user ? "/perfil" : "/login"}
              className="inline-flex items-center gap-2 text-[13px] text-[#626b63] transition-colors hover:text-[#174b37]"
            >
              <UserIcon className="size-4" />
              {user ? user.nome.split(" ")[0] : "Entrar"}
            </Link>

            <Link
              to="/doacao"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#e99256] px-6 text-[13px] font-semibold text-[#203c30] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#efa16b]"
            >
              Quero contribuir
              <ArrowRightIcon className="size-3" />
            </Link>

          </div>
        </div>

        {/* Menu mobile */}
        <button
          type="button"
          className="flex size-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-[#eaf0e5] md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <CloseIcon className="size-6" />
          ) : (
            <MenuIcon className="size-6" />
          )}
        </button>

      </Container>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Navegação móvel"
          className="w-full border-t border-[#eeeee5] bg-[#fafaf5] pb-5 md:hidden"
        >
          <Container className="w-full space-y-1 py-4">

            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={close}
                className={({ isActive }) =>
                  `flex min-h-12 items-center rounded-lg px-3 text-sm transition-colors ${
                    isActive
                      ? "bg-[#eaf0e5] font-semibold text-[#174b37]"
                      : "text-[#626b63] hover:bg-[#eaf0e5]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link
              to={user ? "/perfil" : "/login"}
              onClick={close}
              className="flex min-h-12 items-center gap-2 rounded-lg px-3 text-sm text-[#626b63] hover:bg-[#eaf0e5]"
            >
              <UserIcon className="size-4" />
              {user ? "Meu perfil" : "Entrar"}
            </Link>

            <Link
              to="/doacao"
              onClick={close}
              className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#e99256] px-6 text-sm font-semibold text-[#203c30]"
            >
              Quero contribuir
              <ArrowRightIcon className="size-4" />
            </Link>

          </Container>
        </nav>
      )}

    </header>
  );
}

export default Header;
