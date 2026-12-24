import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Instagram, Mail, Menu, X, Youtube } from "lucide-react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useQuoteModal } from "@/components/QuoteModal";
import { getGPTAdsConfig } from "@/lib/gpt-ads.functions";
import { useGPTAds, trackGPTAdsEvent } from "@/lib/gpt-ads-tracking";
import { Logo } from "@/components/site/Logo";
import { Mark } from "@/components/site/Mark";
import { Showcase } from "@/components/site/Showcase";
import { Services } from "@/components/site/Services";
import { Clients } from "@/components/site/Clients";
import { useReveal } from "@/components/site/useReveal";
import henrique from "@/assets/site/henrique.webp";

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData({
      queryKey: ["gpt-ads-config"],
      queryFn: () => getGPTAdsConfig(),
    });
    return {};
  },
  head: () => ({
    meta: [
      { title: "Criação de sites e Google Meu Negócio | MAXEASE Digital" },
      {
        name: "description",
        content:
          "Sites profissionais e otimização do Perfil da Empresa no Google para negócios que querem atrair clientes e crescer.",
      },
      { property: "og:title", content: "Criação de sites e Google Meu Negócio | MAXEASE Digital" },
      {
        property: "og:description",
        content:
          "Presença digital completa para empresas: sites profissionais, sistemas e otimização no Google.",
      },
      { property: "og:url", content: "https://www.maxease.com.br/" },
    ],
    links: [{ rel: "canonical", href: "https://www.maxease.com.br/" }],
  }),
  component: Index,
});

/* ---------------- Dados para buscadores e IAs ---------------- */
const SITE = "https://www.maxease.com.br/";
const COMPANY = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}#empresa`,
      name: "MAXEASE Digital",
      url: SITE,
      description:
        "Criação de sites profissionais, sistemas personalizados e otimização do Perfil da Empresa no Google.",
      founder: { "@type": "Person", name: "Henrique Castro" },
      telephone: "+55 42 98837-7640",
      email: "maxeaseoficial@gmail.com",
      areaServed: { "@type": "Country", name: "Brasil" },
      sameAs: ["https://www.instagram.com/max.ease/", "https://www.youtube.com/@MaxEase"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços",
        itemListElement: [
          "Sites profissionais",
          "Sistemas personalizados",
          "Google Meu Negócio",
          "Produção audiovisual",
          "Criativos para campanhas",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}#site`,
      url: SITE,
      name: "MAXEASE Digital",
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE}#empresa` },
    },
  ],
};

