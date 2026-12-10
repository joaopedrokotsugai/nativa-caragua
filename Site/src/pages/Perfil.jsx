
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import { ErroForm } from "../components/Feedback";
import {
  LeafIcon,
  MailIcon,
  UserIcon,
} from "../components/Icons";
import { useAuth } from "../context/useAuth";
import { formatData } from "../lib/text";
import { usePageTitle } from "../lib/usePageTitle";

function HistoricoItem({ titulo, detalhes, data }) {
  return (
    <li className="flex items-center gap-4 border-b border-neutral-200 py-4 last:border-b-0">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-forest/10 text-brand-forest">
        <LeafIcon className="size-5" />
      </span>

      <div className="min-w-0 flex-1">
        <h3 className="break-words font-semibold text-brand-ink">
          {titulo}
        </h3>

        {detalhes && (
          <p className="mt-1 break-words text-xs text-neutral-500">
            {detalhes}
          </p>
        )}
      </div>

      {data && (
        <span className="shrink-0 text-xs text-neutral-500">
          {formatData(data)}
        </span>
      )}
    </li>
  );
}

function FotoPerfil({ usuario, tamanho = "size-24" }) {
  return (
    <div
      className={`flex ${tamanho} shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-neutral-200 shadow-sm`}
    >
      {usuario.avatar_url ? (
        <img
          src={usuario.avatar_url}
          alt={`Foto de perfil de ${usuario.nome}`}
          className="size-full object-cover"
        />
      ) : (
        <UserIcon className="size-14 text-brand-forest" />
      )}
    </div>
  );
}

