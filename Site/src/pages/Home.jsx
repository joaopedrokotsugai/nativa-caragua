
import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import { ArrowRightIcon, CheckIcon } from "../components/Icons";
import { usePageTitle } from "../lib/usePageTitle";
import DadosResiduos from "../components/DadosResiduos";

const ecossistemas = [
  {
    slug: "mata-atlantica",
    titulo: "Mata Atlântica",
    texto:
      "Uma floresta de encontros, que abriga espécies únicas e ajuda a proteger nossas nascentes.",
    imagem:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85",
    alt: "Vegetação de uma floresta da Mata Atlântica",
  },
  {
    slug: "praias-e-costoes",
    titulo: "Praias e costões",
    texto:
      "Muito além da paisagem: ambientes que abrigam vida marinha e fazem parte do patrimônio de todos nós.",
    imagem:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1000&q=85",
    alt: "Praia e mar vistos da costa",
  },
  {
    slug: "rios-e-manguezais",
    titulo: "Rios e manguezais",
    texto:
      "Ambientes que conectam a terra ao oceano e contribuem para o equilíbrio da vida costeira.",
    imagem:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=85",
    alt: "Paisagem natural com vegetação e água",
  },
];

const atitudes = [
  "Levar uma garrafa reutilizável",
  "Recolher e descartar corretamente meu lixo",
  "Respeitar a fauna e a flora",
  "Compartilhar informações sobre preservação",
];

const acoes = [
  {
    titulo: "Conheça as iniciativas",
    texto:
      "Entenda as causas e descubra como cada projeto contribui para a preservação da natureza.",
    link: "/campanhas",
    chamada: "Ver campanhas",
  },
  {
    titulo: "Apoie uma causa",
    texto:
      "Escolha um projeto e uma contribuição que faça sentido para você.",
    link: "/projetos",
    chamada: "Como contribuir",
  },
  {
    titulo: "Não deixe passar",
    texto:
      "Viu uma situação de possível dano ambiental? Registre as informações com responsabilidade.",
    link: "/denuncia",
    chamada: "Fazer uma denúncia",
  },
];

