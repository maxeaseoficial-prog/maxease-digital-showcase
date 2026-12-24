/* Ilustrações da página do Google Meu Negócio: o nome colorido, o mapa e o perfil (exemplo fictício). */
import { Clock, Globe, MapPin, Megaphone, Phone, Tag } from "lucide-react";
import { useReveal } from "./useReveal";

const COLORS = ["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335"];

export function GoogleWord() {
  return (
    <b className="gg-word" aria-label="Google">
      {"Google".split("").map((c, i) => (
        <i key={i} aria-hidden="true" style={{ color: COLORS[i] }}>
          {c}
        </i>
      ))}
    </b>
  );
}

function Pin({ x, y, main = false }: { x: number; y: number; main?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={main ? "gg-pin" : ""}>
        <path
          d="M0 0C-4 -13 -17 -19 -17 -33A17 17 0 0 1 17 -33C17 -19 4 -13 0 0Z"
          fill={main ? "#EA4335" : "#9AA0A6"}
          stroke="#fff"
          strokeWidth="1.5"
          transform={main ? "scale(1.5)" : "scale(.72)"}
        />
        <circle cy={main ? -49 : -23.5} r={main ? 9 : 4.5} fill="#fff" />
      </g>
    </g>
  );
}

function Shop() {
  return (
    <svg
      className="gg-photo"
      viewBox="0 0 400 170"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="400" height="170" fill="#BFD9F2" />
      <path d="M0 60L60 36L110 60V170H0ZM290 50L345 28L400 50V170H290Z" fill="#9DB8D4" />
      <rect x="78" y="34" width="244" height="136" fill="#6B3F2A" />
      <rect x="78" y="34" width="244" height="30" fill="#4A2A1B" />
      <text x="200" y="56" textAnchor="middle" fontSize="19" fontWeight="700" fill="#FFE9C9">
        Café Aurora
      </text>
      <rect x="94" y="88" width="92" height="66" fill="#FFD98F" />
      <rect x="252" y="88" width="56" height="66" fill="#FFD98F" />
      <rect x="198" y="88" width="42" height="82" fill="#3A2015" />
      <rect x="203" y="94" width="32" height="50" fill="#FFCF78" />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d={`M${70 + i * 32.5} 64H${102.5 + i * 32.5}V84A16.25 10 0 0 1 ${70 + i * 32.5} 84Z`}
          fill={i % 2 ? "#fff" : "#C8432F"}
        />
      ))}
      <rect y="162" width="400" height="8" fill="#8A93A0" />
      <path
        d="M108 162V146H138V162M118 146V128H128V146"
        fill="none"
        stroke="#3A2015"
        strokeWidth="4"
      />
      <circle cx="268" cy="152" r="13" fill="#4E8F4A" />
      <circle cx="298" cy="150" r="15" fill="#5BA356" />
    </svg>
  );
}

