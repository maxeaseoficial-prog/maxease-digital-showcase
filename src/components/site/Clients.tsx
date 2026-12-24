import { useReveal } from "./useReveal";
import aris from "@/assets/site/cliente-aris.webp";
import venesse from "@/assets/site/cliente-venesse.webp";
import perdun from "@/assets/site/cliente-perdun.webp";
import stella from "@/assets/site/cliente-stella.webp";
import bms from "@/assets/site/cliente-bms.webp";
import borgo from "@/assets/site/cliente-borgo.webp";
import foraction from "@/assets/site/cliente-foraction.webp";
import uniao from "@/assets/site/cliente-uniao.webp";
import alpha from "@/assets/site/cliente-alpha.webp";

const CLIENTS = [
  { name: "Hotel Aris", src: aris, w: 220, h: 95 },
  { name: "Venésse Estética", src: venesse, w: 240, h: 86 },
  { name: "Perdun Investimentos Imobiliários", src: perdun, w: 108, h: 112 },
  { name: "Stella Espaço dos Uniformes", src: stella, w: 183, h: 112 },
  { name: "BMS Life Insurance", src: bms, w: 240, h: 77 },
  { name: "Academia Borgo", src: borgo, w: 168, h: 112 },
  { name: "For Action Academia", src: foraction, w: 240, h: 39 },
  { name: "União Restaurante", src: uniao, w: 212, h: 99 },
  { name: "Alpha Academia", src: alpha, w: 78, h: 112 },
];

export function Clients() {
  const ref = useReveal<HTMLElement>(0.15);
  return (
    <section id="clientes" ref={ref} className="mx-clients">
      <div className="mx-wrap mx-clients__head">
        <h2 className="mx-h2 mx-rise">Mais de 1.000 projetos entregues</h2>
        <p>Algumas empresas que confiaram no nosso trabalho.</p>
      </div>
      <div className="mx-marquee">
        <ul>
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <li key={i} aria-hidden={i >= CLIENTS.length}>
              <img src={c.src} alt={c.name} width={c.w} height={c.h} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
