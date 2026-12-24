import { Link } from "@tanstack/react-router";
import { useQuoteModal } from "@/components/QuoteModal";
import { useReveal } from "./useReveal";

/* Cada serviço é mostrado funcionando, no lugar de um ícone. */
function DemoSite() {
  return (
    <div className="demo demo-site" aria-hidden="true">
      <div className="demo-bar">
        <i />
        <i />
        <i />
      </div>
      <b className="d1" />
      <b className="d2" />
      <b className="d3" />
      <b className="d4" />
      <span className="d5">
        <em />
        <em />
        <em />
      </span>
      <svg className="demo-cursor" viewBox="0 0 24 24">
        <path d="M4 2l15 11-7 1-3 7z" />
      </svg>
    </div>
  );
}

function DemoSystem() {
  return (
    <div className="demo demo-system" aria-hidden="true">
      <div className="demo-chart">
        {[38, 56, 47, 72, 64, 88, 100].map((h, i) => (
          <i key={i} style={{ "--h": `${h}%`, "--i": i } as React.CSSProperties} />
        ))}
      </div>
      {["Pedido recebido", "Estoque atualizado", "Cliente avisado"].map((t, i) => (
        <div className="demo-row" key={t} style={{ "--i": i } as React.CSSProperties}>
          <s />
          {t}
        </div>
      ))}
    </div>
  );
}

function DemoGoogle() {
  return (
    <div className="demo demo-google" aria-hidden="true">
      <div className="demo-search">
        <span>sua empresa perto de mim</span>
      </div>
      <div className="demo-map">
        <svg viewBox="0 0 300 110" preserveAspectRatio="xMidYMid slice">
          <path d="M-10 80L90 62L170 92L310 40M60 -10L95 62L80 130M200 -10L170 92L215 130M-10 25L120 18L310 75" />
        </svg>
        <span className="demo-pin" />
      </div>
      <div className="demo-card">
        <strong>Sua empresa</strong>
        <small>Aberto agora</small>
        <div>
          <em>Ligar</em>
          <em>Rota</em>
          <em>Site</em>
        </div>
      </div>
    </div>
  );
}

export function Services() {
  const ref = useReveal<HTMLElement>(0.15);
  const { open } = useQuoteModal();

  return (
    <section id="servicos" ref={ref} className="mx-serv">
      <div className="mx-wrap">
        <h2 className="mx-h2 mx-rise">O que fazemos pela sua empresa</h2>
        <div className="mx-serv__grid">
          <article className="mx-serv__item">
            <DemoSite />
            <h3>Sites profissionais</h3>
            <p>Páginas rápidas, feitas para a sua marca e para transformar visita em contato.</p>
            <Link to="/sites">Ver sites prontos</Link>
          </article>
          <article className="mx-serv__item">
            <DemoSystem />
            <h3>Sistemas personalizados</h3>
            <p>Sistemas sob medida que tiram o trabalho repetido das mãos da sua equipe.</p>
            <button type="button" onClick={open}>
              Pedir um orçamento
            </button>
          </article>
          <article className="mx-serv__item">
            <DemoGoogle />
            <h3>Google Meu Negócio</h3>
            <p>Seu perfil bem cuidado para quem está por perto achar e chamar a sua empresa.</p>
            <Link to="/google-meu-negocio">Ver como funciona</Link>
          </article>
        </div>
      </div>
    </section>
  );
}
