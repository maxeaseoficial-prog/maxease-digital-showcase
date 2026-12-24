import { Link } from "@tanstack/react-router";
import { useQuoteModal } from "@/components/QuoteModal";
import { useReveal } from "./useReveal";

export function Services() {
  const ref = useReveal<HTMLElement>(0.15);
  const { open } = useQuoteModal();

  return (
    <section id="servicos" ref={ref} className="mx-serv">
      <div className="mx-wrap">
        <h2 className="mx-h2 mx-rise">O que fazemos pela sua empresa</h2>
        <div className="mx-serv__list">
          <Link to="/sites" className="mx-serv__row">
            <h3>Sites profissionais</h3>
            <p>Páginas rápidas, feitas para a sua marca e para transformar visita em contato.</p>
            <span>Ver sites prontos</span>
          </Link>
          <button type="button" onClick={open} className="mx-serv__row">
            <h3>Sistemas personalizados</h3>
            <p>Sistemas sob medida que tiram o trabalho repetido das mãos da sua equipe.</p>
            <span>Pedir um orçamento</span>
          </button>
          <Link to="/google-meu-negocio" className="mx-serv__row">
            <h3>Google Meu Negócio</h3>
            <p>Seu perfil bem cuidado para quem está por perto achar e chamar a sua empresa.</p>
            <span>Ver como funciona</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