function Perfil() {
  usePageTitle("Meu perfil");

  const {
    usuario,
    carregandoPerfil,
    erroPerfil,
    sair,
    excluirConta,
    atualizarNome,
    atualizarFoto,
    atualizarUsername,
    validarUsername,
    verificarUsernameDisponivel,
  } = useAuth();

  const navigate = useNavigate();
  const inputFotoRef = useRef(null);

  const [abaHistorico, setAbaHistorico] = useState("campanhas");

  const [erro, setErro] = useState("");
  const [mensagemSucesso, setMensagemSucesso] = useState("");

  const [saindo, setSaindo] = useState(false);
  const [enviandoFoto, setEnviandoFoto] = useState(false);

  // Edição do nome
  const [editandoNome, setEditandoNome] = useState(false);
  const [nomeEditado, setNomeEditado] = useState("");
  const [salvandoNome, setSalvandoNome] = useState(false);

  // Edição do username
  const [editandoUsername, setEditandoUsername] = useState(false);
  const [usernameEditado, setUsernameEditado] = useState("");
  const [salvandoUsername, setSalvandoUsername] = useState(false);
  const [verificandoUsername, setVerificandoUsername] = useState(false);
  const [usernameDisponivel, setUsernameDisponivel] = useState(null);
  const [erroUsername, setErroUsername] = useState("");

  // Classes reutilizadas
  const botaoSecundario =
    "rounded-xl border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-60";

  const botaoPrincipal =
    "rounded-xl bg-brand-forest px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-forest/90 disabled:cursor-not-allowed disabled:opacity-60";

  // Inicia a edição do nome
  function iniciarEdicaoNome() {
    setNomeEditado(usuario.nome);
    setEditandoNome(true);
    setErro("");
    setMensagemSucesso("");
  }

  function cancelarEdicaoNome() {
    setEditandoNome(false);
    setNomeEditado(usuario.nome);
  }

  // Salva o nome
  async function salvarNome(e) {
    e.preventDefault();

    const nome = nomeEditado.trim();

    if (!nome) {
      setErro("O nome não pode ficar vazio.");
      return;
    }

    if (nome.length > 100) {
      setErro("O nome deve ter no máximo 100 caracteres.");
      return;
    }

    try {
      setSalvandoNome(true);
      setErro("");
      setMensagemSucesso("");

      await atualizarNome(nome);

      setEditandoNome(false);
      setMensagemSucesso("Nome atualizado com sucesso!");
    } catch (e) {
      setErro(e.message || "Não foi possível atualizar seu nome.");
    } finally {
      setSalvandoNome(false);
    }
  }

  // Inicia a edição do username
  function iniciarEdicaoUsername() {
    setUsernameEditado(usuario.username ?? "");
    setEditandoUsername(true);
    setErroUsername("");
    setUsernameDisponivel(null);
    setErro("");
    setMensagemSucesso("");
  }

  function cancelarEdicaoUsername() {
    setEditandoUsername(false);
    setUsernameEditado(usuario.username ?? "");
    setErroUsername("");
    setUsernameDisponivel(null);
    setVerificandoUsername(false);
  }

  // Verifica a disponibilidade do username
  useEffect(() => {
    if (!editandoUsername) return;

    const username = usernameEditado.trim().toLowerCase();

    if (username === (usuario.username ?? "")) {
      setUsernameDisponivel(null);
      setErroUsername("");
      setVerificandoUsername(false);
      return;
    }

    try {
      validarUsername(username);
    } catch (e) {
      setUsernameDisponivel(null);
      setErroUsername(e.message);
      setVerificandoUsername(false);
      return;
    }

    let cancelado = false;

    setVerificandoUsername(true);
    setUsernameDisponivel(null);
    setErroUsername("");

    const intervalo = setTimeout(async () => {
      try {
        const disponivel =
          await verificarUsernameDisponivel(username);

        if (!cancelado) {
          setUsernameDisponivel(disponivel);

          if (!disponivel) {
            setErroUsername(
              "Esse nome de usuário já está sendo utilizado."
            );
          }
        }
      } catch (e) {
        if (!cancelado) {
          setErroUsername(
            e.message ||
            "Não foi possível verificar esse nome de usuário."
          );
        }
      } finally {
        if (!cancelado) {
          setVerificandoUsername(false);
        }
      }
    }, 500);

    return () => {
      cancelado = true;
      clearTimeout(intervalo);
    };
  }, [
    usernameEditado,
    editandoUsername,
    usuario.username,
    validarUsername,
    verificarUsernameDisponivel,
  ]);

  // Salva o username
  async function salvarUsername(e) {
    e.preventDefault();

    let username;

    try {
      username = validarUsername(usernameEditado);
    } catch (e) {
      setErroUsername(e.message);
      return;
    }

    if (username === (usuario.username ?? "")) {
      cancelarEdicaoUsername();
      return;
    }

    if (usernameDisponivel !== true) {
      setErroUsername(
        "Aguarde a verificação e escolha um nome de usuário disponível."
      );
      return;
    }

    try {
      setSalvandoUsername(true);
      setErro("");
      setErroUsername("");
      setMensagemSucesso("");

      await atualizarUsername(username);

      setEditandoUsername(false);
      setUsernameDisponivel(null);

      setMensagemSucesso(
        "Nome de usuário atualizado com sucesso!"
      );
    } catch (e) {
      setErroUsername(
        e.message ||
        "Não foi possível atualizar seu nome de usuário."
      );
    } finally {
      setSalvandoUsername(false);
    }
  }

  // Seleciona e envia a foto
  async function selecionarFoto(e) {
    const arquivo = e.target.files?.[0];

    if (!arquivo) return;

    try {
      setEnviandoFoto(true);
      setErro("");
      setMensagemSucesso("");

      await atualizarFoto(arquivo);

      setMensagemSucesso(
        "Foto de perfil atualizada com sucesso!"
      );
    } catch (e) {
      setErro(e.message || "Não foi possível atualizar sua foto.");
    } finally {
      setEnviandoFoto(false);
      e.target.value = "";
    }
  }

  // Abre o seletor de foto
  function abrirSeletorFoto() {
    inputFotoRef.current?.click();
  }

  // Sai da conta
  async function aoSair() {
    try {
      setSaindo(true);
      await sair();
      navigate("/");
    } catch (e) {
      setSaindo(false);
      setErro(e.message || "Não foi possível sair da conta.");
    }
  }

  // Exclui a conta
  // Exclui a conta
  async function aoExcluir() {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir sua conta?\n\n" +
      "Seu perfil, suas denúncias, participações e registros " +
      "de doações associados serão excluídos permanentemente.\n\n" +
      "Essa ação não poderá ser desfeita."
    );

    if (!confirmar) return;

    try {
      setSaindo(true);
      setErro("");
      setMensagemSucesso("");

      await excluirConta();

      navigate("/", { replace: true });
    } catch (e) {
      setSaindo(false);

      setErro(
        e.message || "Não foi possível excluir sua conta."
      );
    }
  }

  if (carregandoPerfil) {
    return (
      <div className="px-4 py-16 text-center text-neutral-600">
        Carregando dados do perfil...
      </div>
    );
  }

  if (!usuario && !saindo) {
    return (
      <div className="px-4 py-12">
        <ErroForm>
          {erroPerfil || "Não foi possível carregar seu perfil."}
        </ErroForm>
      </div>
    );
  }

  if (!usuario) return null;

  return (
    <div className="min-h-screen bg-[#f4f5ed] px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-5xl">

        {/* Cabeçalho da página */}
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Minha conta
            </p>

            <h1 className="mt-1 font-serif-heading text-4xl font-bold text-brand-forest">
              Meu perfil
            </h1>
          </div>
        </div>

        {/* Mensagens */}
        {erro && (
          <div className="mb-5">
            <ErroForm>{erro}</ErroForm>
          </div>
        )}

        {mensagemSucesso && (
          <p
            role="status"
            className="mb-5 rounded-xl bg-green-100 px-4 py-3 text-sm font-medium text-green-800"
          >
            {mensagemSucesso}
          </p>
        )}

        {/* Cartão de perfil */}
        <section className="overflow-hidden rounded-3xl border border-neutral-200/80 bg-[#fffef9] shadow-sm">

          {/* Capa */}
          <div className="relative h-32 overflow-hidden border-b border-neutral-200 bg-white sm:h-40">
            <div className="absolute inset-0 bg-gradient-to-b from-white to-neutral-50" />
          </div>

          {/* Informações principais */}
          <div className="px-6 pb-6 sm:px-8">

            <div className="relative -mt-14 flex flex-wrap items-end justify-between gap-4">
              <div className="relative">
                <FotoPerfil usuario={usuario} tamanho="size-28" />

                <button
                  type="button"
                  onClick={abrirSeletorFoto}
                  disabled={enviandoFoto}
                  className="absolute bottom-1 right-1 flex size-8 items-center justify-center rounded-full border-2 border-white bg-brand-forest text-xs text-white shadow-sm transition hover:bg-brand-forest/80 disabled:opacity-60"
                  aria-label="Alterar foto de perfil"
                  title="Alterar foto"
                >
                  {enviandoFoto ? "..." : "✎"}
                </button>
              </div>

              <span className="mb-2 rounded-full bg-brand-forest/10 px-3 py-1 text-xs font-semibold text-brand-forest">
                Membro da comunidade
              </span>
            </div>

            <div className="mt-5">
              <h2 className="break-words font-serif-heading text-3xl font-bold text-brand-ink">
                {usuario.nome}
              </h2>

              {usuario.username ? (
                <p className="mt-1 text-sm text-neutral-500">
                  @{usuario.username}
                </p>
              ) : (
                <p className="mt-1 text-sm text-neutral-500">
                  Nome de usuário não definido
                </p>
              )}

              <p className="mt-2 text-xs text-neutral-500">
                Membro desde {formatData(usuario.criadoEm)}
              </p>
            </div>

            <div className="my-6 border-t border-neutral-200" />

            {/* Informações da conta */}
            <div className="grid gap-6 sm:grid-cols-2">

              <div>
                <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Informações da conta
                </h3>

                {/* Nome */}
                <div>
                  <p className="text-xs font-semibold text-neutral-500">
                    Nome de exibição
                  </p>

                  {editandoNome ? (
                    <form onSubmit={salvarNome} className="mt-2">
                      <input
                        type="text"
                        value={nomeEditado}
                        onChange={(e) =>
                          setNomeEditado(e.target.value)
                        }
                        maxLength={100}
                        autoFocus
                        placeholder="Digite seu nome"
                        className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-forest focus:ring-2 focus:ring-brand-forest/10"
                      />

                      <div className="mt-2 flex flex-wrap gap-2">
                        <button
                          type="submit"
                          disabled={salvandoNome}
                          className={botaoPrincipal}
                        >
                          {salvandoNome ? "Salvando..." : "Salvar"}
                        </button>

                        <button
                          type="button"
                          onClick={cancelarEdicaoNome}
                          disabled={salvandoNome}
                          className={botaoSecundario}
                        >
                          Cancelar
                        </button>
                      </div>
                    </form>
                  ) : (
                    <p className="mt-1 break-words font-serif-heading text-lg text-brand-ink">
                      {usuario.nome}
                    </p>
                  )}
                </div>

                {/* Username */}
                <div className="mt-5">
                  <p className="text-xs font-semibold text-neutral-500">
                    Nome de usuário
                  </p>

                  {editandoUsername ? (
                    <form
                      onSubmit={salvarUsername}
                      className="mt-2"
                    >
                      <div className="flex min-w-0 items-center rounded-xl border border-neutral-300 bg-white transition focus-within:border-brand-forest focus-within:ring-2 focus-within:ring-brand-forest/10">
                        <span className="shrink-0 pl-3 text-sm text-neutral-500">
                          @
                        </span>

                        <input
                          type="text"
                          value={usernameEditado}
                          onChange={(e) => setUsernameEditado(e.target.value)}
                          maxLength={30}
                          autoFocus
                          autoComplete="off"
                          spellCheck={false}
                          placeholder="seunome"
                          className="!m-0 !w-full !min-w-0 !flex-1 !border-0 !rounded-none !bg-transparent !px-2 !py-2 !text-sm !shadow-none !outline-none focus:!border-0 focus:!ring-0"
                        />
                      </div>

                      <p className="mt-1 text-xs text-neutral-500">
                        Letras, números, pontos e sublinhados.
                        Entre 3 e 30 caracteres.
                      </p>

                      {verificandoUsername && (
                        <p className="mt-2 text-xs text-neutral-500">
                          Verificando disponibilidade...
                        </p>
                      )}

                      {erroUsername && (
                        <p
                          role="alert"
                          className="mt-2 text-xs font-medium text-red-600"
                        >
                          {erroUsername}
                        </p>
                      )}

                      {usernameDisponivel === true && (
                        <p
                          role="status"
                          className="mt-2 text-xs font-medium text-green-700"
                        >
                          Nome de usuário disponível!
                        </p>
                      )}

                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="submit"
                          disabled={
                            salvandoUsername ||
                            verificandoUsername ||
                            (
                              usernameEditado.trim().toLowerCase() !==
                              (usuario.username ?? "").toLowerCase() &&
                              usernameDisponivel !== true
                            )
                          }
                          className={botaoPrincipal}
                        >
                          {salvandoUsername ? "Salvando..." : "Salvar"}
                        </button>

                        <button
                          type="button"
                          onClick={cancelarEdicaoUsername}
                          disabled={salvandoUsername}
                          className={botaoSecundario}
                        >
                          Cancelar
                        </button>
                      </div>
                    </form>
                  ) : (
                    <p className="mt-1 break-all font-serif-heading text-lg text-brand-ink">
                      {usuario.username
                        ? `@${usuario.username}`
                        : "Não definido"}
                    </p>
                  )}
                </div>
              </div>

              {/* Contato e cadastro */}
              <div className="border-t border-neutral-200 pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Dados pessoais
                </h3>

                <div className="flex items-start gap-3">
                  <MailIcon className="mt-0.5 size-4 shrink-0 text-brand-forest" />

                  <div className="min-w-0">
                    <p className="text-xs text-neutral-500">
                      E-mail
                    </p>

                    <p className="mt-1 break-all text-sm text-brand-ink">
                      {usuario.email}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-3">
                  <UserIcon className="mt-0.5 size-4 shrink-0 text-brand-forest" />

                  <div>
                    <p className="text-xs text-neutral-500">
                      Cadastro
                    </p>

                    <p className="mt-1 text-sm text-brand-ink">
                      {formatData(usuario.criadoEm)}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-neutral-200 pt-4">
                  <p className="text-xs text-neutral-500">
                    Foto de perfil
                  </p>

                  <button
                    type="button"
                    onClick={abrirSeletorFoto}
                    disabled={enviandoFoto}
                    className="mt-2 text-sm font-semibold text-brand-forest hover:underline disabled:opacity-60"
                  >
                    {enviandoFoto
                      ? "Enviando foto..."
                      : "Alterar foto"}
                  </button>

                  <p className="mt-1 text-xs text-neutral-400">
                    JPG, PNG ou WebP. Máximo de 5 MB.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Área inferior */}
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.8fr_0.9fr]">

          {/* Atividades recentes */}
          <section className="rounded-3xl border border-neutral-200/80 bg-[#fffef9] p-6 shadow-sm sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                  Sua jornada
                </p>

                <h2 className="mt-1 font-serif-heading text-2xl font-bold text-brand-forest">
                  Atividades recentes
                </h2>
              </div>

              <span className="text-xs text-neutral-400">
                Histórico da conta
              </span>
            </div>

            {/* Abas */}
            <div className="mt-5 flex flex-wrap gap-2 border-b border-neutral-200">
              {[
                { id: "campanhas", label: "Campanhas" },
                { id: "denuncias", label: "Denúncias" },
                { id: "doacoes", label: "Doações" },
              ].map((aba) => (
                <button
                  key={aba.id}
                  type="button"
                  onClick={() => setAbaHistorico(aba.id)}
                  className={`border-b-2 px-3 py-3 text-sm font-semibold transition-colors ${abaHistorico === aba.id
                    ? "border-brand-forest text-brand-forest"
                    : "border-transparent text-neutral-500 hover:text-brand-forest"
                    }`}
                  aria-pressed={abaHistorico === aba.id}
                >
                  {aba.label}
                </button>
              ))}
            </div>

            {/* Histórico de campanhas */}
            <div className="mt-2">
              {abaHistorico === "campanhas" && (
                <div>
                  {usuario.participacoes?.length > 0 ? (
                    <ul>
                      {usuario.participacoes.map((participacao) => (
                        <HistoricoItem
                          key={participacao.id_campanha}
                          titulo={
                            participacao.campanha?.titulo ??
                            "Campanha não encontrada"
                          }
                          detalhes={[
                            participacao.campanha?.local,
                            participacao.campanha?.data
                              ? `Data da campanha: ${formatData(
                                participacao.campanha.data
                              )}`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(" • ")}
                          data={participacao.data_inscricao}
                        />
                      ))}
                    </ul>
                  ) : (
                    <p className="py-8 text-center text-sm text-neutral-500">
                      Você ainda não participa de nenhuma campanha.
                    </p>
                  )}
                </div>
              )}

              {/* Histórico de denúncias */}
              {abaHistorico === "denuncias" && (
                <div>
                  {usuario.denuncias?.length > 0 ? (
                    <ul>
                      {usuario.denuncias.map((denuncia) => (
                        <HistoricoItem
                          key={denuncia.id}
                          titulo={denuncia.titulo}
                          detalhes={`${denuncia.local} • ${denuncia.descricao}`}
                          data={denuncia.data}
                        />
                      ))}
                    </ul>
                  ) : (
                    <p className="py-8 text-center text-sm text-neutral-500">
                      Você ainda não registrou nenhuma denúncia.
                    </p>
                  )}
                </div>
              )}

              {/* Histórico de doações */}
              {abaHistorico === "doacoes" && (
                <div>
                  {usuario.doacoes?.length > 0 ? (
                    <ul>
                      {usuario.doacoes.map((doacao) => (
                        <HistoricoItem
                          key={doacao.id}
                          titulo={
                            doacao.projeto?.titulo ??
                            "Projeto não encontrado"
                          }
                          detalhes={`Valor: ${Number(
                            doacao.valor
                          ).toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                          })}`}
                          data={doacao.data}
                        />
                      ))}
                    </ul>
                  ) : (
                    <p className="py-8 text-center text-sm text-neutral-500">
                      Você ainda não realizou nenhuma doação.
                    </p>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Configurações da conta */}
          <section className="rounded-3xl border border-neutral-200/80 bg-[#fffef9] p-6 shadow-sm sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Preferências
            </p>

            <h2 className="mt-1 font-serif-heading text-2xl font-bold text-brand-forest">
              Conta
            </h2>

            <div className="mt-5 divide-y divide-neutral-200">

              <button
                type="button"
                onClick={iniciarEdicaoNome}
                className="flex w-full items-center justify-between gap-3 py-4 text-left text-sm text-neutral-700 transition hover:text-brand-forest"
              >
                <span className="flex items-center gap-3">
                  <UserIcon className="size-4 text-brand-forest" />
                  Editar nome
                </span>

                <span aria-hidden="true">›</span>
              </button>

              <button
                type="button"
                onClick={iniciarEdicaoUsername}
                className="flex w-full items-center justify-between gap-3 py-4 text-left text-sm text-neutral-700 transition hover:text-brand-forest"
              >
                <span className="flex items-center gap-3">
                  <span className="font-semibold text-brand-forest">
                    @
                  </span>
                  Alterar nome de usuário
                </span>

                <span aria-hidden="true">›</span>
              </button>

              <button
                type="button"
                onClick={aoSair}
                disabled={saindo}
                className="flex w-full items-center justify-between gap-3 py-4 text-left text-sm font-medium text-red-700 transition hover:text-red-800 disabled:opacity-60"
              >
                <span className="flex items-center gap-3">
                  <span aria-hidden="true">↪</span>
                  {saindo ? "Saindo..." : "Sair da conta"}
                </span>

                <span aria-hidden="true">›</span>
              </button>

              <button
                type="button"
                onClick={aoExcluir}
                disabled={saindo}
                className="flex w-full items-center justify-between gap-3 py-4 text-left text-sm text-neutral-500 transition hover:text-red-700 disabled:opacity-60"
              >
                <span>Excluir conta</span>
                <span aria-hidden="true">›</span>
              </button>
            </div>

            <div className="mt-6 border-t border-neutral-200 pt-5">
              <Link
                to="/"
                className="text-sm font-semibold text-brand-forest hover:underline"
              >
                Voltar ao início
              </Link>
            </div>
          </section>
        </div>

        {/* Campo de seleção de foto */}
        <input
          ref={inputFotoRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={selecionarFoto}
          className="hidden"
          aria-label="Selecionar foto de perfil"
        />
      </div>
    </div>
  );
}

export default Perfil;
