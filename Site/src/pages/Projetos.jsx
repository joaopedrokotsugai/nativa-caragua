
import { useState } from "react";
import Container from "../components/Container";
import Button from "../components/Button";
import SearchInput from "../components/SearchInput";
import ProjectCard from "../components/ProjectCard";
import { Carregando, ErroMensagem } from "../components/Feedback";
import { useApi } from "../lib/useApi";
import { normalize } from "../lib/text";
import { usePageTitle } from "../lib/usePageTitle";
import { listarProjetos } from "../services/projectService";

function Projetos() {
  usePageTitle("Projetos");

  const [busca, setBusca] = useState("");

  const {
    data: projetos,
    erro,
    carregando,
    recarregar,
  } = useApi(listarProjetos);

  const termo = normalize(busca.trim());

  const filtrados = (projetos ?? []).filter((p) =>
    normalize(`${p.titulo} ${p.descricao}`).includes(termo)
  );

  return (
    <main className="min-h-screen bg-[#f8f8f2]">

      {/* Cabeçalho */}
      <section className="border-b border-[#e2e5dc] bg-[#f8f8f2]">
        <Container className="max-w-[1200px] py-12 sm:py-16">

          <div className="text-center">

            <p className="mb-4 text-xs font-semibold tracking-[2.5px] text-[#43815e]">
              FAÇA PARTE DA MUDANÇA
            </p>

            <h1 className="font-serif-heading text-4xl tracking-tight text-[#203f32] sm:text-5xl">
              Projetos que transformam.
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#626b63] sm:text-base">
              Conheça iniciativas de preservação ambiental em
              Caraguatatuba e encontre uma causa para apoiar.
            </p>

          </div>

          {/* Campo de pesquisa */}
          <div className="mt-9 flex justify-center">
            <SearchInput
              value={busca}
              onChange={setBusca}
              placeholder="Pesquisar projetos"
              className="w-full max-w-md"
            />
          </div>

        </Container>
      </section>

      {/* Lista de projetos */}
      <section className="bg-[#f8f8f2] py-12 sm:py-16">
        <Container className="max-w-[1200px]">

          {/* Título da seção */}
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">

            <div>
              <p className="text-xs font-semibold tracking-[2px] text-[#43815e]">
                INICIATIVAS AMBIENTAIS
              </p>

              <h2 className="mt-2 font-serif-heading text-2xl text-[#203f32] sm:text-3xl">
                Conheça e apoie
              </h2>
            </div>

            {projetos && (
              <span className="text-sm text-[#626b63]">
                {filtrados.length}{" "}
                {filtrados.length === 1
                  ? "projeto encontrado"
                  : "projetos encontrados"}
              </span>
            )}

          </div>

          {/* Carregamento */}
          {carregando && (
            <Carregando texto="Carregando projetos…" />
          )}

          {/* Erro */}
          {erro && (
            <ErroMensagem
              erro={erro}
              onRetry={recarregar}
            />
          )}

          {/* Cards */}
          {projetos && filtrados.length > 0 && (
            <div className="grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-3">

              {filtrados.map((projeto) => (
                <ProjectCard
                  key={projeto.id}
                  projeto={projeto}
                />
              ))}

            </div>
          )}

          {/* Nenhum resultado */}
          {projetos && filtrados.length === 0 && (
            <div className="py-16 text-center">

              <h3 className="font-serif-heading text-2xl text-[#203f32]">
                Nenhum projeto encontrado
              </h3>

              <p className="mt-3 text-sm text-[#626b63]">
                {busca
                  ? `Não encontramos projetos para "${busca}".`
                  : "Ainda não há projetos cadastrados."}
              </p>

              {busca && (
                <Button
                  variant="outline"
                  className="mt-5"
                  onClick={() => setBusca("")}
                >
                  Limpar busca
                </Button>
              )}

            </div>
          )}

        </Container>
      </section>

    </main>
  );
}

export default Projetos;
