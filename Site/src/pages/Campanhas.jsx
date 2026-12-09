
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Container from "../components/Container";
import Button from "../components/Button";
import SearchInput from "../components/SearchInput";
import CampaignCard from "../components/CampaignCard";
import {
  Carregando,
  ErroMensagem,
  ErroForm,
} from "../components/Feedback";
import { CheckIcon } from "../components/Icons";
import { categorias } from "../data/campanhas";
import {
  listarCampanhas,
  participarCampanha,
  cancelarParticipacao,
} from "../services/campaignService";
import { useApi } from "../lib/useApi";
import { useAuth } from "../context/useAuth";
import { normalize } from "../lib/text";
import { usePageTitle } from "../lib/usePageTitle";

function Campanhas() {
  usePageTitle("Campanhas");

  const navigate = useNavigate();
  const { authUser, usuario, atualizar } = useAuth();
  const [params] = useSearchParams();

  const {
    data: campanhas,
    erro,
    carregando,
    recarregar,
  } = useApi(listarCampanhas);

  const inicial = categorias.some(
    (c) => c.id === params.get("categoria")
  )
    ? params.get("categoria")
    : "todas";

  const [categoria, setCategoria] = useState(inicial);
  const [busca, setBusca] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [erroAcao, setErroAcao] = useState("");
  const [confirmacao, setConfirmacao] = useState(null);

  const temCategorias = (campanhas ?? []).some(
    (c) => c.categoria
  );

  const termo = normalize(busca.trim());

  const filtradas = (campanhas ?? []).filter(
    (c) =>
      (categoria === "todas" || c.categoria === categoria) &&
      normalize(`${c.titulo} ${c.local}`).includes(termo)
  );

  // Indicadores calculados com os dados reais.
  const totalCampanhas = campanhas?.length ?? 0;

  const totalVagas = (campanhas ?? []).reduce(
    (total, campanha) =>
      total + Math.max(0, Number(campanha.vagas) || 0),
    0
  );

  const formatarNumero = (valor) =>
    new Intl.NumberFormat("pt-BR").format(valor);

  function estaInscrito(id) {
    return (
      usuario?.participacoes?.some(
        (participacao) =>
          String(participacao.id_campanha) === String(id)
      ) ?? false
    );
  }

  // Abre o modal correspondente à ação escolhida.
  function solicitarParticipacao(id) {
    if (!authUser) {
      navigate("/login", {
        state: { from: "/campanhas" },
      });
      return;
    }

    const campanha = (campanhas ?? []).find(
      (c) => String(c.id) === String(id)
    );

    if (!campanha) return;

    setErroAcao("");

    setConfirmacao({
      campanha,
      acao: estaInscrito(id) ? "cancelar" : "participar",
    });
  }

  // Executa a ação somente depois da confirmação.
  async function confirmarAcao() {
    if (!confirmacao || ocupado) return;

    const { campanha, acao } = confirmacao;

    setOcupado(true);
    setErroAcao("");

    try {
      if (acao === "participar") {
        await participarCampanha(campanha.id);
      } else {
        await cancelarParticipacao(campanha.id);
      }

      await atualizar();
      recarregar();

      setConfirmacao(null);
    } catch (e) {
      setErroAcao(
        e.message || "Não foi possível realizar a operação."
      );

      recarregar();
    } finally {
      setOcupado(false);
    }
  }

  function fecharConfirmacao() {
    if (ocupado) return;

    setConfirmacao(null);
    setErroAcao("");
  }

  const cancelando = confirmacao?.acao === "cancelar";

  return (
    <section className="min-h-screen bg-[#F8F8F2] py-12 sm:py-16">
      <Container className="max-w-[1440px]">

        {/* Cabeçalho editorial */}
        <header className="grid gap-6 border-b border-[#DDE0D6] pb-9 md:grid-cols-[1fr_340px] md:items-end">

          <div>
            <h1 className="font-serif-heading text-4xl font-normal leading-[1.05] tracking-tight text-[#203F32] sm:text-5xl lg:text-6xl">
              Onde você quer
              <span className="block italic text-[#71875C]">
                fazer a diferença?
              </span>
            </h1>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#777D73] md:justify-self-end">
            Encontre iniciativas ambientais em Caraguatatuba
            e participe de ações que ajudam a preservar
            nosso território
          </p>

        </header>

        {/* Filtros e pesquisa */}
        <div className="gap-5 border-b border-[#DDE0D6] py-6 sm:flex-row sm:items-center sm:justify-between">

          {temCategorias ? (
            <div
              role="group"
              aria-label="Filtrar por categoria"
              className="flex flex-wrap gap-x-7 gap-y-3"
            >
              {categorias.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={categoria === c.id}
                  onClick={() => setCategoria(c.id)}
                  className={`relative pb-2 text-sm transition-colors ${
                    categoria === c.id
                      ? "font-bold text-[#203F32] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#315B46]"
                      : "text-[#858B82] hover:text-[#203F32]"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#858B82]">
              {campanhas
                ? `${totalCampanhas} campanhas disponíveis`
                : "Iniciativas ambientais"}
            </p>
          )}

          <SearchInput
            value={busca}
            onChange={setBusca}
            placeholder="Pesquisar campanhas"
            className="w-full sm:max-w-xs"
          />

        </div>

        {/* Erro nas ações */}
        {erroAcao && !confirmacao && (
          <div className="mt-5">
            <ErroForm>{erroAcao}</ErroForm>
          </div>
        )}

        {/* Conteúdo principal */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_390px]">

          {/* Lista de campanhas */}
          <div id="lista-campanhas" className="min-w-0 scroll-mt-28">

            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="font-serif-heading text-2xl text-[#203F32]">
                Iniciativas em destaque
              </h2>
            </div>

            {carregando && (
              <Carregando texto="Carregando campanhas…" />
            )}

            {erro && (
              <ErroMensagem
                erro={erro}
                onRetry={recarregar}
              />
            )}

            {campanhas && filtradas.length > 0 && (
              <div className="space-y-4">
                {filtradas.map((campanha) => (
                  <CampaignCard
                    key={campanha.id}
                    campanha={campanha}
                    inscrito={estaInscrito(campanha.id)}
                    ocupado={ocupado}
                    onToggle={solicitarParticipacao}
                  />
                ))}
              </div>
            )}

            {campanhas && filtradas.length === 0 && (
              <div className="border border-[#E3E4DC] bg-white px-6 py-12 text-center">

                <h3 className="font-serif-heading text-2xl text-[#203F32]">
                  Nenhuma campanha encontrada
                </h3>

                <p className="mt-3 text-sm text-[#777D73]">
                  {campanhas.length === 0
                    ? "Ainda não há campanhas cadastradas."
                    : "Não encontramos campanhas com esses filtros."}
                </p>

                {busca && (
                  <Button
                    variant="outline"
                    className="mt-5"
                    onClick={() => setBusca("")}
                  >
                    Limpar pesquisa
                  </Button>
                )}

                {categoria !== "todas" && (
                  <Button
                    variant="outline"
                    className="mt-5"
                    onClick={() => setCategoria("todas")}
                  >
                    Ver todas as campanhas
                  </Button>
                )}

              </div>
            )}

          </div>

          {/* Painel lateral de impacto */}
          <aside className="rounded-sm bg-[#173D30] p-6 text-white sm:p-8 lg:sticky lg:top-24">

            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-[#D8E8B5]" />

              <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-[#D8E8B5]">
                Mobilização ambiental
              </p>
            </div>

            <h2 className="mt-6 font-serif-heading text-3xl leading-tight text-white sm:text-4xl">
              Seu tempo pode mudar um território
            </h2>

            <p className="mt-4 text-xs leading-relaxed text-white/65">
              Cada participação fortalece iniciativas locais
              de preservação e cuidado com a natureza
            </p>

            {/* Indicadores */}
            <div>
            </div>

            {/* Informação complementar */}
            <div className="mt-6 flex items-start gap-3">

              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#D8E8B5]">
                <CheckIcon className="size-4" />
              </span>

              <div>
                <h3 className="text-sm font-semibold text-white">
                  Faça parte das iniciativas
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-white/60">
                  Escolha uma campanha e participe das ações
                  ambientais em nossa cidade
                </p>
              </div>

            </div>

            <a
              href="#lista-campanhas"
              className="mt-7 flex w-full items-center justify-between bg-[#D8E8B5] px-5 py-3.5 text-xs font-bold text-[#203F32] transition-colors hover:bg-[#C7DFA0]"
            >
              Escolher uma campanha
              <span aria-hidden="true">→</span>
            </a>

          </aside>

        </div>
      </Container>

      {/* Modal de confirmação */}
      {confirmacao && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10271D]/65 px-4 py-6 backdrop-blur-sm"
          onClick={fecharConfirmacao}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-confirmacao"
            className="w-full max-w-md rounded-2xl border border-[#E3E4DC] bg-[#FFFEFC] p-7 shadow-2xl sm:p-9"
            onClick={(evento) => evento.stopPropagation()}
          >

            {/* Ícone do modal */}
            <div
              className={`mx-auto flex size-14 items-center justify-center rounded-full ${
                cancelando
                  ? "bg-[#F8E9E6] text-[#A34B42]"
                  : "bg-[#EDF1DF] text-[#315B46]"
              }`}
            >
              {cancelando ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-7"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <CheckIcon className="size-7" />
              )}
            </div>

            {/* Identificação */}
            <p
              className={`mt-5 text-center text-[10px] font-bold uppercase tracking-[1.8px] ${
                cancelando ? "text-[#A34B42]" : "text-[#71875C]"
              }`}
            >
              {cancelando
                ? "Cancelamento de inscrição"
                : "Confirmação de inscrição"}
            </p>

            {/* Pergunta */}
            <h2
              id="titulo-confirmacao"
              className="mt-3 text-center font-serif-heading text-3xl leading-snug text-[#203F32]"
            >
              {cancelando
                ? "Você tem certeza de que deseja cancelar sua participação?"
                : "Você tem certeza de que deseja participar?"}
            </h2>

            {/* Informações da campanha */}
            <div
              className={`mt-5 rounded-xl p-4 text-center ${
                cancelando ? "bg-[#F8E9E6]" : "bg-[#F2EBD9]"
              }`}
            >

              <p className="text-xs text-[#777D73]">
                {cancelando
                  ? "Você está cancelando sua inscrição em:"
                  : "Você está se inscrevendo em:"}
              </p>

              <p className="mt-2 font-semibold text-[#203F32]">
                {confirmacao.campanha.titulo}
              </p>

              <p className="mt-1 text-xs text-[#626B63]">
                {confirmacao.campanha.local}
              </p>

            </div>

            {/* Mensagem */}
            <p className="mt-5 text-center text-sm leading-relaxed text-[#626B63]">
              {cancelando
                ? "Ao confirmar, sua participação nesta campanha será encerrada. Você poderá se inscrever novamente enquanto houver vagas disponíveis."
                : "Ao confirmar, sua participação será registrada nesta campanha."}
            </p>

            {/* Erro */}
            {erroAcao && (
              <div className="mt-4">
                <ErroForm>{erroAcao}</ErroForm>
              </div>
            )}

            {/* Botões */}
            <div className="mt-7 grid grid-cols-2 gap-3">

              <button
                type="button"
                disabled={ocupado}
                onClick={fecharConfirmacao}
                className="rounded-full border border-[#315B46] px-4 py-3 text-sm font-semibold text-[#315B46] transition-colors hover:bg-[#EDF1DF] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {cancelando ? "Manter inscrição" : "Voltar"}
              </button>

              <button
                type="button"
                disabled={ocupado}
                onClick={confirmarAcao}
                className={`rounded-full px-4 py-3 text-sm font-semibold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                  cancelando
                    ? "bg-[#A34B42] hover:bg-[#853A34]"
                    : "bg-[#315B46] hover:bg-[#203F32]"
                }`}
              >
                {ocupado
                  ? "Aguarde…"
                  : cancelando
                    ? "Sim, cancelar"
                    : "Confirmar"}
              </button>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}

export default Campanhas;
