/* O símbolo da MAXEASE: a malha de construção aparece, o contorno se desenha e a forma se preenche. */
import { MARK_ARROW, MARK_BAR } from "./Logo";

/* linhas nos dois ângulos do próprio símbolo */
const GRID = Array.from({ length: 9 }, (_, i) => i - 4);

export function Mark({
  className = "",
  outline = false,
}: {
  className?: string;
  outline?: boolean;
}) {
  return (
    <svg
      className={`mx-mark ${outline ? "mx-mark--outline" : ""} ${className}`}
      viewBox="76 -42 482 484"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="mx-silver"
          gradientUnits="userSpaceOnUse"
          x1="230"
          y1="40"
          x2="330"
          y2="385"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset=".4" stopColor="#F4F5F9" />
          <stop offset="1" stopColor="#7F8696" />
        </linearGradient>
        <radialGradient id="mx-fade" gradientUnits="userSpaceOnUse" cx="317" cy="200" r="240">
          <stop offset=".45" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id="mx-grid-mask" maskUnits="userSpaceOnUse" x="76" y="-42" width="482" height="484">
          <rect x="76" y="-42" width="482" height="484" fill="url(#mx-fade)" />
        </mask>
      </defs>
      <g className="mx-mark__grid" mask="url(#mx-grid-mask)">
        {GRID.map((i) => (
          <g key={i} style={{ "--i": Math.abs(i) } as React.CSSProperties}>
            <path pathLength={1} d={`M57 ${50 + i * 62}L577 ${350 + i * 62}`} />
            <path pathLength={1} d={`M${242 + i * 62} -60L${392 + i * 62} 460`} />
          </g>
        ))}
      </g>
      <path className="mx-mark__shape" pathLength={1} d={MARK_BAR} />
      <path className="mx-mark__shape" pathLength={1} d={MARK_ARROW} />
    </svg>
  );
}
