import { useEffect, useRef, useState } from "react";
import { useReveal } from "./useReveal";

import grupo1 from "@/assets/site/grupo-1.webp";
import grupo2 from "@/assets/site/grupo-2.webp";
import grupo3 from "@/assets/site/grupo-3.webp";
import kora1 from "@/assets/site/kora-1.webp";
import kora2 from "@/assets/site/kora-2.webp";
import kaylane1 from "@/assets/site/kaylane-1.webp";
import kaylane2 from "@/assets/site/kaylane-2.webp";
import kaylane3 from "@/assets/site/kaylane-3.webp";
import jonathan1 from "@/assets/site/jonathan-1.webp";
import jonathan2 from "@/assets/site/jonathan-2.webp";
import jonathan3 from "@/assets/site/jonathan-3.webp";

type Project = {
  name: string;
  about: string;
  url: string;
  tint: string;
  screens: string[];
};

const PROJECTS: Project[] = [
  {
    name: "Grupo Froese",
    about: "Site institucional do grupo, com logo em 3D e as empresas em um só lugar.",
    url: "https://grupofroese-one.vercel.app/",
    tint: "#B8852F",
    screens: [grupo1, grupo2, grupo3],
  },
  {
    name: "Kora Gestão Inteligente",
    about: "Página de um sistema de gestão: clientes, vendas, caixa e metas.",
    url: "https://www.koragestaointeligente.com.br/",
    tint: "#6E7687",
    screens: [kora1, kora2],
  },
  {
    name: "Kaylane Sales Method",
    about: "Consultoria e treinamento comercial, feita para captar contatos.",
    url: "https://kaylane-sales-method.lovable.app",
    tint: "#8E1F3A",
    screens: [kaylane1, kaylane2, kaylane3],
  },
  {
    name: "Jonathan Veículos",
    about: "Loja de veículos com estoque, financiamento e contato direto pelo WhatsApp.",
    url: "https://www.lojajonathanveiculos.com.br/",
    tint: "#C4101A",
    screens: [jonathan1, jonathan2, jonathan3],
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
          <ul className="mx-work__list">
            {PROJECTS.map((p, i) => (
              <li key={p.name} className={i === active ? "is-active" : ""}>
                <button type="button" onClick={() => go(i)} aria-pressed={i === active}>
                  {p.name}
                </button>
                <div className="mx-work__more">
                  <div>
                    <p>{p.about}</p>
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      Visitar o site
                    </a>
                  </div>
                </div>
                <span className="mx-work__bar">
                  {i === active && (
                    <i
                      style={{ animationDuration: `${DURATION}ms` }}
                      onAnimationEnd={() => go(active + 1)}
                    />
                  )}
                </span>
              </li>
            ))}
          </ul>

          <div
            ref={stage}
            className="mx-stage"
            onPointerMove={tilt}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
            }}
          >
            <div className="mx-screen" key={active}>
              <div
                className="mx-screen__strip"
                style={{ transform: `translateY(-${(frame % project.screens.length) * 100}%)` }}
              >
                {project.screens.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt={i === 0 ? `Site ${project.name}` : ""}
                    width={1200}
                    height={750}
                    loading="lazy"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
