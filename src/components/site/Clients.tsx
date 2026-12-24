import { useEffect, useState } from "react";
import { useReveal } from "./useReveal";

const logos = import.meta.glob<string>("@/assets/site/cliente-*.webp", {
  eager: true,
  import: "default",
});

const NAMES = [
  "Stella Espaço dos Uniformes",
  "Hotel Aris",
  "Academia Borgo",
  "Venésse Estética",
  "União Restaurante",
  "BMS Life Insurance",
  "Alpha Academia",
  "For Action Academia",
  "Perdun Investimentos Imobiliários",
];
const CLIENTS = NAMES.map((name, i) => ({
  name,
  src: Object.entries(logos).find(([k]) => k.endsWith(`/cliente-${i + 1}.webp`))![1],
}));

function Count({ to }: { to: number }) {
  const ref = useReveal<HTMLSpanElement>(0.6);
  const [n, setN] = useState(to);
  useEffect(() => {
    const el = ref.current!;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / 1600);
          setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref, to]);
  return <span ref={ref}>+{n}</span>;
}

export function Clients() {
  const ref = useReveal<HTMLElement>(0.15);
  return (
    <section id="clientes" ref={ref} className="mx-clients">
      <div className="mx-wrap mx-clients__head">
        <h2 className="mx-h2 mx-rise">Empresas que já confiam na MAXEASE</h2>
        <dl>
          <div>
            <dt>empresas atendidas</dt>
            <dd>
              <Count to={20} />
            </dd>
          </div>
          <div>
            <dt>conteúdos entregues</dt>
            <dd>
              <Count to={1000} />
            </dd>
          </div>
        </dl>
      </div>
      {[CLIENTS.slice(0, 5), CLIENTS.slice(5)].map((row, r) => (
        <div className={`mx-marquee ${r ? "mx-marquee--back" : ""}`} key={r}>
          <ul>
            {[...row, ...row, ...row, ...row].map((c, i) => (
              <li key={i} aria-hidden={i >= row.length}>
                <img src={c.src} alt={c.name} width={240} height={240} loading="lazy" />
                <span>{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
