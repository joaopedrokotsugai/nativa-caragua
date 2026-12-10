import { Link } from "react-router-dom";
import Container from "./Container";
import Logo from "./Logo";
import { MailIcon, PinIcon, ArrowRightIcon } from "./Icons";

const links = [
  { label: "Início", to: "/" },
  { label: "Problemas ambientais", to: "/problemas" },
  { label: "Campanhas", to: "/campanhas" },
  { label: "Projetos", to: "/projetos" },
];
const legal = [
  { label: "Termos e condições", to: "/termos" },
  { label: "Política de privacidade", to: "/privacidade" },
];

function Footer() {
  return (
    <footer className="bg-[#203c30] text-[#f5f6ed]">
      <Container className="max-w-[1360px] pt-14 sm:pt-16">
        <div className="grid gap-10 border-b border-white/20 pb-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo variant="footer" />
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/70">Uma iniciativa de conscientização e mobilização pela preservação ambiental de Caraguatatuba.</p>
          </div>
          <nav aria-label="Links rápidos">
            <h2 className="mb-4 text-xs font-bold tracking-[2px] text-[#d9e9b6]">EXPLORE</h2>
            <ul className="space-y-3">{links.map((item) => <li key={item.to}><Link to={item.to} className="text-sm text-white/80 transition-colors hover:text-[#d9e9b6]">{item.label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Serviços e informações">
            <h2 className="mb-4 text-xs font-bold tracking-[2px] text-[#d9e9b6]">PARTICIPE</h2>
            <ul className="space-y-3">
              <li><Link to="/denuncia" className="text-sm text-white/80 hover:text-[#d9e9b6]">Fazer uma denúncia</Link></li>
              <li><Link to="/doacao" className="text-sm text-white/80 hover:text-[#d9e9b6]">Apoiar um projeto</Link></li>
              {legal.map((item) => <li key={item.to}><Link to={item.to} className="text-sm text-white/80 hover:text-[#d9e9b6]">{item.label}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h2 className="mb-4 text-xs font-bold tracking-[2px] text-[#d9e9b6]">FALE CONOSCO</h2>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2"><MailIcon className="mt-0.5 size-4 shrink-0" /><a href="mailto:contatonativacaragua@gmail.com" className="break-all hover:text-[#d9e9b6]">contatonativacaragua@gmail.com</a></li>
              <li className="flex items-center gap-2"><PinIcon className="size-4 shrink-0" /> Caraguatatuba, SP</li>
              <li><Link to="/contato" className="text-sm text-white/80 hover:text-[#d9e9b6]">Fale conosco</Link></li>
            </ul>
            <Link to="/" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#d9e9b6] hover:text-white">Voltar ao início <ArrowRightIcon className="size-4 -rotate-90" /></Link>
          </div>
        </div>
        <div className="flex flex-col items-start justify-between gap-3 py-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Nativa Caraguá. Todos os direitos reservados.</p>
          <p>Caraguatatuba · Litoral Norte de São Paulo</p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
