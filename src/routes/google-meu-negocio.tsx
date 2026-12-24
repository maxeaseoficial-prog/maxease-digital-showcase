import { createFileRoute } from "@tanstack/react-router";
import { Navbar, Footer, CTA } from "./index";
import { useQuoteModal } from "@/components/QuoteModal";
import { useReveal } from "@/components/site/useReveal";
import { GoogleCompare, GoogleMap, GoogleWord } from "@/components/site/GoogleDemo";

const pageUrl = "https://www.maxease.com.br/google-meu-negocio";

export const Route = createFileRoute("/google-meu-negocio")({
  head: () => ({
    meta: [
      { title: "Google Meu Negócio para empresas | MAXEASE Digital" },
      {
        name: "description",
        content:
          "Otimização do Perfil da Empresa no Google para aumentar sua visibilidade local, gerar contatos e conquistar mais avaliações.",
      },
      { property: "og:title", content: "Google Meu Negócio para empresas | MAXEASE Digital" },
      {
        property: "og:description",
        content:
          "Faça sua empresa aparecer melhor no Google e no Maps para clientes da sua região.",
      },
      { property: "og:url", content: pageUrl },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
  }),
  component: GoogleBusinessPage,
});

const benefits = [
  {
    title: "Mais visibilidade local",
    description:
      "Estruturamos o perfil para aumentar suas chances de aparecer nas buscas e no Google Maps.",
  },
  {
    title: "Mais confiança",
    description:
      "Organizamos informações, imagens e avaliações para transmitir credibilidade desde o primeiro contato.",
  },
  {
    title: "Mais oportunidades",
    description:
      "Facilitamos ligações, mensagens, rotas e visitas ao site para transformar pesquisas em contatos reais.",
  },
  {
    title: "Decisões com dados",
    description:
      "Acompanhamos os principais indicadores para entender como as pessoas encontram e acionam sua empresa.",
  },
];

const deliverables = [
  "Revisão e otimização completa do perfil",
  "Categorias, serviços e descrição estratégica",
  "Padronização de telefone, site e horário",
  "Orientação para fotos, publicações e avaliações",
  "Análise de concorrentes e oportunidades locais",
  "Acompanhamento dos resultados do perfil",
];

const faqs = [
  {
    question: "O que é Google Meu Negócio?",
    answer:
      "É o antigo nome do Perfil da Empresa no Google, a ficha que pode aparecer na Pesquisa e no Google Maps com telefone, endereço, horário, avaliações e outros dados do negócio.",
  },
  {
    question: "Esse serviço garante a primeira posição?",
    answer:
      "Nenhuma empresa pode garantir uma posição específica. A otimização melhora a qualidade e a relevância do perfil, mas o Google também considera proximidade, concorrência e outros sinais.",
  },
  {
    question: "A MAXEASE também cria o site da empresa?",
    answer:
      "Sim. Podemos unir um site profissional ao perfil do Google para construir uma presença digital mais completa e aumentar as oportunidades de contato.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Otimização do Perfil da Empresa no Google",
      serviceType: "Gestão e otimização do Google Meu Negócio",
      provider: {
        "@type": "ProfessionalService",
        name: "MAXEASE Digital",
        url: "https://www.maxease.com.br/",
        telephone: "+55 42 98837-7640",
        email: "maxeaseoficial@gmail.com",
      },
      areaServed: { "@type": "Country", name: "Brasil" },
      url: pageUrl,
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

function GoogleBusinessPage() {
  const { open } = useQuoteModal();
  const list = useReveal<HTMLElement>(0.15);
  const gains = useReveal<HTMLElement>(0.15);
  const doubts = useReveal<HTMLElement>(0.15);

  return (
    <div className="min-h-screen bg-[#0B0D12] text-white selection:bg-brand-blue/30">
      <Navbar />
      <main>
        <section className="mx-hero mx-hero--page">
          <div className="mx-wrap mx-gmn">
            <div className="mx-gmn__text">
              <h1>
                <span>Sua empresa mais </span>
                <span>
                  visível no <GoogleWord />{" "}
                </span>
                <span>e no Maps</span>
              </h1>
              <p>
                Otimizamos o Perfil da Empresa no Google para ajudar negócios a serem encontrados,
                transmitir confiança e gerar mais contatos de clientes da região.
              </p>
              <div className="mx-hero__actions">
                <button type="button" onClick={open} className="mx-btn">
                  Quero melhorar meu perfil
                  <i />
                </button>
              </div>
            </div>
            <GoogleMap />
          </div>
        </section>

        <GoogleCompare />

        <section ref={list} className="mx-about">
          <div className="mx-wrap">
            <h2 className="mx-h2 mx-rise">O que fazemos no seu perfil</h2>
            <ul className="mx-gmn__list">
              {deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section ref={gains} className="mx-serv">
          <div className="mx-wrap">
            <h2 className="mx-h2 mx-rise">Transforme pesquisas locais em novos contatos</h2>
            <div className="mx-gains">
              {benefits.map(({ title, description }) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section ref={doubts} className="mx-about">
          <div className="mx-wrap mx-faq">
            <h2 className="mx-h2 mx-rise">Dúvidas frequentes</h2>
            <div>
              {faqs.map((faq, i) => (
                <details key={faq.question} open={i === 0}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <CTA
          title="Pronto para fortalecer sua presença no Google?"
          text="Fale com a MAXEASE e receba uma análise do perfil da sua empresa."
          action="Solicitar análise"
        />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </div>
  );
}