export function GoogleMap() {
  return (
    <div className="gg-map" role="img" aria-label="Exemplo de empresa em destaque no mapa">
      <svg className="gg-map__svg" viewBox="0 0 620 640" preserveAspectRatio="xMidYMid slice">
        <rect width="620" height="640" fill="#F1F3F4" />
        <g fill="#E6E8EB">
          <path d="M40 60H150V150H40ZM180 40H290V130H180ZM330 220H430V300H330ZM60 330H170V420H60ZM460 350H570V440H460ZM210 470H310V560H210ZM470 80H580V170H470Z" />
        </g>
        <path d="M-20 520C90 470 150 560 250 600S420 620 470 700H-20Z" fill="#A9D9FA" />
        <path d="M352 380H440V500L380 520L340 470Z" fill="#BFE6C3" />
        <path d="M30 190H120V290H50Z" fill="#BFE6C3" />
        <g fill="none" stroke="#fff" strokeLinecap="round">
          <path
            strokeWidth="13"
            d="M-20 175L640 205M-20 315L640 325M165 -20L195 660M320 -20L325 660M450 -20L445 660M-20 455L640 450"
          />
          <path
            strokeWidth="8"
            d="M80 -20L95 460M-20 30L640 45M250 180L255 455M540 -20L520 660M320 260L640 262M190 540L640 545"
          />
        </g>
        <path
          d="M-20 640C120 420 260 420 340 325S520 120 660 90"
          fill="none"
          stroke="#F2C94C"
          strokeWidth="21"
        />
        <path
          d="M-20 640C120 420 260 420 340 325S520 120 660 90"
          fill="none"
          stroke="#FEE9A8"
          strokeWidth="16"
        />
        <g fontSize="13" fontWeight="500" fill="#7A8188">
          <text transform="translate(206 230) rotate(87)">Rua das Palmeiras</text>
          <text x="470" y="318">
            Av. Central
          </text>
          <text x="352" y="446" fill="#4E8F5A">
            Praça da Matriz
          </text>
        </g>
        <Pin x={110} y={250} />
        <Pin x={500} y={225} />
        <Pin x={400} y={150} />
        <Pin x={325} y={330} main />
      </svg>
      <div className="gg-search">
        <span>cafeteria perto de mim</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M15.500 15.500L21 21" />
        </svg>
      </div>
      <div className="gg-mini">
        <Shop />
        <div>
          <strong>Café Aurora</strong>
          <p>
            <em>4,9</em> <s>★★★★★</s> Cafeteria
          </p>
          <p>
            <mark>Aberto agora</mark>, fecha às 19h
          </p>
        </div>
      </div>
    </div>
  );
}

/* cada linha tem o seu par do outro lado */
const ROWS = [
  { icon: Tag, good: "Cafeteria, com serviços descritos", bad: "Categoria não definida" },
  { icon: MapPin, good: "Rua das Palmeiras, 120, Centro", bad: "Endereço incompleto" },
  { icon: Clock, good: "Aberto agora, fecha às 19h", bad: "Horário não informado" },
  { icon: Phone, good: "Telefone e WhatsApp para contato", bad: "Sem telefone para contato" },
  { icon: Globe, good: "Site da empresa no perfil", bad: "Nenhum site no perfil" },
  { icon: Megaphone, good: "Novidades publicadas toda semana", bad: "Nenhuma novidade publicada" },
];

function Profile({ good }: { good: boolean }) {
  return (
    <article className={`gg-profile ${good ? "" : "is-bad"}`}>
      <h3>{good ? "Perfil bem configurado" : "Perfil sem configurar"}</h3>
      <div className="gg-card">
        {good ? <Shop /> : <div className="gg-photo gg-photo--none">Nenhuma foto adicionada</div>}
        <div className="gg-card__body">
          <strong>{good ? "Café Aurora" : "cafe aurora"}</strong>
          <p className="gg-stars">
            {good ? (
              <>
                <em>4,9</em> <s>★★★★★</s> 128 avaliações
              </>
            ) : (
              <>
                <s>★★★★★</s> Nenhuma avaliação
              </>
            )}
          </p>
          <ul className="gg-actions" aria-hidden="true">
            {["Rotas", "Ligar", "Site", "Salvar"].map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <ul className="gg-rows">
            {ROWS.map(({ icon: Icon, good: g, bad }) => (
              <li key={g}>
                <Icon aria-hidden="true" />
                {good ? g : bad}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function GoogleCompare() {
  const ref = useReveal<HTMLElement>(0.1);
  return (
    <section ref={ref} className="mx-serv">
      <div className="mx-wrap">
        <h2 className="mx-h2 mx-rise">A mesma empresa, dois perfis diferentes</h2>
        <div className="gg-compare">
          <Profile good={false} />
          <Profile good />
        </div>
        <p className="gg-note">Empresa fictícia, criada só para mostrar a diferença.</p>
      </div>
    </section>
  );
}
