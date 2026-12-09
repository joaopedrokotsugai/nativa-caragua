
import Button from "./Button";
import ImagePlaceholder from "./ImagePlaceholder";
import {
  CalendarIcon,
  CheckIcon,
  PeopleIcon,
  PinIcon,
} from "./Icons";
import { iconePorCategoria } from "../data/campanhas";
import { formatDataHora } from "../lib/text";

function Info({ icon: Icon, children }) {
  return (
    <p className="flex min-w-0 items-center gap-2 text-sm text-[#626B63]">
      <Icon className="size-4 shrink-0 text-[#788D61]" />
      <span className="min-w-0">{children}</span>
    </p>
  );
}

function CampaignCard({ campanha, inscrito, ocupado, onToggle }) {
  const esgotada = campanha.vagas <= 0 && !inscrito;

  return (
    <article className="group flex min-h-[190px] flex-col overflow-hidden border border-[#E5E5DC] bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:flex-row">

      {/* Fotografia */}
      <div className="h-48 w-full shrink-0 overflow-hidden sm:h-auto sm:min-h-[190px] sm:w-40 md:w-48">
        <ImagePlaceholder
          imagem={campanha.imagem}
          tipo={iconePorCategoria[campanha.categoria]}
          alt={campanha.titulo}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Informações */}
      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-5 md:p-6">

        {/* Título e vagas */}
        <div className="flex flex-wrap items-start justify-between gap-3">

          <h3 className="min-w-0 flex-1 font-serif-heading text-xl leading-snug text-[#203F32]">
            {campanha.titulo}
          </h3>

          <span className="shrink-0 rounded-full bg-[#EDF1DF] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#49613D]">
            {esgotada ? "Esgotada" : `${campanha.vagas} vagas`}
          </span>

        </div>

        {/* Detalhes */}
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">

          <Info icon={PinIcon}>
            {campanha.local}
          </Info>

          <Info icon={CalendarIcon}>
            {formatDataHora(campanha.data)}
          </Info>

          <Info icon={PeopleIcon}>
            {esgotada ? "Sem vagas disponíveis" : `${campanha.vagas} vagas disponíveis`}
          </Info>

        </div>

        {/* Ação */}
        <div className="mt-auto flex items-center justify-between border-t border-[#E8E9E3] pt-4 sm:mt-5">

          <span className="text-xs text-[#858B82]">
            {inscrito
              ? "Você está participando desta campanha."
              : esgotada
                ? "Esta campanha está sem vagas."
                : "Participe desta iniciativa ambiental"}
          </span>

          <Button
            variant="deep"
            onClick={() => onToggle(campanha.id)}
            aria-pressed={inscrito}
            disabled={ocupado || esgotada}
            className="shrink-0 rounded-full px-5 py-2 text-xs"
          >
            {inscrito ? (
              <>
                <CheckIcon className="size-4" />
                Inscrito
              </>
            ) : (
              "Participar →"
            )}
          </Button>

        </div>

      </div>
    </article>
  );
}

export default CampaignCard;
