import { Link, useParams } from "react-router-dom";
import Container from "../components/Container";
import { ArrowRightIcon } from "../components/Icons";
import { usePageTitle } from "../lib/usePageTitle";

const ecossistemas = {
  "mata-atlantica": {
    categoria: "ONDE A VIDA FLORESCE",
    titulo: "Mata Atlântica",
    subtitulo: "Uma floresta cheia de vida, histórias e caminhos para descobrir.",
    descricao:
      "Caraguatatuba está cercada por áreas de Mata Atlântica que abrigam uma grande diversidade de plantas, animais, rios e cachoeiras. Conhecer esses ambientes também é uma forma de entender a importância de preservá-los.",
    imagem:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1800&q=85",
    locais: [
      {
        nome: "Parque Estadual da Serra do Mar",
        regiao: "Bairro Rio do Ouro",
        descricao:
          "Uma importante área protegida de Mata Atlântica no município. O núcleo possui trilhas que permitem conhecer a vegetação nativa, os rios e a biodiversidade da Serra do Mar.",
        imagem:
          "https://cdn.diariodolitoral.com.br/uploads/dn_arquivo/2022/08/trilha-das-palmeiras-acessivel_1.jpg",
        mapa: "Parque Estadual Serra do Mar Núcleo Caraguatatuba",
      },
      {
        nome: "Cachoeira da Pedra Redonda",
        regiao: "Parque Estadual da Serra do Mar",
        descricao:
          "Atrativo natural associado às trilhas do parque, em um cenário de floresta, cursos d'água e formações naturais. Consulte o núcleo sobre as condições e regras de visitação.",
        imagem:
          "https://smastr16.blob.core.windows.net/guiadeapshomolog/2019/08/ucatrativo_i26b90958-090d-4b95-9e06-d13438ee469e.jpg",
        mapa: "Cachoeira da Pedra Redonda Caraguatatuba",
      },
    ],
  },

  "praias-e-costoes": {
    categoria: "ENTRE A SERRA E O MAR",
    titulo: "Praias e costões",
    subtitulo: "Paisagens costeiras que também são importantes ambientes naturais.",
    descricao:
      "As praias e os costões de Caraguatatuba fazem parte de um ambiente costeiro diverso. Além da paisagem, esses locais abrigam diferentes formas de vida e precisam de cuidados para continuar preservados.",
    imagem:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1800&q=85",
    locais: [
      {
        nome: "Prainha",
        regiao: "Região central",
        descricao:
          "Uma pequena praia cercada por formações rochosas e vegetação. O entorno também conta com o acesso à Pedra do Jacaré, um dos pontos conhecidos da região.",
        imagem:
          "https://costanorte.com.br/media/uploads/2024/11/prainha_gianni-dangelopmc-2_te112213441.jpg",
        mapa: "Prainha Caraguatatuba SP",
      },
      {
        nome: "Praia Brava",
        regiao: "Região norte",
        descricao:
          "Praia de características mais naturais, cercada por vegetação nativa. O acesso envolve caminhada, e o local não possui a mesma estrutura de praias urbanas. É importante respeitar as condições do mar e as orientações de segurança.",
        imagem:
          "https://falacaragua.com.br/wp-content/uploads/2019/12/sp-caraguatatuba-praia-brava-050.jpg",
        mapa: "Praia Brava Caraguatatuba SP",
      },
    ],
  },

  "rios-e-manguezais": {
    categoria: "RAÍZES QUE PROTEGEM",
    titulo: "Rios e manguezais",
    subtitulo: "Ambientes que conectam a terra ao mar e sustentam a vida costeira.",
    descricao:
      "Os rios e manguezais desempenham funções importantes no equilíbrio ambiental de Caraguatatuba. Eles abrigam espécies, conectam diferentes ambientes e contribuem para a proteção da região costeira.",
    imagem:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1800&q=85",
    locais: [
      {
        nome: "Parque Natural Municipal do Juqueriquerê",
        regiao: "Morro do Algodão",
        descricao:
          "Área natural municipal próxima ao Rio Juqueriquerê. O parque oferece espaços voltados à educação ambiental e ao contato com a natureza, incluindo observação da paisagem e da fauna local.",
        imagem:
          "https://www.caraguatatuba.sp.gov.br/pmc/wp-content/uploads/2025/05/IMG_6968-825x305.jpg",
        mapa: "Parque Natural Municipal do Juqueriquerê Caraguatatuba",
      },
      {
        nome: "Rio Juqueriquerê",
        regiao: "Região sul de Caraguatatuba",
        descricao:
          "Um dos principais rios do município, associado a áreas de manguezal e outros ambientes costeiros. É importante para a biodiversidade e para as atividades tradicionais da região.",
        imagem:
          "https://www.caraguatatuba.sp.gov.br/pmc/wp-content/uploads/2023/07/Meio-Ambiente-Parque-Natural-do-Juqueriquere-possui-diversas-atividades-para-visitantes.jpg",
        mapa: "Rio Juqueriquerê Caraguatatuba",
      },
    ],
  },
};

