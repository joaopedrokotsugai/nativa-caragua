
import { useState } from "react";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import { ErroForm } from "../components/Feedback";

import {
  ArrowLeftIcon,
  GoogleIcon,
  LockIcon,
  MailIcon,
  UserIcon,
} from "../components/Icons";

import { useAuth } from "../context/useAuth";
import { usePageTitle } from "../lib/usePageTitle";
import { loginGoogle } from "../services/authService";

function IconInput({ icon: Icon, id, label, ...props }) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute left-3 top-1/2 size-6 -translate-y-1/2 text-[#203F32]" />

      <input
        id={id}
        name={id}
        aria-label={label}
        placeholder={label}
        className="w-full rounded-xl border border-transparent bg-[#EAEAE7] py-3 pl-12 pr-4 text-sm text-brand-ink placeholder:text-neutral-600 transition focus:border-[#43815E] focus:outline-none focus:ring-2 focus:ring-[#43815E]/20"
        {...props}
      />
    </div>
  );
}

function Login() {
  const [modo, setModo] = useState("cadastro");
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");
  const [enviando, setEnviando] = useState(false);

  const { usuario, entrar, cadastrar } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const destinoSolicitado =
    searchParams.get("returnTo") ||
    location.state?.from?.pathname ||
    location.state?.from ||
    "/perfil";

  // Impede redirecionamentos para sites externos.
  const destino =
    typeof destinoSolicitado === "string" &&
    destinoSolicitado.startsWith("/") &&
    !destinoSolicitado.startsWith("//")
      ? destinoSolicitado
      : "/perfil";

  const cadastro = modo === "cadastro";

  usePageTitle(cadastro ? "Criar conta" : "Entrar");

  if (usuario && !enviando) {
    return <Navigate to={destino} replace />;
  }

  function trocarModo() {
    setModo(cadastro ? "login" : "cadastro");
    setErro("");
    setAviso("");
  }

  async function enviar(evento) {
    evento.preventDefault();

    const dados = Object.fromEntries(
      new FormData(evento.currentTarget)
    );

    setEnviando(true);
    setErro("");
    setAviso("");

    try {
      if (cadastro) {
        const resultado = await cadastrar(dados);

        if (resultado?.precisaConfirmarEmail) {
          setModo("login");

          setAviso(
            "Conta criada! Verifique sua caixa de entrada e confirme seu e-mail antes de entrar."
          );

          setEnviando(false);
          return;
        }
      } else {
        await entrar(dados);
      }

      navigate(destino, { replace: true });
    } catch (e) {
      setErro(e.message);
      setEnviando(false);
    }
  }

  async function entrarComGoogle() {
    setEnviando(true);
    setErro("");
    setAviso("");

    try {
      await loginGoogle(destino);
    } catch (e) {
      setErro(e.message);
      setEnviando(false);
    }
  }

  return (
    <div className="relative flex min-h-screen w-full items-center overflow-hidden px-4 py-8 sm:px-6 lg:px-8">

      {/* Conteúdo principal */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">

        {/* Voltar ao início */}
        <Link
          to="/"
          className="mb-5 flex w-fit items-center gap-2 text-sm font-semibold text-[#203F32] transition hover:text-[#43815E]"
        >
          <ArrowLeftIcon className="size-4" />
          Voltar ao início
        </Link>

        {/* Cartão de autenticação */}
        <div className="flex w-full flex-col overflow-hidden rounded-3xl bg-white shadow-xl lg:min-h-[680px] lg:flex-row xl:w-[calc(100%-300px)] 2xl:min-h-[720px]">

          {/* Painel verde */}
          <div className="flex flex-col items-center justify-center bg-[#375333] px-8 py-12 text-center text-white lg:w-[38%] lg:shrink-0 lg:px-6">

            <h2 className="font-serif-heading text-3xl leading-snug sm:text-4xl">
              {cadastro ? "Novo por aqui?" : "Bem-vindo de volta!"}
            </h2>

            <button
              type="button"
              onClick={trocarModo}
              className="mt-6 w-44 rounded-xl border-2 border-white bg-transparent py-3 text-wrap font-bold transition-colors hover:bg-white/10"
            >
              {cadastro ? "Login" : "Criar conta"}
            </button>

            <p className="mt-5 max-w-60 text-wrap leading-relaxed text-white/85">
              {cadastro
                ? "É um prazer ter você novamente conosco. Seja muito bem-vindo ao nosso site!"
                : "Crie sua conta para doar, participar de campanhas e fazer denúncias."}
            </p>

          </div>

          {/* Formulário */}
          <div className="flex flex-1 flex-col justify-center bg-[#FFFEFC] px-6 py-12 sm:px-12 xl:pr-32 2xl:pr-40">

            <h1 className="text-center font-serif-heading text-3xl text-[#203F32] sm:text-4xl">
              {cadastro ? "Crie a sua conta" : "Entre na sua conta"}
            </h1>

            <p className="mt-2 text-center text-sm text-neutral-600">
              {cadastro
                ? "Não tem uma conta?"
                : "Use seu e-mail e senha"}
            </p>

            {/* Login com Google */}
            <div className="mx-auto mt-7 w-full max-w-md">

              {/* Separador */}
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-neutral-200" />

                <span className="text-xs font-medium tracking-widest text-neutral-400">
                  OU
                </span>

                <div className="h-px flex-1 bg-neutral-200" />
              </div>

              {/* Botão Google */}
              <button
                type="button"
                onClick={entrarComGoogle}
                disabled={enviando}
                className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl border border-[#E5E5E5] bg-white px-5 py-3 text-sm font-medium text-[#3C4043] shadow-sm transition hover:bg-[#F8F9FA] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
              >
                <GoogleIcon className="size-5 shrink-0" />

                <span>
                  {enviando
                    ? "Aguarde..."
                    : "Continuar com Google"}
                </span>
              </button>

            </div>

            {aviso && (
              <p
                role="status"
                className="mt-3 text-center text-xs text-neutral-700"
              >
                {aviso}
              </p>
            )}

            {/* Formulário de autenticação */}
            <form
              key={modo}
              onSubmit={enviar}
              className="mx-auto mt-7 w-full max-w-md space-y-4"
            >
              {cadastro && (
                <IconInput
                  icon={UserIcon}
                  id="nome"
                  label="Nome"
                  required
                  maxLength={100}
                  autoComplete="name"
                />
              )}

              <IconInput
                icon={MailIcon}
                id="email"
                type="email"
                label="Email"
                required
                maxLength={150}
                autoComplete="email"
              />

              <IconInput
                icon={LockIcon}
                id="senha"
                type="password"
                label="Senha"
                required
                minLength={6}
                autoComplete={
                  cadastro ? "new-password" : "current-password"
                }
              />

              <ErroForm>{erro}</ErroForm>

              <button
                type="submit"
                disabled={enviando}
                className="w-full rounded-xl bg-[#315B46] py-3 text-sm font-bold text-white transition-colors hover:bg-[#203F32] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {enviando
                  ? "Aguarde…"
                  : cadastro
                    ? "Criar conta"
                    : "Entrar"}
              </button>
            </form>

          </div>
        </div>
      </div>

      {/* Paisagem no canto inferior direito */}
      <img
        src="/ilha_rochosa.png"
        alt="Paisagem com vegetação e samambaias sobre rochas"
        className="pointer-events-none absolute bottom-[-20px] right-[-20px] z-20 hidden h-[90vh] max-h-[950px] w-[min(37vw,850px)] select-none object-contain object-right-bottom xl:block"
      />

    </div>
  );
}

export default Login;