/* ---------------- Navbar ---------------- */
type NavLink =
  | { label: string; kind: "hash"; hash: string }
  | { label: string; kind: "route"; to: "/sites" | "/google-meu-negocio" };

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { open: openQuote } = useQuoteModal();
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);
  const { data: gptConfig } = useSuspenseQuery({
    queryKey: ["gpt-ads-config"],
    queryFn: () => getGPTAdsConfig(),
  });
  useGPTAds(gptConfig);

  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;

      const href = target.getAttribute("href") || "";
      if (href.includes("wa.me") || href.includes("api.whatsapp.com")) {
        const section = target.closest("section, header, footer");
        const source = section?.id || section?.tagName.toLowerCase() || "unknown";

        trackGPTAdsEvent("whatsapp_contact", {
          source: source,
          href: href,
        });
      }
    };

    document.addEventListener("click", handleLinkClick);
    return () => document.removeEventListener("click", handleLinkClick);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links: NavLink[] = [
    { label: "Início", kind: "hash", hash: "inicio" },
    { label: "Sites", kind: "route", to: "/sites" },
    { label: "Google", kind: "route", to: "/google-meu-negocio" },
    // { label: "Clientes", kind: "hash", hash: "clientes" },
    { label: "Sobre", kind: "hash", hash: "sobre" },
    { label: "Contato", kind: "hash", hash: "contato" },
  ];

  const linkClass = "text-sm text-white/75 hover:text-white transition-colors relative group";
  const underline = (
    <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand-gradient transition-all duration-300 group-hover:w-full" />
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-4 bg-[#0B0D12]/90 backdrop-blur-md border-b border-white/5" : "py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" hash="inicio" className="flex items-center gap-2 shrink-0 min-w-0">
            <Logo className="h-8 sm:h-11 w-auto text-white" />
          </Link>
          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) =>
              l.kind === "route" ? (
                <Link key={l.to} to={l.to} className={linkClass}>
                  {l.label}
                  {underline}
                </Link>
              ) : (
                <Link key={l.hash} to="/" hash={l.hash} className={linkClass}>
                  {l.label}
                  {underline}
                </Link>
              ),
            )}
          </nav>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openQuote}
              className="mx-nav-cta group relative inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-gradient px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-white whitespace-nowrap shadow-[0_10px_30px_-8px_rgba(30,64,255,0.6)] transition-transform hover:scale-[1.03]"
            >
              <span className="hidden sm:inline">Solicitar orçamento</span>
              <span className="sm:hidden">Orçamento</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-white/85 hover:text-white hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        <div className="lg:hidden overflow-hidden px-1">
          <div
            className={`grid transition-all duration-300 ${
              mobileOpen
                ? "grid-rows-[1fr] opacity-100 mt-2 visible"
                : "grid-rows-[0fr] opacity-0 invisible"
            }`}
          >
            <div className="overflow-hidden">
              <nav className="glass-strong bg-[#171A21]! shadow-elegant rounded-2xl p-3 flex flex-col">
                {links.map((l) => {
                  const cls =
                    "px-4 py-3 rounded-xl text-sm text-white/85 hover:text-white hover:bg-white/10 transition-colors";
                  return l.kind === "route" ? (
                    <Link key={l.to} to={l.to} className={cls} onClick={() => setMobileOpen(false)}>
                      {l.label}
                    </Link>
                  ) : (
                    <Link
                      key={l.hash}
                      to="/"
                      hash={l.hash}
                      className={cls}
                      onClick={() => setMobileOpen(false)}
                    >
                      {l.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---------------- Hero ---------------- */
/* você e a logo acompanham o mouse em profundidades diferentes */
function useHeroMotion() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (!matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) return;
    const mark = el.querySelector(".mx-hero__logo")!;
    const now = [0, 0, 0];
    const goal = [0, 0, 0];
    let raf = 0;
    const step = () => {
      let moving = false;
      now.forEach((v, i) => {
        now[i] = v + (goal[i] - v) * 0.09;
        if (Math.abs(goal[i] - now[i]) > 0.001) moving = true;
      });
      el.style.setProperty("--mx", now[0].toFixed(4));
      el.style.setProperty("--my", now[1].toFixed(4));
      el.style.setProperty("--near", now[2].toFixed(4));
      raf = moving ? requestAnimationFrame(step) : 0;
    };
    const go = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const m = mark.getBoundingClientRect();
      goal[0] = (e.clientX - r.left) / r.width - 0.5;
      goal[1] = (e.clientY - r.top) / r.height - 0.5;
      const d = Math.hypot(e.clientX - m.left - m.width / 2, e.clientY - m.top - m.height / 2);
      goal[2] = Math.max(0, 1 - d / m.width);
      go();
    };
    const leave = () => {
      goal.fill(0);
      go();
    };
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return ref;
}

function Hero() {
  const { open } = useQuoteModal();
  const ref = useHeroMotion();
  return (
    <section id="inicio" ref={ref} className="mx-hero">
      <div className="mx-hero__figure">
        <Mark className="mx-hero__logo" />
        <img
          className="mx-hero__photo"
          src={henrique}
          alt="Henrique Castro, fundador da MAXEASE Digital"
          width={760}
          height={918}
          fetchPriority="high"
        />
      </div>
      <div className="mx-wrap mx-hero__text">
        <h1>
          <span>Criamos experiências </span>
          <span>digitais que fazem </span>
          <span>sua empresa crescer</span>
        </h1>
        <p>
          Sites profissionais e sistemas personalizados desenvolvidos para posicionar marcas e gerar
          resultados reais.
        </p>
        <div className="mx-hero__actions">
          <button type="button" onClick={open} className="mx-btn">
            Solicitar orçamento
            <i />
          </button>
          <a href="#trabalhos" className="mx-link">
            Conhecer projetos
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
function About() {
  const ref = useReveal<HTMLElement>(0.3);
  return (
    <section id="sobre" ref={ref} className="mx-about">
      <div className="mx-wrap mx-about__grid">
        <div>
          <h2 className="mx-h2 mx-rise">
            Unimos criatividade, tecnologia e estratégia em cada entrega.
          </h2>
          <p className="lead">
            A MAXEASE Digital nasceu com um propósito simples: transformar boas ideias em soluções
            digitais que geram resultados.
          </p>
          <p>
            Fundada por Henrique Castro, a empresa une estratégia e design para desenvolver sites de
            alto padrão e fortalecer a presença de empresas no Google.
          </p>
          <p>
            Acreditamos que cada detalhe deve ter um objetivo claro: transmitir credibilidade e
            contribuir para o crescimento das empresas que confiam no nosso trabalho.
          </p>
        </div>
        <Mark outline className="mx-about__mark" />
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */
export function CTA({
  title = "Vamos criar algo incrível para sua empresa?",
  text = "Conte seu projeto. Retornamos com uma proposta sob medida em até 48 horas.",
  action = "Solicitar orçamento",
}: {
  title?: string;
  text?: string;
  action?: string;
}) {
  const { open } = useQuoteModal();
  const ref = useReveal<HTMLElement>(0.3);
  return (
    <section id="contato" ref={ref} className="mx-cta">
      <div className="mx-wrap">
        <h2 className="mx-h2 mx-rise">{title}</h2>
        <p>{text}</p>
        <button type="button" onClick={open} className="mx-btn">
          {action}
          <i />
        </button>
      </div>
    </section>
  );
}

/* usado pela página /sites */
export function Sites() {
  return <Showcase page />;
}

/* ---------------- Footer ---------------- */
export function Footer() {
  return (
    <footer className="relative bg-[#0B0D12] py-24 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-blue/30 blur-[120px] rounded-full" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <Logo className="h-10 w-auto text-white" />
            <p className="mt-8 text-base text-white/60 max-w-sm leading-relaxed">
              Estúdio criativo e tecnológico especializado em interfaces digitais de alto desempenho
              e soluções tecnológicas estratégicas.
            </p>
          </div>
          <div className="md:col-span-3">
            <div className="font-display text-xl text-white mb-8">Navegação</div>
            <ul className="space-y-4 text-sm font-semibold text-white/50">
              <li>
                <Link to="/" hash="inicio" className="hover:text-brand-light transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/sites" className="hover:text-brand-light transition-colors">
                  Sites
                </Link>
              </li>
              <li>
                <Link to="/google-meu-negocio" className="hover:text-brand-light transition-colors">
                  Google Meu Negócio
                </Link>
              </li>
              <li>
                <Link to="/" hash="sobre" className="hover:text-brand-light transition-colors">
                  Sobre
                </Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <div className="font-display text-xl text-white mb-8">Redes Sociais</div>
            <div className="flex items-center gap-6">
              <a
                href="https://www.instagram.com/max.ease/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white/40 hover:text-brand-light transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="https://wa.me/5542988377640"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="text-white/40 hover:text-brand-light transition-colors"
              >
                <svg role="img" viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.15-.174.2-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@MaxEase"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-white/40 hover:text-brand-light transition-colors"
              >
                <Youtube className="h-6 w-6" />
              </a>
              <a
                href="mailto:maxeaseoficial@gmail.com"
                aria-label="Email"
                className="text-white/40 hover:text-brand-light transition-colors"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col sm:flex-row justify-between gap-4 text-xs font-bold uppercase tracking-widest text-white/20">
          <div>© {new Date().getFullYear()} MAXEASE Digital.</div>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Page ---------------- */
function Index() {
  return (
    <div className="relative min-h-screen bg-white selection:bg-brand-blue/20">
      <Navbar />
      <main>
        <Hero />
        <Showcase />
        <Services />
        <Clients />
        <About />
        <CTA />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COMPANY) }}
      />
    </div>
  );
}
