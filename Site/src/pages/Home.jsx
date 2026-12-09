
import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import { ArrowRightIcon, CheckIcon } from "../components/Icons";
import { usePageTitle } from "../lib/usePageTitle";

const ecossistemas = [
  {
    slug: "mata-atlantica",
    titulo: "Mata Atlântica",
    texto: "Uma floresta de encontros, que abriga espécies únicas e ajuda a proteger nossas nascentes.",
    imagem:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85",
    alt: "Vegetação de uma floresta da Mata Atlântica",
  },
  {
    slug: "praias-e-costoes",
    titulo: "Praias e costões",
    texto: "Muito além da paisagem: ambientes que abrigam vida marinha e fazem parte do patrimônio de todos nós.",
    imagem:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1000&q=85",
    alt: "Praia e mar vistos da costa",
  },
  {
    slug: "rios-e-manguezais",
    titulo: "Rios e manguezais",
    texto: "Ambientes que conectam a terra ao oceano e contribuem para o equilíbrio da vida costeira.",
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
    texto: "Entenda as causas e descubra como cada projeto contribui para a preservação da natureza.",
    link: "/campanhas",
    chamada: "Ver campanhas",
  },
  {
    titulo: "Apoie uma causa",
    texto: "Escolha um projeto e uma contribuição que faça sentido para você.",
    link: "/projetos",
    chamada: "Como contribuir",
  },
  {
    titulo: "Não deixe passar",
    texto: "Viu uma situação de possível dano ambiental? Registre as informações com responsabilidade.",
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
    <main className="bg-[#fafaf5]">

      {/* HERO */}
      <section className="bg-[#fafaf5]">
        <Container className="max-w-[1360px] pb-12 pt-12 sm:pb-16 sm:pt-16 lg:pt-20">

          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">

            <div>
              <p className="mb-6 text-xs font-semibold tracking-[2px] text-[#367253]">
                NOSSA TERRA. NOSSA RESPONSABILIDADE.
              </p>

              <h1 className="max-w-4xl font-sans-body text-[clamp(2.8rem,6vw,5.2rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-[#174b37]">
                O futuro de Caraguá
              </h1>

              <h1 className="max-w-4xl font-sans-body text-[clamp(2.8rem,6vw,5.2rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-[#5eac57]">
                começa com a gente
              </h1>
            </div>

            <div className="pb-2 lg:pl-8">
              <p className="max-w-md text-base leading-7 text-[#45564a] sm:text-lg">
                Entre a Mata Atlântica e o mar, cada atitude conta.
                Conheça, participe e ajude a cuidar da natureza de
                Caraguatatuba.
              </p>

              <Link
                to="/problemas"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#174b37] px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#286449]"
              >
                Conhecer os problemas
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>

          </div>

          {/* Imagem principal */}
          <div className="relative mt-12 aspect-[16/8] min-h-[300px] max-h-[520px] overflow-hidden rounded-[22px] bg-[#dce5d9] sm:aspect-[16/7] lg:aspect-[16/6]">

            <img
              src="/images/caragua-coast.jpg"
              alt="Serra da Mata Atlântica encontrando o mar no litoral de Caraguatatuba"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#102f24]/35 via-transparent to-transparent" />

            <span className="absolute left-5 top-5 rounded-full bg-[#fafaf5] px-4 py-2 text-[10px] font-semibold tracking-wide text-[#174b37] sm:left-6 sm:top-6">
              MASSAGUAÇU · CARAGUATATUBA
            </span>

            <div className="absolute bottom-5 left-5 max-w-[290px] bg-[#f1e8d4] p-5 text-[#174b37] sm:bottom-6 sm:left-6 sm:p-6">
              <p className="font-sans-body text-xl font-semibold leading-snug sm:text-2xl">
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
        className="scroll-mt-20 bg-[#f1e8d4] py-16 sm:py-20 lg:py-24"
      >
        <Container className="grid max-w-[1360px] gap-8 md:grid-cols-2 md:items-center md:gap-20">

          <div>
            <p className="mb-5 text-xs font-semibold tracking-[2px] text-[#617b55]">
              PERTENCER É CUIDAR
            </p>

            <h2 className="max-w-lg font-sans-body text-4xl font-semibold leading-[1.12] tracking-tight text-[#174b37] sm:text-5xl">
              A natureza faz parte de quem somos.
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-[#455541] sm:text-lg">
              A Nativa Caraguá é um espaço de conscientização e mobilização
              ambiental. Um convite para transformar o cuidado com o lugar
              onde vivemos em participação.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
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
        className="scroll-mt-20 bg-[#fafaf5] py-16 sm:py-20 lg:py-24"
      >
        <Container className="max-w-[1360px]">

          <div className="mb-10">
            <p className="mb-5 text-xs font-semibold tracking-[2px] text-[#367253]">
              CONHECER PARA TRANSFORMAR
            </p>

            <h2 className="font-sans-body text-4xl font-semibold tracking-tight text-[#174b37] sm:text-5xl">
              Uma natureza, muitos encontros
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-[#657066]">
              Um olhar sobre os ambientes naturais que fazem parte
              de Caraguatatuba e merecem nosso cuidado
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {ecossistemas.map((item, index) => (
              <Link
                key={item.slug}
                to={`/natureza/${item.slug}`}
                className="group block overflow-hidden  border border-[#e5e7df] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#174b37]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e5ebdf]">

                  <img
                    src={item.imagem}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />


                </div>

                <div className="p-6">

                  <h3 className="font-sans-body text-2xl font-semibold tracking-tight text-[#174b37]">
                    {item.titulo}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#687168]">
                    {item.texto}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#e9eae3] pt-4 text-sm font-semibold text-[#174b37]">
                    Conheça este ambiente

                    <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>

                </div>
              </Link>
            ))}

          </div>
        </Container>
      </section>


{/* APRESENTAÇÃO INSTITUCIONAL */}
<section
  id="movimento"
  className="scroll-mt-20 border-b border-[#e5e7df] bg-[#fafaf5]"
>
  <Container className="grid max-w-[1360px] gap-10 py-16 md:grid-cols-2 md:gap-20 lg:py-20">

    {/* Coluna esquerda */}
    <div>
      <p className="mb-5 text-[10px] font-semibold tracking-[2.5px] text-[#617344]">
        UM LUGAR PARA CHAMAR DE NOSSO
      </p>

      <h2 className="max-w-lg text-base text-3xl font-bold leading-[1.15] tracking-tight text-[#174b37] sm:text-4xl lg:text-[42px]">
        Preservar Caraguá é preservar a nossa essência.
      </h2>
    </div>

    {/* Coluna direita */}
    <div className="max-w-xl pt-1">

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
        className="group mt-5 inline-flex min-h-11 items-center gap-4 border-b border-[#617344] text-sm font-semibold text-[#203c30] transition-colors hover:text-[#617344]"
      >
        Conheça os desafios ambientais

        <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>

    </div>

  </Container>
</section>


      {/* FORMAS DE PARTICIPAR */}
      <section
        id="cuidar"
        className="scroll-mt-20 bg-[#eaf0e5] py-16 sm:py-20 lg:py-24"
      >
        <Container className="max-w-[1360px]">

          <p className="mb-5 text-xs font-semibold tracking-[2px] text-[#52774e]">
            A MUDANÇA TEM LUGAR PARA VOCÊ
          </p>

          <h2 className="mb-12 max-w-2xl font-sans-body text-4xl font-semibold leading-tight tracking-tight text-[#174b37] sm:text-5xl">
            Seu cuidado pode ir além.
          </h2>

          <div className="grid gap-10 md:grid-cols-3">

            {acoes.map((acao) => (
              <article
                key={acao.numero}
                className="border-t border-[#b8c9b2] pt-5"
              >

                <h3 className="mt-6 font-sans-body text-2xl font-semibold text-[#174b37]">
                  {acao.titulo}
                </h3>

                <p className="mt-4 min-h-[55px] text-sm leading-6 text-[#596b5b]">
                  {acao.texto}
                </p>

                <Link
                  to={acao.link}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#174b37] transition-colors hover:text-[#66834f]"
                >
                  {acao.chamada}
                  <ArrowRightIcon className="size-4" />
                </Link>
              </article>
            ))}

          </div>

        </Container>
      </section>

      {/* ATITUDES */}
      <section className="bg-[#fafaf5] py-16 sm:py-20">
        <Container className="grid max-w-[1360px] items-center gap-10 md:grid-cols-2 md:gap-20">

          <div>
            <p className="mb-5 text-xs font-semibold tracking-[2px] text-[#367253]">
              PEQUENAS ATITUDES. UM MESMO PROPÓSITO.
            </p>

            <h2 className="font-sans-body text-4xl font-semibold leading-tight tracking-tight text-[#174b37] sm:text-5xl">
              Qual será o seu próximo passo?
            </h2>

            <p className="mt-6 max-w-md text-base leading-7 text-[#657066]">
              O cuidado com a natureza também começa nas escolhas do
              cotidiano. Selecione as atitudes que deseja levar para
              sua rotina.
            </p>
          </div>

          <div className="rounded-[20px] border border-[#e5e7df] bg-white p-6 sm:p-8">

            <h3 className="text-xl font-semibold text-[#174b37]">
              Meu compromisso ambiental
            </h3>

            <p className="mb-6 mt-2 text-sm text-[#687168]">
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
                    className="flex min-h-12 w-full items-center gap-3 rounded-lg px-3 text-left text-sm text-[#344b39] transition-colors hover:bg-[#eaf0e5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#34593d]"
                  >
                    <span
                      className={`flex size-5 shrink-0 items-center justify-center rounded border ${marcada
                        ? "border-[#174b37] bg-[#174b37] text-white"
                        : "border-[#a4b19c]"
                        }`}
                    >
                      {marcada && <CheckIcon className="size-4" />}
                    </span>

                    {atitude}
                  </button>
                );
              })}

            </div>

            <button
              type="button"
              disabled={!selecionadas.length}
              onClick={() => setConfirmado(true)}
              className="mt-6 flex min-h-12 w-full items-center justify-between rounded-full bg-[#174b37] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#286449] disabled:cursor-not-allowed disabled:bg-[#a6b3a1]"
            >
              Assumir meu compromisso
              <ArrowRightIcon className="size-4" />
            </button>

            <p
              aria-live="polite"
              className="mt-4 text-sm leading-6 text-[#657066]"
            >
              {confirmado
                ? `Você escolheu ${selecionadas.length} ${selecionadas.length === 1 ? "atitude" : "atitudes"
                }. Leve esse compromisso para o seu dia a dia.`
                : "Siga um compromisso que deseja praticar"}
            </p>

          </div>

        </Container>
      </section>

      {/* CHAMADA FINAL */}
      <section className="bg-[#b8d7a6] px-5 py-16 sm:px-8 lg:py-20">

        <Container className="flex max-w-[1360px] flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <p className="mb-5 text-xs font-semibold tracking-[2px] text-[#386346]">
              PEQUENAS ATITUDES. UM MESMO PROPÓSITO
            </p>

            <h2 className="max-w-xl font-sans-body text-4xl font-semibold leading-tight tracking-tight text-[#174b37] sm:text-5xl">
              O próximo passo pode ser seu
            </h2>

            <p className="mt-4 text-sm leading-6 text-[#385b40]">
              Faça parte do cuidado com Caraguatatuba.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">

            <Link
              to="/projetos"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#174b37] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#286449]"
            >
              Conhecer projetos
              <ArrowRightIcon className="size-4" />
            </Link>

            <Link
              to="/denuncia"
              className="inline-flex min-h-12 items-center rounded-full bg-[#fafaf5] px-6 text-sm font-semibold text-[#174b37] transition-colors hover:bg-white"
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
