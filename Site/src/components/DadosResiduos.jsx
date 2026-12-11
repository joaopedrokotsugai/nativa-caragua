
import { Link } from "react-router-dom";

const geracaoResiduos = [
  { ano: "2020", valor: 106.5 },
  { ano: "2021", valor: 108.0 },
  { ano: "2022", valor: 108.0 },
  { ano: "2023", valor: 116.4 },
  { ano: "2024", valor: 121.7 },
];

const formatar = (valor, casas = 1) =>
  new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  }).format(valor);

function GraficoBarras() {
  const escalaMaxima = 140;
  const alturaGrafico = 120;
  const marcacoes = [120, 80, 40, 0];

  return (
    <div className="mt-8">
      <div className="relative h-[180px]">
        <div className="absolute left-0 right-0 top-0 h-[120px]">
          {marcacoes.map((valor) => (
            <div
              key={valor}
              className="absolute right-0 flex w-full items-center"
              style={{
                top: `${((escalaMaxima - valor) / escalaMaxima) * alturaGrafico}px`,
              }}
            >
              <span className="w-10 shrink-0 text-[10px] text-[#929990]">
                {valor}
              </span>

              <div className="h-px flex-1 border-t border-dashed border-[#e9ede5]" />
            </div>
          ))}
        </div>

        <div className="absolute bottom-[27px] left-10 right-1 flex h-[120px] items-end justify-around">
          {geracaoResiduos.map((item) => (
            <div
              key={item.ano}
              className="flex h-full w-10 flex-col items-center justify-end"
            >
              <div
                className="w-[27px] rounded-t-md bg-[#176448] transition-all duration-300 hover:bg-[#a9cd42]"
                style={{
                  height: `${(item.valor / escalaMaxima) * alturaGrafico}px`,
                }}
                title={`${formatar(item.valor)} toneladas por dia`}
              />
            </div>
          ))}
        </div>

        <div className="absolute bottom-0 left-10 right-1 flex justify-around">
          {geracaoResiduos.map((item) => (
            <span
              key={item.ano}
              className="w-10 text-center text-[11px] text-[#68756a]"
            >
              {item.ano}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px] text-[#68756a]">
        <span className="h-2.5 w-2.5 rounded-sm bg-[#176448]" />
        Resíduos sólidos urbanos gerados por dia
        <span className="ml-1 text-[#9aa398]">(toneladas/dia)</span>
      </div>
    </div>
  );
}

function GraficoRosca({
  itens,
  valorCentral,
  legendaCentral,
}) {
  const total = itens.reduce(
    (soma, item) => soma + item.valor,
    0
  );

  let inicio = 0;

  const fatias = itens.map((item) => {
    const porcentagem = (item.valor / total) * 100;
    const fim = inicio + porcentagem;
    const fatia = `${item.cor} ${inicio}% ${fim}%`;

    inicio = fim;

    return fatia;
  });

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div
        className="relative h-[145px] w-[145px] shrink-0 rounded-full"
        style={{
          background: `conic-gradient(${fatias.join(", ")})`,
        }}
      >
        <div className="absolute inset-[13px] flex flex-col items-center justify-center rounded-full bg-white text-center">
          <span className="text-2xl font-bold tracking-tight text-[#203c30]">
            {valorCentral}
          </span>

          <span className="mt-1 max-w-[90px] text-[10px] leading-tight text-[#899188]">
            {legendaCentral}
          </span>
        </div>
      </div>

      <div className="w-full space-y-3">
        {itens.map((item) => (
          <div
            key={item.nome}
            className="flex items-center justify-between gap-2 text-xs"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.cor }}
              />

              <span className="text-[#59645b]">
                {item.nome}
              </span>
            </div>

            <span className="shrink-0 font-semibold text-[#29372e]">
              {formatar(item.valor, 1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CartaoInformativo({
  numero,
  titulo,
  descricao,
  link,
}) {
  return (
    <div className="flex min-h-[142px] gap-3 rounded-xl border border-[#edf0e9] bg-white p-4 transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d9ed73] text-xs font-bold text-[#31513a]">
        {numero}
      </div>

      <div className="min-w-0">
        <p className="mb-1 text-[10px] text-[#929990]">
          Indicador ambiental
        </p>

        <h4 className="text-sm font-bold leading-snug text-[#273c30]">
          {titulo}
        </h4>

        <p className="mt-2 text-xs leading-relaxed text-[#768078]">
          {descricao}
        </p>

        {link && (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-[11px] font-bold text-[#39734e] transition hover:text-[#203c30]"
          >
            Consultar fonte
          </a>
        )}
      </div>
    </div>
  );
}

export default function DadosResiduos() {
  const recuperacaoResiduos = [
    {
      nome: "Materiais recuperados",
      valor: 0.7,
      cor: "#c9e84e",
    },
    {
      nome: "Não recuperados como recicláveis",
      valor: 99.3,
      cor: "#14563f",
    },
  ];

  return (
    <section
      id="dados-residuos"
      className="bg-[#f5f6ef] py-16 md:py-20"
      style={{ fontFamily: '"Manrope", sans-serif' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Cabeçalho */}

        <div className="mb-8">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#78965c]">
            Caraguatatuba em dados
          </span>

          <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#203c30] md:text-4xl">
            Os impactos ambientais também contam a história da nossa cidade.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#68756a]">
            Dados sobre resíduos, saneamento e descarte irregular
            ajudam a entender os desafios ambientais de Caraguatatuba.
          </p>
        </div>

        {/* Indicadores superiores */}

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[0.8fr_2.2fr]">

          {/* Cartão verde */}

          <div className="flex min-h-[150px] flex-col justify-between rounded-2xl bg-[#1e6849] p-6 text-white">
            <p className="text-xs font-semibold text-white/80">
              Esgoto lançado sem tratamento
            </p>

            <div>
              <p className="text-3xl font-bold tracking-tight">
                1,25 mi
              </p>

              <p className="mt-1 text-sm text-white/80">
                metros cúbicos
              </p>

              <p className="mt-3 text-[10px] text-[#d6ed91]">
                Dado referente a 2022
              </p>
            </div>
          </div>

          {/* Indicadores */}

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold text-[#29372e]">
              Panorama dos resíduos sólidos
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">

              <div>
                <p className="text-[10px] text-[#929990]">
                  Geração diária estimada
                </p>

                <p className="mt-1 text-2xl font-bold tracking-tight text-[#203c30]">
                  121,7
                  <span className="ml-1 text-xs font-medium">
                    t/dia
                  </span>
                </p>

                <p className="mt-1 text-[10px] text-[#899188]">
                  Ano de 2024
                </p>
              </div>

              <div>
                <p className="text-[10px] text-[#929990]">
                  Aumento desde 2020
                </p>

                <p className="mt-1 text-2xl font-bold tracking-tight text-[#203c30]">
                  +14,3%
                </p>

                <p className="mt-1 text-[10px] text-[#899188]">
                  Geração diária estimada
                </p>
              </div>

              <div>
                <p className="text-[10px] text-[#929990]">
                  Cobertura da coleta rural
                </p>

                <p className="mt-1 text-2xl font-bold tracking-tight text-[#203c30]">
                  60%
                </p>

                <p className="mt-1 text-[10px] text-[#899188]">
                  SINISA 2024
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Gráfico principal */}

        <div className="mt-5 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div>
              <p className="text-[10px] text-[#929990]">
                Evolução da geração de resíduos
              </p>

              <h3 className="mt-1 text-base font-bold text-[#29372e]">
                Quanto resíduo a cidade gera por dia?
              </h3>

              <p className="mt-1 text-xs text-[#899188]">
                Comparação entre 2020 e 2024.
              </p>
            </div>

            <span className="rounded-lg border border-[#e8ece5] px-3 py-2 text-[10px] text-[#68756a]">
              2020 – 2024
            </span>
          </div>

          <GraficoBarras />

          <p className="mt-5 border-t border-[#edf0e9] pt-4 text-[10px] leading-relaxed text-[#929990]">
            Fonte: CETESB, via DRHi/SEMIL. A geração diária é
            estimada considerando a população residente.
          </p>
        </div>

        {/* Indicadores ambientais */}

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">

          {/* Descarte irregular */}

          <div className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#929990]">
                Prefeitura de Caraguatatuba · 2024
              </p>

              <h3 className="mb-5 mt-1 text-base font-bold text-[#29372e]">
                O impacto do descarte irregular
              </h3>

              <div className="rounded-xl bg-[#f5f6ef] p-5">
                <p className="text-4xl font-bold tracking-tight text-[#1e6849] sm:text-5xl">
                  90–120
                </p>

                <p className="mt-1 text-sm font-semibold text-[#29372e]">
                  toneladas por semana
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[#768078]">
                  Volume de resíduos descartados irregularmente
                  em vias e terrenos do município e retirados
                  pelas equipes de limpeza urbana.
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#edf0e9] pt-4">
              <span className="text-[10px] leading-relaxed text-[#929990]">
                Dado divulgado em junho de 2024.
              </span>

              <a
                href="https://www.caraguatatuba.sp.gov.br/pmc/2024/06/prefeitura-intensifica-fiscalizacao-para-combater-descarte-irregular-de-residuos-e-disponibiliza-156-para-denuncias/"
                target="_blank"
                rel="noreferrer"
                className="shrink-0 text-[11px] font-bold text-[#39734e] transition hover:text-[#203c30]"
              >
                Consultar fonte
              </a>
            </div>
          </div>

          {/* Recuperação de recicláveis */}

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-[10px] text-[#929990]">
              SINISA 2024
            </p>

            <h3 className="mb-6 mt-1 text-base font-bold text-[#29372e]">
              Recuperação de materiais recicláveis
            </h3>

            <GraficoRosca
              itens={recuperacaoResiduos}
              valorCentral="0,7%"
              legendaCentral="do total coletado"
            />

            <p className="mt-5 text-[10px] leading-relaxed text-[#929990]">
              Apenas 0,7% do total coletado foi recuperado como
              material reciclável seco ou orgânico, segundo o indicador.
            </p>
          </div>

        </div>

        {/* Indicadores complementares */}

        <div className="mt-5 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-5">
            <p className="text-[10px] text-[#929990]">
              Desafios e iniciativas
            </p>

            <h3 className="mt-1 text-base font-bold text-[#29372e]">
              O que esses números mostram?
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

            <CartaoInformativo
              numero="01"
              titulo="Mais de 300 pontos de descarte irregular."
              descricao="Locais catalogados pela Prefeitura em Caraguatatuba. O lixo pode alcançar rios, canais e sistemas de drenagem."
              link="https://www.caraguatatuba.sp.gov.br/pmc/2026/09/mulher-e-flagrada-jogando-lixo-em-bueiro-e-prefeitura-alerta-para-problema-de-descarte-irregular-em-caraguatatuba/"
            />

            <CartaoInformativo
              numero="02"
              titulo="Mais de 24 mil toneladas recolhidas em 2026."
              descricao="Volume retirado pelas equipes do Bota-Fora e Cata-Treco, incluindo móveis, entulhos e restos de poda."
              link="https://www.caraguatatuba.sp.gov.br/pmc/2026/09/mulher-e-flagrada-jogando-lixo-em-bueiro-e-prefeitura-alerta-para-problema-de-descarte-irregular-em-caraguatatuba/"
            />

            <CartaoInformativo
              numero="03"
              titulo="A coleta seletiva cresceu 56%."
              descricao="A média mensal passou de 80 toneladas em 2018 para 125 toneladas em 2024."
              link="https://www.caraguatatuba.sp.gov.br/pmc/2024/12/caraguatatuba-avanca-na-sustentabilidade-coleta-seletiva-cresce-56-com-apoio-da-populacao/"
            />

            <CartaoInformativo
              numero="04"
              titulo="48 toneladas recebidas nos Ecopontos."
              descricao="Quantidade recolhida pelas quatro unidades municipais entre janeiro e abril de 2026."
              link="https://www.caraguatatuba.sp.gov.br/pmc/2026/05/caraguatatuba-marca-dia-mundial-da-reciclagem-com-mais-de-48-toneladas-recolhidas-em-2026-2/"
            />

          </div>
        </div>

        {/* Fontes */}

        <div className="mt-5 border-t border-[#e4e9df] pt-4">
          <p className="text-[10px] font-bold text-[#68756a]">
            Fontes dos dados
          </p>

          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-[10px] text-[#849083]">

            <a
              href="https://www.aguaesaneamento.org.br/municipios-e-saneamento/sp/caraguatatuba"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#1e6849]"
            >
              Instituto Água e Saneamento · SINISA
            </a>

            <a
              href="https://sigrh.sp.gov.br/public/uploads/documents/CBH-LN/30697/relatorio-de-situacao-do-ln-2025.pdf#page=43"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#1e6849]"
            >
              Relatório de Recursos Hídricos · Litoral Norte
            </a>

            <a
              href="https://www.caraguatatuba.sp.gov.br/pmc/2024/06/prefeitura-intensifica-fiscalizacao-para-combater-descarte-irregular-de-residuos-e-disponibiliza-156-para-denuncias/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#1e6849]"
            >
              Prefeitura · Descarte irregular
            </a>

            <a
              href="https://www.caraguatatuba.sp.gov.br/pmc/2024/12/caraguatatuba-avanca-na-sustentabilidade-coleta-seletiva-cresce-56-com-apoio-da-populacao/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#1e6849]"
            >
              Prefeitura · Coleta seletiva
            </a>

            <a
              href="https://www.caraguatatuba.sp.gov.br/pmc/2026/05/caraguatatuba-marca-dia-mundial-da-reciclagem-com-mais-de-48-toneladas-recolhidas-em-2026-2/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#1e6849]"
            >
              Prefeitura · Ecopontos
            </a>

          </div>

          <p className="mt-3 text-[10px] leading-relaxed text-[#9aa398]">
            Os indicadores possuem períodos de referência diferentes.
            Cada informação apresenta seu respectivo ano ou intervalo
            de referência. O aumento de 14,3% foi calculado a partir
            dos valores de 2020 e 2024. O volume de descarte irregular
            corresponde a uma estimativa divulgada pela Prefeitura
            em junho de 2024.
          </p>
        </div>

      </div>
    </section>
  );
}
