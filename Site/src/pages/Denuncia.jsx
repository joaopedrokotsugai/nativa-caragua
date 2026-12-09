
import { useState } from "react";
import Container from "../components/Container";
import Button from "../components/Button";
import Field from "../components/Field";
import LoginRequired from "../components/LoginRequired";
import { ErroForm } from "../components/Feedback";
import { CheckIcon } from "../components/Icons";
import { useAuth } from "../context/useAuth";
import { usePageTitle } from "../lib/usePageTitle";
import { registrarDenuncia } from "../services/denunciaService";

const TAMANHO_MAX_MB = 5;

function Denuncia() {
  usePageTitle("Fazer uma denúncia");

  const { usuario, carregando, atualizar } = useAuth();

  const [enviando, setEnviando] = useState(false);
  const [enviada, setEnviada] = useState(false);
  const [erro, setErro] = useState("");
  const [imagemSelecionada, setImagemSelecionada] = useState(null);

  if (carregando) return null;

  if (!usuario) {
    return (
      <LoginRequired
        titulo="Entre para fazer uma denúncia"
        texto="Pedimos a conta para a equipe conseguir acompanhar cada denúncia e falar com você se precisar de mais detalhes."
      />
    );
  }

  function selecionarImagem(evento) {
    const arquivo = evento.target.files?.[0] ?? null;
    setImagemSelecionada(arquivo);
    setErro("");
  }

  function soltarImagem(evento) {
    evento.preventDefault();

    const arquivo = evento.dataTransfer.files?.[0];

    if (arquivo) {
      setImagemSelecionada(arquivo);
      setErro("");
    }
  }

  async function enviar(evento) {
    evento.preventDefault();

    const form = new FormData(evento.currentTarget);
    const imagem = imagemSelecionada;

    if (imagem?.size > TAMANHO_MAX_MB * 1024 * 1024) {
      setErro(`A foto precisa ter até ${TAMANHO_MAX_MB} MB.`);
      return;
    }

    setEnviando(true);
    setErro("");

    try {
      await registrarDenuncia({
        tipoOcorrencia: form.get("tipo"),
        dataOcorrencia: form.get("data_ocorrencia") || null,
        local: form.get("local"),
        descricao: form.get("descricao"),
        imagem: imagem?.size ? imagem : null,
      });

      await atualizar();
      setImagemSelecionada(null);
      setEnviada(true);
    } catch (e) {
      setErro(e.message || "Não foi possível enviar a denúncia.");
    } finally {
      setEnviando(false);
    }
  }

  // Tela de confirmação
  if (enviada) {
    return (
      <section className="min-h-[60vh] bg-brand-bg py-16 sm:py-24">
        <Container className="max-w-xl text-center">
          <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand-green text-white">
            <CheckIcon className="size-8" />
          </span>

          <h1 className="mt-5 font-serif-heading text-3xl text-brand-forest">
            Denúncia enviada
          </h1>

          <p className="mt-4 leading-relaxed text-brand-ink">
            Obrigado por ajudar a proteger Caraguatatuba. Recebemos as
            informações e vamos analisar o caso.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              variant="outline"
              onClick={() => setEnviada(false)}
            >
              Fazer outra denúncia
            </Button>

            <Button to="/campanhas">
              Ver campanhas
            </Button>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#F8F8F2] py-10 sm:py-14">
      <Container className="max-w-6xl">

        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.8fr)_minmax(290px,0.95fr)]">

          {/* FORMULÁRIO PRINCIPAL */}
          <div className="rounded-2xl border border-[#E3E4DC] bg-white p-6 shadow-sm sm:p-8">

            <h1 className="text-3xl font-semibold text-[#203F32] sm:text-4xl">
              Conte o que aconteceu
            </h1>

            <p className="mt-5 text-xs text-[#777D73]">
              Campos com * são obrigatórios.
            </p>

            <form
              onSubmit={enviar}
              className="mt-7 space-y-6"
            >

              {/* Tipo e data */}
              <div className="grid gap-5 sm:grid-cols-2">

                <Field
                  as="select"
                  id="tipo"
                  label="Tipo de ocorrência *"
                  required
                  defaultValue=""
                >
                  <option value="" disabled>
                    Selecione uma opção
                  </option>

                  <option value="Desmatamento">
                    Desmatamento
                  </option>

                  <option value="Descarte irregular de resíduos">
                    Descarte irregular de resíduos
                  </option>

                  <option value="Queimadas">
                    Queimadas
                  </option>

                  <option value="Poluição de rios e praias">
                    Poluição de rios e praias
                  </option>

                  <option value="Danos à fauna ou flora">
                    Danos à fauna ou flora
                  </option>

                  <option value="Ocupação irregular">
                    Ocupação irregular
                  </option>

                  <option value="Outro problema ambiental">
                    Outro problema ambiental
                  </option>
                </Field>

                <Field
                  id="data_ocorrencia"
                  label="Data da ocorrência"
                  type="date"
                />

              </div>

              {/* Local */}
              <Field
                id="local"
                label="Local da ocorrência *"
                placeholder="Bairro, endereço ou ponto de referência"
                required
                maxLength={200}
              />

              {/* Descrição */}
              <Field
                as="textarea"
                id="descricao"
                label="Descreva a situação *"
                placeholder="O que aconteceu? Inclua detalhes que ajudem a entender a ocorrência."
                required
              />

              {/* Envio de imagem */}
              <div>

                <label className="mb-2 block text-sm font-semibold text-[#203F32]">
                  Imagem da ocorrência
                </label>

                <p className="mb-3 text-xs text-[#626B63]">
                  Opcional. Anexe apenas o que você registrou com segurança.
                </p>

                <div
                  onDragOver={(evento) => evento.preventDefault()}
                  onDrop={soltarImagem}
                  className="rounded-xl border border-dashed border-[#8FA394] bg-[#F7F9F5] p-5 text-center transition-colors hover:bg-[#F0F4EC] sm:p-7"
                >

                  <input
                    id="imagem"
                    name="imagem"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={selecionarImagem}
                    className="sr-only"
                  />

                  <label
                    htmlFor="imagem"
                    className="flex cursor-pointer flex-col items-center"
                  >

                    {/* Ícone de envio */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mb-3 size-8 text-[#43815E]"
                      aria-hidden="true"
                    >
                      <path d="M12 16V4" />
                      <path d="m7 9 5-5 5 5" />
                      <path d="M4 20h16" />
                    </svg>

                    <span className="text-sm font-semibold text-[#203F32]">
                      {imagemSelecionada
                        ? "Imagem selecionada"
                        : "Arraste sua imagem até aqui"}
                    </span>

                    <span className="mt-1 max-w-full truncate text-xs text-[#626B63]">
                      {imagemSelecionada
                        ? imagemSelecionada.name
                        : "JPG, PNG ou WebP"}
                    </span>

                    <span className="mt-5 w-full rounded-full bg-[#F2EBD9] px-5 py-3 text-sm font-semibold text-[#315B46] transition-colors hover:bg-[#E9E0C8]">
                      {imagemSelecionada
                        ? "Trocar imagem"
                        : "Selecionar imagem"}
                    </span>

                  </label>

                  <p className="mt-4 text-[11px] text-[#777D73]">
                    Evite colocar uma imagem que identifiquem pessoas
                    Limite de {TAMANHO_MAX_MB} MB.
                  </p>

                </div>
              </div>

              {/* Mensagem de erro */}
              <ErroForm>{erro}</ErroForm>

              {/* Enviar */}
              <Button
                type="submit"
                variant="deep"
                className="w-full rounded-xl py-3.5"
                disabled={enviando}
              >
                {enviando ? "Enviando…" : "Enviar denúncia"}
              </Button>

            </form>
          </div>

          {/* PAINEL LATERAL */}
          <aside className="space-y-5">

            {/* Orientações */}
            <div className="rounded-2xl bg-[#F2EBD9] p-6 sm:p-7">

              <p className="text-[11px] font-bold tracking-[1.5px] text-[#43815E]">
                ANTES DE ENVIAR
              </p>

              <h2 className="mt-5 max-w-xs text-2xl font-semibold leading-snug text-[#203F32]">
                Um relato claro faz diferença.
              </h2>

              <div className="mt-7 space-y-6">

                <div>
                  <h3 className="text-sm font-bold text-[#203F32]">
                    01 / Descreva os fatos
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#626B63]">
                    Informe o que você observou, sem suposições ou acusações.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#203F32]">
                    02 / Indique o lugar
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#626B63]">
                    Uma referência ajuda a localizar a ocorrência.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#203F32]">
                    03 / Priorize sua segurança
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#626B63]">
                    Não confronte pessoas nem se exponha para obter imagens.
                  </p>
                </div>

              </div>
            </div>

            {/* Alerta */}
            <div className="rounded-2xl bg-[#D8E8B5] p-6 sm:p-7">

              <h3 className="text-base font-bold text-[#203F32]">
                Há risco imediato?
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#315B46]">
                Procure os canais oficiais de emergência. Este formulário
                não substitui o atendimento emergencial.
              </p>

            </div>

            {/* Observação institucional */}
            <p className="text-xs leading-relaxed text-[#777D73]">
              Registre com responsabilidade. O cuidado com a natureza
              também envolve o cuidado com as pessoas.
            </p>

          </aside>

        </div>
      </Container>
    </section>
  );
}

export default Denuncia;