function Natureza() {
  const { slug } = useParams();
  const ecossistema = ecossistemas[slug];

  usePageTitle(ecossistema?.titulo || "Natureza");

  if (!ecossistema) {
    return (
      <section className="min-h-[65vh] bg-[#f8f9f4] py-24">
        <Container className="text-center">
          <p className="text-xs font-semibold tracking-[2px] text-[#617344]">
            PÁGINA NÃO ENCONTRADA
          </p>

          <h1 className="mt-4 font-serif-heading text-4xl text-[#203c30]">
            Esse ambiente não foi encontrado.
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#596451]">
            Não encontramos o ecossistema solicitado. Volte à página inicial
            para escolher outro ambiente natural.
          </p>

          <Link
            to="/#natureza"
            className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#254e38] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#386648]"
          >
            Voltar para a natureza
            <ArrowRightIcon className="size-4" />
          </Link>
        </Container>
      </section>
    );
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#203c30] text-white">
        <img
          src={ecossistema.imagem}
          alt={`Paisagem natural: ${ecossistema.titulo}`}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102f24]/95 via-[#153b2b]/75 to-[#153b2b]/30" />

        <Container className="max-w-[1360px] py-20 lg:py-28">
          <Link
            to="/#natureza"
            className="mb-12 inline-flex items-center gap-2 text-sm text-[#e0edc7] transition-colors hover:text-white"
          >
            <span aria-hidden="true">←</span>
            Voltar aos ecossistemas
          </Link>

          <p className="mb-5 text-xs font-semibold tracking-[2.5px] text-[#d9e9b6]">
            {ecossistema.categoria}
          </p>

          <h1 className="max-w-3xl font-serif-heading text-[clamp(2.8rem,6vw,5rem)] leading-tight tracking-tight">
            {ecossistema.titulo}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-[#f0f3e9] sm:text-lg">
            {ecossistema.subtitulo}
          </p>
        </Container>
      </section>

      <section className="bg-[#f8f9f4]">
        <Container className="grid max-w-[1360px] gap-8 py-16 md:grid-cols-[0.8fr_1.2fr] md:gap-20 lg:py-20">
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[2px] text-[#617344]">
              CONHEÇA ESSE AMBIENTE
            </p>

            <h2 className="font-serif-heading text-3xl leading-tight text-[#203c30] lg:text-4xl">
              Uma parte essencial da nossa natureza.
            </h2>
          </div>

          <p className="text-base leading-8 text-[#596451]">
            {ecossistema.descricao}
          </p>
        </Container>
      </section>

      <section className="border-t border-[#dfe5d8] bg-[#f8f9f4]">
        <Container className="max-w-[1360px] pb-24 pt-14">
          <div className="mb-10">
            <p className="mb-4 text-xs font-semibold tracking-[2px] text-[#617344]">
              EXPLORE CARAGUATATUBA
            </p>

            <h2 className="font-serif-heading text-4xl tracking-tight text-[#203c30] lg:text-[44px]">
              Lugares para conhecer.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#596451]">
              Conheça alguns lugares relacionados a esse ecossistema e descubra
              o que torna cada ambiente importante para a nossa cidade.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {ecossistema.locais.map((local, index) => (
              <article
                key={local.nome}
                className="group overflow-hidden border border-[#dfe5d8] bg-[#fdfdf9]"
              >
                <div className="relative h-64 overflow-hidden bg-[#dce5d9]">
                  <img
                    src={local.imagem}
                    alt={`Paisagem representativa de ${local.nome}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                </div>

                <div className="p-7">
                  <p className="text-xs font-semibold tracking-[1.5px] text-[#68774e]">
                    {local.regiao}
                  </p>

                  <h3 className="mb-3 mt-3 font-serif-heading text-3xl text-[#203c30]">
                    {local.nome}
                  </h3>

                  <p className="text-sm leading-7 text-[#596451]">
                    {local.descricao}
                  </p>


                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(local.mapa)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-[#203c30] transition-colors hover:text-[#687f46]"
                  >
                    Ver localização
                    <ArrowRightIcon className="size-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 border-l-2 border-[#8b9a6d] bg-[#edf0e5] px-6 py-5">
            <p className="text-sm leading-7 text-[#455541]">
              <strong>Antes de visitar:</strong> verifique as condições de
              acesso, as regras de visitação e a necessidade de agendamento.
              Em áreas naturais, respeite a sinalização, não deixe resíduos e
              evite interferir na fauna e na vegetação.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-[#e9eddf] px-5 py-16 text-center sm:px-8">
        <Container className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[2px] text-[#617344]">
            CONHECER É O PRIMEIRO PASSO
          </p>

          <h2 className="mt-4 font-serif-heading text-3xl leading-tight text-[#203c30] md:text-4xl">
            A natureza que a gente conhece é a natureza que a gente aprende a proteger.
          </h2>

          <Link
            to="/#natureza"
            className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#254e38] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#386648]"
          >
            Conhecer outros ecossistemas
            <ArrowRightIcon className="size-4" />
          </Link>
        </Container>
      </section>
    </>
  );
}

export default Natureza;