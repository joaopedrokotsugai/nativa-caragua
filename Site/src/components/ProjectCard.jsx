
import Button from "./Button";
import ImagePlaceholder from "./ImagePlaceholder";
import { formatBRL } from "../lib/text";

function ProjectCard({ projeto }) {
  const percentual =
    projeto.meta > 0
      ? Math.min(
          100,
          Math.round((projeto.arrecadado / projeto.meta) * 100)
        )
      : 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E3E4DC] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">

      {/* Imagem do projeto */}
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#315B46]">
        <ImagePlaceholder
          imagem={projeto.imagem}
          alt={projeto.titulo}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Informações do projeto */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">


        {/* Título */}
        <h3 className="mt-4 text-xl font-bold leading-snug text-[#203F32] sm:text-2xl">
          {projeto.titulo}
        </h3>

        {/* Descrição */}
        <p className="mt-3 min-h-[60px] text-sm leading-6 text-[#626B63]">
          {projeto.descricao}
        </p>

        {/* Arrecadação e meta */}
        <div className="mt-6 grid grid-cols-2 gap-4">

          <div>
            <p className="text-xs text-[#777D73]">
              Arrecadado
            </p>

            <p className="mt-1 text-lg font-semibold text-[#203F32] sm:text-xl">
              {formatBRL(projeto.arrecadado)}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#777D73]">
              Meta
            </p>

            <p className="mt-1 text-lg font-semibold text-[#203F32] sm:text-xl">
              {formatBRL(projeto.meta)}
            </p>
          </div>

        </div>

        {/* Barra de progresso */}
        <div
          className="mt-5 h-[7px] overflow-hidden rounded-full bg-[#D9DDD4]"
          role="progressbar"
          aria-label="Meta arrecadada"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentual}
        >
          <div
            className="h-full rounded-full bg-[#43815E] transition-all duration-500"
            style={{ width: `${percentual}%` }}
          />
        </div>

        <p className="mt-2 text-xs text-[#777D73]">
          {percentual}% da meta alcançada
        </p>

        {/* Botão de doação */}
        <Button
          to={`/doacao?projeto=${projeto.id}`}
          variant="sand"
          className="mt-5 h-11 w-full px-4"
        >
          Apoiar esse projeto
        </Button>

      </div>
    </article>
  );
}

export default ProjectCard;
