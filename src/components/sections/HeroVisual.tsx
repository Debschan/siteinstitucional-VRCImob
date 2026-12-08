import { FileCheck, MapPin, ShieldCheck } from "lucide-react";

const pins = [
  { x: 168, y: 132, delay: "0s" },
  { x: 312, y: 206, delay: "0.8s" },
  { x: 232, y: 300, delay: "1.6s" },
  { x: 384, y: 330, delay: "2.2s" },
];

/**
 * Elemento visual do hero: mapa abstrato e conectado da região, em SVG
 * (leve, nítido em qualquer resolução e sem custo de imagem).
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]" aria-hidden="true">
      <div className="absolute inset-6 rounded-full bg-gradient-to-br from-brand/40 via-tech/20 to-transparent blur-3xl" />

      <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] shadow-2xl backdrop-blur-sm">
        <svg viewBox="0 0 520 520" className="h-full w-full">
          <defs>
            <linearGradient id="route" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1565C0" />
              <stop offset="100%" stopColor="#00AEEF" />
            </linearGradient>
            <linearGradient id="river" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00AEEF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#1565C0" stopOpacity="0.05" />
            </linearGradient>
            <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.2" fill="#ffffff" opacity="0.12" />
            </pattern>
          </defs>

          <rect width="520" height="520" fill="url(#dots)" />

          {/* Quadras */}
          <g fill="#ffffff" fillOpacity="0.045" stroke="#ffffff" strokeOpacity="0.09">
            <rect x="40" y="48" width="96" height="64" rx="8" />
            <rect x="150" y="48" width="132" height="64" rx="8" />
            <rect x="296" y="48" width="84" height="110" rx="8" />
            <rect x="394" y="48" width="86" height="64" rx="8" />
            <rect x="40" y="128" width="96" height="120" rx="8" />
            <rect x="150" y="160" width="74" height="88" rx="8" />
            <rect x="394" y="128" width="86" height="104" rx="8" />
            <rect x="40" y="264" width="64" height="98" rx="8" />
            <rect x="296" y="248" width="70" height="56" rx="8" />
            <rect x="404" y="384" width="76" height="88" rx="8" />
            <rect x="40" y="378" width="120" height="94" rx="8" />
            <rect x="262" y="372" width="96" height="100" rx="8" />
          </g>

          {/* Rio estilizado */}
          <path
            d="M248 0 C 230 90, 300 140, 270 220 S 170 330, 200 400 S 230 480, 210 520"
            fill="none"
            stroke="url(#river)"
            strokeWidth="26"
            strokeLinecap="round"
          />

          {/* Rota conectando oportunidades */}
          <path
            d="M168 132 C 230 140, 280 170, 312 206 S 250 270, 232 300 S 330 340, 384 330"
            fill="none"
            stroke="url(#route)"
            strokeWidth="2.5"
            strokeDasharray="6 8"
            strokeLinecap="round"
            className="hero-route"
          />

          {pins.map((pin) => (
            <g key={`${pin.x}-${pin.y}`} transform={`translate(${pin.x} ${pin.y})`}>
              <circle r="10" fill="#00AEEF" className="hero-pulse" style={{ animationDelay: pin.delay }} />
              <circle r="7" fill="#0B1F3A" stroke="#00AEEF" strokeWidth="2.5" />
              <circle r="2.5" fill="#ffffff" />
            </g>
          ))}
        </svg>
      </div>

      {/* Cartões flutuantes */}
      <div className="absolute -left-3 top-[18%] flex animate-float items-center gap-3 rounded-2xl border border-white/10 bg-navy/80 px-4 py-3 shadow-xl backdrop-blur-md sm:-left-8">
        <span className="grid size-9 place-items-center rounded-xl bg-tech/15 text-tech">
          <MapPin className="size-4" />
        </span>
        <span className="text-left">
          <span className="block text-xs text-slate-400">Atuação</span>
          <span className="block text-sm font-semibold text-white">Zona Sul · SP</span>
        </span>
      </div>

      <div
        className="absolute -right-3 top-[46%] flex animate-float items-center gap-3 rounded-2xl border border-white/10 bg-navy/80 px-4 py-3 shadow-xl backdrop-blur-md sm:-right-6"
        style={{ animationDelay: "-3s" }}
      >
        <span className="grid size-9 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
          <FileCheck className="size-4" />
        </span>
        <span className="text-left">
          <span className="block text-xs text-slate-400">Documentação</span>
          <span className="block text-sm font-semibold text-white">Verificada</span>
        </span>
      </div>

      <div
        className="absolute bottom-[8%] left-[12%] flex animate-float items-center gap-3 rounded-2xl border border-white/10 bg-white px-4 py-3 shadow-xl"
        style={{ animationDelay: "-5s" }}
      >
        <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand to-tech text-white">
          <ShieldCheck className="size-4" />
        </span>
        <span className="text-left">
          <span className="block text-xs text-muted">Do primeiro contato</span>
          <span className="block text-sm font-semibold text-navy">à entrega das chaves</span>
        </span>
      </div>
    </div>
  );
}
