import { useEffect, useRef, useState } from "react";
import { useReveal } from "./useReveal";

import grupo1 from "@/assets/site/grupo-1.webp";
import grupo2 from "@/assets/site/grupo-2.webp";
import grupo3 from "@/assets/site/grupo-3.webp";
import grupoM from "@/assets/site/grupo-m.webp";
import kora1 from "@/assets/site/kora-1.webp";
import kora2 from "@/assets/site/kora-2.webp";
import koraM from "@/assets/site/kora-m.webp";
import kaylane1 from "@/assets/site/kaylane-1.webp";
import kaylane2 from "@/assets/site/kaylane-2.webp";
import kaylane3 from "@/assets/site/kaylane-3.webp";
import kaylaneM from "@/assets/site/kaylane-m.webp";
import jonathanM from "@/assets/site/jonathan-m.webp";

type Project = {
  name: string;
  about: string;
  url: string;
  tint: string;
  mobile: string;
  desktop: string[];
};

const PROJECTS: Project[] = [
  {
    name: "Grupo Froese",
    about: "Site institucional do grupo, com logo em 3D e as empresas em um só lugar.",
    url: "https://grupofroese-one.vercel.app/",
    tint: "#B8852F",
    mobile: grupoM,
    desktop: [grupo1, grupo2, grupo3],
  },
  {
    name: "Jonathan Veículos",
    about: "Loja de veículos com estoque, financiamento e contato direto pelo WhatsApp.",
    url: "https://www.lojajonathanveiculos.com.br/",
    tint: "#C4101A",
    mobile: jonathanM,
    desktop: [],
  },
  {
    name: "Kora Gestão Inteligente",
    about: "Página de um sistema de gestão: clientes, vendas, caixa e metas.",
    url: "https://www.koragestaointeligente.com.br/",
    tint: "#6E7687",
    mobile: koraM,
    desktop: [kora1, kora2],
  },
  {
    name: "Kaylane Sales Method",
    about: "Consultoria e treinamento comercial, feita para captar contatos.",
    url: "https://kaylane-sales-method.lovable.app",
    tint: "#8E1F3A",
    mobile: kaylaneM,
    desktop: [kaylane1, kaylane2, kaylane3],
  },
];

const DURATION = 7000;

export function Showcase({ page = false }: { page?: boolean }) {
  const [active, setActive] = useState(0);
  const [frame, setFrame] = useState(0);
  const [paused, setPaused] = useState(false);
  const section = useReveal<HTMLElement>(0.2);
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef(0);
  const project = PROJECTS[active];
  const Title = page ? "h1" : "h2";

  const go = (i: number) => {
    setActive((i + PROJECTS.length) % PROJECTS.length);
    setFrame(0);
  };

  useEffect(() => {
    const id = setInterval(() => {
      if (section.current?.classList.contains("live")) setFrame((f) => f + 1);
    }, 2300);
    return () => clearInterval(id);
  }, [section]);

  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = stage.current!.getBoundingClientRect();
    stage.current!.style.setProperty("--tx", String((e.clientX - r.left) / r.width - 0.5));
    stage.current!.style.setProperty("--ty", String((e.clientY - r.top) / r.height - 0.5));
  };

  return (
    <section
      id="trabalhos"
      ref={section}
      className={`mx-work ${page ? "mx-work--page" : ""} ${paused ? "paused" : ""}`}
      style={{ "--tint": project.tint } as React.CSSProperties}
    >
      <div className="mx-wrap">
        <Title className="mx-h2 mx-rise">Sites que já estão no ar.</Title>

        <div
          className="mx-work__grid"
          onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
          onPointerLeave={() => setPaused(false)}
        >
          <div className="mx-work__info">
            <div className="mx-work__text" key={active}>
              <h3>{project.name}</h3>
              <p>{project.about}</p>
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="mx-btn">
                Visitar o site
                <i />
              </a>
            </div>
            <div className="mx-picker">
              <button
                type="button"
                className="mx-picker__arrow"
                onClick={() => go(active - 1)}
                aria-label="Projeto anterior"
              />
              <ul>
                {PROJECTS.map((p, i) => (
                  <li key={p.name}>
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-pressed={i === active}
                      aria-label={p.name}
                      title={p.name}
                    >
                      <img src={p.mobile} alt="" width={420} height={909} loading="lazy" />
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mx-picker__arrow mx-picker__arrow--next"
                onClick={() => go(active + 1)}
                aria-label="Próximo projeto"
              />
            </div>
            <span className="mx-work__bar">
              <i
                key={active}
                style={{ animationDuration: `${DURATION}ms` }}
                onAnimationEnd={() => go(active + 1)}
              />
            </span>
          </div>

          <div
            ref={stage}
            className={`mx-stage ${project.desktop.length ? "" : "mx-stage--phone"}`}
            onPointerMove={tilt}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
            }}
          >
            {project.desktop.length > 0 && (
              <div className="mx-browser" key={`d${active}`}>
                <div className="mx-browser__bar">
                  <i />
                  <i />
                  <i />
                  <span>{new URL(project.url).host.replace("www.", "")}</span>
                </div>
                <div className="mx-browser__view">
                  <div
                    className="mx-browser__strip"
                    style={{ transform: `translateY(-${(frame % project.desktop.length) * 100}%)` }}
                  >
                    {project.desktop.map((src, i) => (
                      <img
                        key={src}
                        src={src}
                        alt={i === 0 ? `Site ${project.name} no computador` : ""}
                        width={1200}
                        height={750}
                        loading="lazy"
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div className="mx-phone" key={`m${active}`}>
              <img
                src={project.mobile}
                alt={`Site ${project.name} no celular`}
                width={420}
                height={909}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