function Home() {
  usePageTitle("");

  const [selecionadas, setSelecionadas] = useState([]);
  const [confirmado, setConfirmado] = useState(false);

  function alternarAtitude(atitude) {
    setConfirmado(false);

    setSelecionadas((atuais) =>
      atuais.includes(atitude)
        ? atuais.filter((item) => item !== atitude)
        : [...atuais, atitude]
    );
  }

  return (
    <main className="w-full min-w-0 overflow-x-clip bg-[#fafaf5]">

      {/* HERO */}
      <section className="w-full bg-[#fafaf5]">
        <Container className="max-w-[1360px] pb-10 pt-10 sm:pb-16 sm:pt-16 lg:pt-20">

          <div className="grid min-w-0 gap-7 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-8">

            <div className="min-w-0">
              <p className="mb-5 text-[10px] font-semibold tracking-[2px] text-[#367253] sm:mb-6 sm:text-xs">
                NOSSA TERRA. NOSSA RESPONSABILIDADE.
              </p>

              <h1 className="max-w-4xl break-words font-sans-body text-[clamp(2.15rem,8.5vw,5.2rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-[#174b37] sm:text-[clamp(3rem,6vw,5.2rem)]">
                O futuro de Caraguá
              </h1>

              <h2 className="max-w-4xl break-words font-sans-body text-[clamp(2.15rem,8.5vw,5.2rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-[#5eac57] sm:text-[clamp(3rem,6vw,5.2rem)]">
                começa com a gente
              </h2>
            </div>

            <div className="min-w-0 pb-2 lg:pl-8">
              <p className="max-w-md text-sm leading-7 text-[#45564a] sm:text-lg">
                Entre a Mata Atlântica e o mar, cada atitude conta.
                Conheça, participe e ajude a cuidar da natureza de
                Caraguatatuba.
              </p>

              <Link
                to="/problemas"
                className="mt-5 inline-flex min-h-11 max-w-full items-center gap-2 rounded-full bg-[#174b37] px-6 text-center text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#286449] sm:mt-6"
              >
                Conhecer os problemas
                <ArrowRightIcon className="size-4 shrink-0" />
              </Link>
            </div>

          </div>

          {/* Imagem principal */}
          <div className="relative mt-8 aspect-[4/3] min-h-[220px] max-h-[520px] w-full overflow-hidden rounded-[18px] bg-[#dce5d9] sm:mt-12 sm:aspect-[16/8] sm:min-h-[300px] sm:rounded-[22px] lg:aspect-[16/6]">

            <img
              src="/images/caragua-coast.jpg"
              alt="Serra da Mata Atlântica encontrando o mar no litoral de Caraguatatuba"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#102f24]/40 via-transparent to-transparent" />

            <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] rounded-full bg-[#fafaf5] px-3 py-2 text-[9px] font-semibold tracking-wide text-[#174b37] sm:left-6 sm:top-6 sm:px-4 sm:text-[10px]">
              MASSAGUAÇU · CARAGUATATUBA
            </span>

            <div className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] bg-[#f1e8d4] p-4 text-[#174b37] sm:bottom-6 sm:left-6 sm:max-w-[290px] sm:p-6">
              <p className="font-sans-body text-base font-semibold leading-snug sm:text-2xl">
                Da serra ao mar,
                <br />
                a vida pede cuidado.
              </p>
            </div>

          </div>

          <p className="mt-3 text-[10px] text-[#788075]">
            Caraguatatuba · Litoral Norte de São Paulo
          </p>

        </Container>
      </section>

      {/* APRESENTAÇÃO INSTITUCIONAL */}
      <section
        id="movimento"
        className="w-full scroll-mt-20 bg-[#f1e8d4] py-12 sm:py-20 lg:py-24"
      >
        <Container className="grid max-w-[1360px] min-w-0 gap-7 md:grid-cols-2 md:items-center md:gap-20">

          <div className="min-w-0">
            <p className="mb-4 text-[10px] font-semibold tracking-[2px] text-[#617b55] sm:mb-5 sm:text-xs">
              PERTENCER É CUIDAR
            </p>

            <h2 className="max-w-lg break-words font-sans-body text-3xl font-semibold leading-[1.12] tracking-tight text-[#174b37] sm:text-5xl">
              A natureza faz parte de quem somos.
            </h2>
          </div>

          <div className="min-w-0">
            <p className="text-sm leading-7 text-[#455541] sm:text-base sm:leading-8">
              A Nativa Caraguá é um espaço de conscientização e mobilização
              ambiental. Um convite para transformar o cuidado com o lugar
              onde vivemos em participação.
            </p>

            <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
              {["Mata Atlântica", "Litoral", "Comunidade"].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-[#fafaf5] px-4 py-2 text-xs font-medium text-[#34563d]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

        </Container>
      </section>

      {/* ECOSSISTEMAS */}
      <section
        id="natureza"
        className="w-full scroll-mt-20 bg-[#fafaf5] py-12 sm:py-20 lg:py-24"
      >
        <Container className="max-w-[1360px]">

          <div className="mb-8 sm:mb-10">
            <p className="mb-4 text-[10px] font-semibold tracking-[2px] text-[#367253] sm:mb-5 sm:text-xs">
              CONHECER PARA TRANSFORMAR
            </p>

            <h2 className="max-w-3xl break-words font-sans-body text-3xl font-semibold tracking-tight text-[#174b37] sm:text-5xl">
              Uma natureza, muitos encontros
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#657066] sm:text-base">
              Um olhar sobre os ambientes naturais que fazem parte
              de Caraguatatuba e merecem nosso cuidado.
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">

            {ecossistemas.map((item) => (
              <Link
                key={item.slug}
                to={`/natureza/${item.slug}`}
                className="group block min-w-0 overflow-hidden rounded-lg border border-[#e5e7df] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#174b37]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e5ebdf]">

                  <img
                    src={item.imagem}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                </div>

                <div className="p-5 sm:p-6">

                  <h3 className="break-words font-sans-body text-xl font-semibold tracking-tight text-[#174b37] sm:text-2xl">
                    {item.titulo}
                  </h3>

                  <p className="mt-3 min-h-0 text-sm leading-6 text-[#687168] sm:min-h-[72px]">
                    {item.texto}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#e9eae3] pt-4 text-sm font-semibold text-[#174b37]">
                    <span>Conheça este ambiente</span>

                    <ArrowRightIcon className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>

                </div>
              </Link>
            ))}

          </div>
        </Container>
      </section>

      {/* NOSSA ESSÊNCIA */}
      {/* ID alterado para evitar duplicidade com a seção movimento */}
      <section
        id="essencia"
        className="w-full scroll-mt-20 border-b border-[#e5e7df] bg-[#fafaf5]"
      >
        <Container className="grid max-w-[1360px] min-w-0 gap-7 py-12 md:grid-cols-2 md:gap-20 md:py-16 lg:py-20">

          <div className="min-w-0">
            <p className="mb-4 text-[10px] font-semibold tracking-[2.5px] text-[#617344] sm:mb-5">
              UM LUGAR PARA CHAMAR DE NOSSO
            </p>

            <h2 className="max-w-lg break-words font-sans-body text-3xl font-bold leading-[1.15] tracking-tight text-[#174b37] sm:text-4xl lg:text-[42px]">
              Preservar Caraguá é preservar a nossa essência.
            </h2>
          </div>

          <div className="min-w-0 max-w-xl pt-1">

            <p className="text-sm leading-7 text-[#596451] sm:text-base">
              A Mata Atlântica, os rios, as praias e cada forma de vida
              fazem de Caraguatatuba um lugar único. Preservar esse
              patrimônio começa com conhecer, se conectar e agir.
            </p>

            <p className="mt-4 text-sm leading-7 text-[#596451] sm:text-base">
              A Nativa Caraguá é um convite para transformar o carinho
              pela nossa cidade em cuidado com a natureza.
            </p>

            <Link
              to="/problemas"
              className="group mt-5 inline-flex min-h-11 max-w-full items-center gap-3 border-b border-[#617344] text-sm font-semibold text-[#203c30] transition-colors hover:text-[#617344] sm:gap-4"
            >
              Conheça os desafios ambientais

              <ArrowRightIcon className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

          </div>

        </Container>
      </section>


<DadosResiduos />

      {/* FORMAS DE PARTICIPAR */}
      <section
        id="cuidar"
        className="w-full scroll-mt-20 bg-[#eaf0e5] py-12 sm:py-20 lg:py-24"
      >
        <Container className="max-w-[1360px]">

          <p className="mb-4 text-[10px] font-semibold tracking-[2px] text-[#52774e] sm:mb-5 sm:text-xs">
            A MUDANÇA TEM LUGAR PARA VOCÊ
          </p>

          <h2 className="mb-9 max-w-2xl break-words font-sans-body text-3xl font-semibold leading-tight tracking-tight text-[#174b37] sm:mb-12 sm:text-5xl">
            Seu cuidado pode ir além.
          </h2>

          <div className="grid min-w-0 grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">

            {acoes.map((acao) => (
              <article
                key={acao.link}
                className="min-w-0 border-t border-[#b8c9b2] pt-5"
              >

                <h3 className="mt-4 break-words font-sans-body text-xl font-semibold text-[#174b37] sm:mt-6 sm:text-2xl">
                  {acao.titulo}
                </h3>

                <p className="mt-3 min-h-0 text-sm leading-6 text-[#596b5b] sm:mt-4 sm:min-h-[55px]">
                  {acao.texto}
                </p>

                <Link
                  to={acao.link}
                  className="group mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#174b37] transition-colors hover:text-[#66834f]"
                >
                  {acao.chamada}
                  <ArrowRightIcon className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

              </article>
            ))}

          </div>

        </Container>
      </section>

      {/* ATITUDES */}
      <section className="w-full bg-[#fafaf5] py-12 sm:py-20">
        <Container className="grid max-w-[1360px] min-w-0 grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-20">

          <div className="min-w-0">
            <p className="mb-4 text-[10px] font-semibold tracking-[2px] text-[#367253] sm:mb-5 sm:text-xs">
              PEQUENAS ATITUDES. UM MESMO PROPÓSITO.
            </p>

            <h2 className="max-w-xl break-words font-sans-body text-3xl font-semibold leading-tight tracking-tight text-[#174b37] sm:text-5xl">
              Qual será o seu próximo passo?
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#657066] sm:mt-6 sm:text-base">
              O cuidado com a natureza também começa nas escolhas do
              cotidiano. Selecione as atitudes que deseja levar para
              sua rotina.
            </p>
          </div>

          <div className="min-w-0 rounded-[20px] border border-[#e5e7df] bg-white p-5 sm:p-8">

            <h3 className="text-lg font-semibold text-[#174b37] sm:text-xl">
              Meu compromisso ambiental
            </h3>

            <p className="mb-5 mt-2 text-sm text-[#687168] sm:mb-6">
              Escolha os cuidados que deseja praticar.
            </p>

            <div className="space-y-2">

              {atitudes.map((atitude) => {
                const marcada = selecionadas.includes(atitude);

                return (
                  <button
                    key={atitude}
                    type="button"
                    aria-pressed={marcada}
                    onClick={() => alternarAtitude(atitude)}
                    className="flex min-h-12 w-full min-w-0 items-start gap-3 rounded-lg px-3 py-3 text-left text-sm leading-5 text-[#344b39] transition-colors hover:bg-[#eaf0e5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#34593d]"
                  >
                    <span
                      className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border ${
                        marcada
                          ? "border-[#174b37] bg-[#174b37] text-white"
                          : "border-[#a4b19c]"
                      }`}
                    >
                      {marcada && <CheckIcon className="size-4" />}
                    </span>

                    <span className="min-w-0 break-words">
                      {atitude}
                    </span>
                  </button>
                );
              })}

            </div>

            <button
              type="button"
              disabled={!selecionadas.length}
              onClick={() => setConfirmado(true)}
              className="mt-6 flex min-h-12 w-full items-center justify-between gap-3 rounded-full bg-[#174b37] px-5 text-left text-xs font-semibold text-white transition-colors hover:bg-[#286449] disabled:cursor-not-allowed disabled:bg-[#a6b3a1] sm:px-6 sm:text-sm"
            >
              <span>Assumir meu compromisso</span>
              <ArrowRightIcon className="size-4 shrink-0" />
            </button>

            <p
              aria-live="polite"
              className="mt-4 text-sm leading-6 text-[#657066]"
            >
              {confirmado
                ? `Você escolheu ${selecionadas.length} ${
                    selecionadas.length === 1 ? "atitude" : "atitudes"
                  }. Leve esse compromisso para o seu dia a dia.`
                : "Siga um compromisso que deseja praticar."}
            </p>

          </div>

        </Container>
      </section>

      {/* CHAMADA FINAL */}
      <section className="w-full bg-[#b8d7a6] px-5 py-12 sm:px-8 sm:py-16 lg:py-20">

        <Container className="flex max-w-[1360px] flex-col justify-between gap-7 md:flex-row md:items-center md:gap-8">

          <div className="min-w-0">
            <p className="mb-4 text-[10px] font-semibold tracking-[2px] text-[#386346] sm:mb-5 sm:text-xs">
              PEQUENAS ATITUDES. UM MESMO PROPÓSITO.
            </p>

            <h2 className="max-w-xl break-words font-sans-body text-3xl font-semibold leading-tight tracking-tight text-[#174b37] sm:text-5xl">
              O próximo passo pode ser seu
            </h2>

            <p className="mt-4 text-sm leading-6 text-[#385b40]">
              Faça parte do cuidado com Caraguatatuba.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">

            <Link
              to="/projetos"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#174b37] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#286449] sm:w-auto"
            >
              Conhecer projetos
              <ArrowRightIcon className="size-4" />
            </Link>

            <Link
              to="/denuncia"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#fafaf5] px-6 text-sm font-semibold text-[#174b37] transition-colors hover:bg-white sm:w-auto"
            >
              Fazer uma denúncia
            </Link>

          </div>

        </Container>

      </section>

    </main>
  );
}

export default Home;
