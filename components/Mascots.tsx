"use client";

/**
 * The Night Crew: four ORIGINAL animatronic mascots made for this portfolio.
 *   STATIC – a CRT-headed service robot
 *   NOX    – a mechanical owl
 *   CROAK  – an iron toad
 *   INKY   – an octopus animatronic
 * Each is a pure SVG (head + shoulders, cut at the bottom so it can "peek" up
 * from the edge of the screen). `lit` switches the eyes on.
 */

import React from "react";

export type MascotId = "static" | "nox" | "croak" | "inky";

type MascotProps = { lit?: boolean; className?: string };

const Rivet = ({ x, y }: { x: number; y: number }) => (
  <circle cx={x} cy={y} r={2.2} fill="#a1a1aa" stroke="#27272a" strokeWidth={0.8} />
);

/** Dirt stains clipped to the mascot's own silhouette, plus hairline cracks.
 *  Applied as `filter="url(#<id>Grime)"` on the group wrapping each mascot. */
const Grime = ({ id, cracks = [] as string[] }: { id: string; cracks?: string[] }) => (
  <>
    <defs>
      <filter id={`${id}Grime`} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed={id.length * 7 + 3} result="noise" />
        <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.05  0 0 0 0 0.03  0 0 0 0 0.02  0 0 0 2.2 -1.0" result="stain" />
        <feComposite in="stain" in2="SourceAlpha" operator="in" result="stainIn" />
        <feMerge>
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="stainIn" />
        </feMerge>
      </filter>
    </defs>
    {cracks.map((d, i) => (
      <path key={i} d={d} fill="none" stroke="#0a0a0a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
    ))}
  </>
);

/* ---------- STATIC: CRT-headed service robot ---------- */
export function StaticBot({ lit = false, className = "" }: MascotProps) {
  const eye = lit ? "#67e8f9" : "#0e3b3a";
  return (
    <svg viewBox="0 0 200 210" className={className} aria-hidden="true">
      <g filter="url(#stGrime)">
      <defs>
        <linearGradient id="stHead" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#71717a" />
          <stop offset="100%" stopColor="#3f3f46" />
        </linearGradient>
        <pattern id="stScan" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="1" fill="#000" />
        </pattern>
        <radialGradient id="stScreen" cx="50%" cy="45%" r="70%">
          <stop offset="0%" stopColor={lit ? "#0b3b3c" : "#061614"} />
          <stop offset="100%" stopColor="#020807" />
        </radialGradient>
      </defs>
      {/* antennae */}
      <line x1="72" y1="44" x2="50" y2="12" stroke="#52525b" strokeWidth="4" strokeLinecap="round" />
      <line x1="128" y1="44" x2="152" y2="10" stroke="#52525b" strokeWidth="4" strokeLinecap="round" />
      <circle cx="50" cy="11" r="6" fill={lit ? "#fb923c" : "#7c2d12"} />
      <circle cx="152" cy="9" r="6" fill={lit ? "#fb923c" : "#7c2d12"} />
      {/* shoulders + accordion neck */}
      <rect x="22" y="168" width="156" height="60" rx="16" fill="#27272a" stroke="#18181b" strokeWidth="2" />
      <rect x="36" y="176" width="40" height="10" rx="3" fill="#3f3f46" />
      <rect x="124" y="176" width="40" height="10" rx="3" fill="#3f3f46" />
      {[148, 156, 164].map((y) => (
        <rect key={y} x="84" y={y} width="32" height="7" rx="2" fill="#52525b" stroke="#18181b" />
      ))}
      {/* head */}
      <rect x="22" y="40" width="156" height="110" rx="20" fill="url(#stHead)" stroke="#18181b" strokeWidth="3" />
      <rect x="36" y="52" width="112" height="86" rx="16" fill="#18181b" />
      <rect x="41" y="57" width="102" height="76" rx="13" fill="url(#stScreen)" />
      {/* screen face */}
      <g style={{ filter: lit ? "drop-shadow(0 0 6px #22d3ee)" : undefined }}>
        <rect x="60" y="76" width="18" height="18" fill={eye} className={lit ? "eye-flicker" : undefined} />
        <rect x="106" y="76" width="18" height="18" fill={eye} className={lit ? "eye-flicker" : undefined} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={62 + i * 9} y={i === 0 || i === 6 ? 108 : 114} width="7" height="6" fill={eye} opacity={lit ? 0.9 : 0.5} />
        ))}
      </g>
      {/* scanlines on screen */}
      <rect x="41" y="57" width="102" height="76" rx="13" fill="url(#stScan)" opacity="0.35" />
      {/* knobs + speaker */}
      <circle cx="162" cy="70" r="6" fill="#a1a1aa" stroke="#18181b" strokeWidth="2" />
      <circle cx="162" cy="92" r="6" fill="#a1a1aa" stroke="#18181b" strokeWidth="2" />
      {[112, 118, 124, 130].map((y) => (
        <line key={y} x1="155" y1={y} x2="170" y2={y} stroke="#18181b" strokeWidth="2" />
      ))}
      <Rivet x={30} y={48} />
      <Rivet x={170} y={48} />
      <Rivet x={30} y={142} />
      <Rivet x={170} y={142} />
      <Grime id="st" cracks={["M120 58 L112 74 L122 84 L114 100", "M112 74 L100 70"]} />
      </g>
    </svg>
  );
}

/* ---------- NOX: mechanical owl ---------- */
export function NoxOwl({ lit = false, className = "" }: MascotProps) {
  const iris = lit ? "#fbbf24" : "#3f2a06";
  return (
    <svg viewBox="0 0 200 210" className={className} aria-hidden="true">
      <g filter="url(#nxGrime)">
      <defs>
        <radialGradient id="nxHead" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#334155" />
        </radialGradient>
      </defs>
      {/* body with folded wings */}
      <path d="M26 230 C26 170 60 150 100 150 C140 150 174 170 174 230 Z" fill="#334155" stroke="#0f172a" strokeWidth="3" />
      <path d="M26 230 C30 186 46 168 70 160 L58 230 Z" fill="#1e293b" />
      <path d="M174 230 C170 186 154 168 130 160 L142 230 Z" fill="#1e293b" />
      {[172, 186, 200].map((y) => (
        <path key={y} d={`M84 ${y} L100 ${y + 9} L116 ${y}`} fill="none" stroke="#94a3b8" strokeWidth="2.5" opacity="0.5" />
      ))}
      {/* ear tufts */}
      <path d="M44 56 L30 14 L76 40 Z" fill="#334155" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
      <path d="M156 56 L170 14 L124 40 Z" fill="#334155" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
      {/* head */}
      <ellipse cx="100" cy="96" rx="80" ry="66" fill="url(#nxHead)" stroke="#0f172a" strokeWidth="3" />
      {/* facial discs */}
      <circle cx="66" cy="98" r="34" fill="#cbd5e1" opacity="0.9" />
      <circle cx="134" cy="98" r="34" fill="#cbd5e1" opacity="0.9" />
      <circle cx="66" cy="98" r="34" fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="3 5" />
      <circle cx="134" cy="98" r="34" fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="3 5" />
      {/* eyes */}
      <circle cx="66" cy="98" r="21" fill="#0f172a" />
      <circle cx="134" cy="98" r="21" fill="#0f172a" />
      <g style={{ filter: lit ? "drop-shadow(0 0 8px #f59e0b)" : undefined }} className={lit ? "eye-flicker" : undefined}>
        <circle cx="66" cy="98" r="14" fill={iris} />
        <circle cx="134" cy="98" r="14" fill={iris} />
      </g>
      <circle cx="66" cy="98" r="5" fill="#000" />
      <circle cx="134" cy="98" r="5" fill="#000" />
      {/* heavy brow plates */}
      <path d="M30 70 L92 84 L90 74 L34 60 Z" fill="#1e293b" />
      <path d="M170 70 L108 84 L110 74 L166 60 Z" fill="#1e293b" />
      {/* beak on a hinge */}
      <path d="M90 112 L110 112 L100 134 Z" fill="#b45309" stroke="#451a03" strokeWidth="2" strokeLinejoin="round" />
      <line x1="100" y1="134" x2="100" y2="160" stroke="#0f172a" strokeWidth="2" opacity="0.6" />
      <Rivet x={88} y={112} />
      <Rivet x={112} y={112} />
      <Grime id="nx" cracks={["M150 70 L140 86 L148 96", "M48 130 L60 124 L56 114"]} />
      </g>
    </svg>
  );
}

/* ---------- CROAK: iron toad ---------- */
export function CroakToad({ lit = false, className = "" }: MascotProps) {
  const eye = lit ? "#f87171" : "#3b0a0a";
  return (
    <svg viewBox="0 0 200 210" className={className} aria-hidden="true">
      <g filter="url(#crGrime)">
      <defs>
        <radialGradient id="crHead" cx="50%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#5b7a45" />
          <stop offset="100%" stopColor="#2c3f22" />
        </radialGradient>
      </defs>
      {/* shoulders */}
      <path d="M8 230 C14 186 50 170 100 170 C150 170 186 186 192 230 Z" fill="#2c3f22" stroke="#111a0c" strokeWidth="3" />
      {/* eye domes */}
      <circle cx="54" cy="70" r="30" fill="#4d6b3c" stroke="#111a0c" strokeWidth="3" />
      <circle cx="146" cy="70" r="30" fill="#4d6b3c" stroke="#111a0c" strokeWidth="3" />
      {/* head */}
      <ellipse cx="100" cy="122" rx="92" ry="56" fill="url(#crHead)" stroke="#111a0c" strokeWidth="3" />
      {/* throat */}
      <ellipse cx="100" cy="166" rx="56" ry="16" fill="#a3b18a" opacity="0.75" />
      {/* spots */}
      {[
        [40, 112, 7],
        [70, 100, 5],
        [150, 108, 8],
        [128, 96, 4],
        [168, 132, 5],
        [30, 138, 4],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#22311a" opacity="0.7" />
      ))}
      {/* eyes */}
      <ellipse cx="54" cy="70" rx="18" ry="14" fill="#0c0a09" />
      <ellipse cx="146" cy="70" rx="18" ry="14" fill="#0c0a09" />
      <g style={{ filter: lit ? "drop-shadow(0 0 8px #ef4444)" : undefined }} className={lit ? "eye-flicker" : undefined}>
        <ellipse cx="54" cy="70" rx="13" ry="10" fill={eye} />
        <ellipse cx="146" cy="70" rx="13" ry="10" fill={eye} />
      </g>
      <rect x="45" y="68" width="18" height="4" rx="2" fill="#000" />
      <rect x="137" y="68" width="18" height="4" rx="2" fill="#000" />
      {/* eyelid plates */}
      <path d="M30 62 Q54 46 78 62 L78 56 Q54 38 30 56 Z" fill="#2c3f22" />
      <path d="M122 62 Q146 46 170 62 L170 56 Q146 38 122 56 Z" fill="#2c3f22" />
      {/* the enormous mouth seam with jaw hinges */}
      <path d="M18 132 Q100 168 182 132" fill="none" stroke="#111a0c" strokeWidth="5" strokeLinecap="round" />
      {Array.from({ length: 11 }, (_, i) => {
        const t = (i + 1) / 12;
        const x = (1 - t) * (1 - t) * 18 + 2 * (1 - t) * t * 100 + t * t * 182;
        const y = (1 - t) * (1 - t) * 132 + 2 * (1 - t) * t * 168 + t * t * 132;
        return <path key={i} d={`M${x - 4} ${y - 2} L${x} ${y + 7} L${x + 4} ${y - 2} Z`} fill="#d6d3d1" stroke="#44403c" strokeWidth="0.8" />;
      })}
      <circle cx="18" cy="132" r="7" fill="#a1a1aa" stroke="#27272a" strokeWidth="2" />
      <circle cx="182" cy="132" r="7" fill="#a1a1aa" stroke="#27272a" strokeWidth="2" />
      {/* nostrils */}
      <circle cx="90" cy="116" r="2.5" fill="#111a0c" />
      <circle cx="110" cy="116" r="2.5" fill="#111a0c" />
      <Grime id="cr" cracks={["M150 104 L162 116 L156 126", "M44 96 L36 110"]} />
      </g>
    </svg>
  );
}

/* ---------- INKY: octopus animatronic ---------- */
export function InkyOcto({ lit = false, className = "" }: MascotProps) {
  const iris = lit ? "#a5f3fc" : "#164e63";
  return (
    <svg viewBox="0 0 200 210" className={className} aria-hidden="true">
      <g filter="url(#ikGrime)">
      <defs>
        <radialGradient id="ikHead" cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#9d4aa8" />
          <stop offset="100%" stopColor="#4a1a52" />
        </radialGradient>
      </defs>
      {/* tentacles */}
      {[
        "M48 150 C20 170 18 200 40 230",
        "M76 158 C66 186 80 206 70 232",
        "M124 158 C134 186 120 206 130 232",
        "M152 150 C180 170 182 200 160 230",
      ].map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#2a0d30" strokeWidth="24" strokeLinecap="round" />
          <path d={d} fill="none" stroke="#5b2163" strokeWidth="18" strokeLinecap="round" />
          <path d={d} fill="none" stroke="#e9d5ff" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 11" opacity="0.6" />
        </g>
      ))}
      {/* mantle */}
      <path d="M30 150 C22 70 60 22 100 22 C140 22 178 70 170 150 C150 166 50 166 30 150 Z" fill="url(#ikHead)" stroke="#2a0d30" strokeWidth="3" />
      {/* panel seam + rivets */}
      <path d="M40 76 Q100 60 160 76" fill="none" stroke="#2a0d30" strokeWidth="2.5" opacity="0.7" />
      {[52, 76, 100, 124, 148].map((x, i) => (
        <Rivet key={x} x={x} y={i === 2 ? 66 : i % 4 === 0 ? 74 : 69} />
      ))}
      {/* eyes */}
      <ellipse cx="72" cy="114" rx="23" ry="21" fill="#1a0620" stroke="#2a0d30" strokeWidth="2" />
      <ellipse cx="128" cy="114" rx="23" ry="21" fill="#1a0620" stroke="#2a0d30" strokeWidth="2" />
      <g style={{ filter: lit ? "drop-shadow(0 0 8px #22d3ee)" : undefined }} className={lit ? "eye-flicker" : undefined}>
        <circle cx="72" cy="116" r="13" fill={iris} />
        <circle cx="128" cy="116" r="13" fill={iris} />
      </g>
      <rect x="67" y="108" width="10" height="16" rx="5" fill="#000" />
      <rect x="123" y="108" width="10" height="16" rx="5" fill="#000" />
      {/* droopy lids */}
      <path d="M48 104 Q72 86 96 104 L96 98 Q72 80 48 98 Z" fill="#4a1a52" />
      <path d="M104 104 Q128 86 152 104 L152 98 Q128 80 104 98 Z" fill="#4a1a52" />
      {/* highlight */}
      <ellipse cx="72" cy="46" rx="18" ry="9" fill="#fff" opacity="0.08" transform="rotate(-20 72 46)" />
      <Grime id="ik" cracks={["M132 36 L124 52 L134 62 L126 76", "M60 140 L70 132"]} />
      </g>
    </svg>
  );
}

export const MASCOTS: Record<MascotId, { name: string; Component: (p: MascotProps) => React.JSX.Element; glow: string }> = {
  static: { name: "STATIC", Component: StaticBot, glow: "rgba(103,232,249,0.35)" },
  nox: { name: "NOX", Component: NoxOwl, glow: "rgba(251,191,36,0.35)" },
  croak: { name: "CROAK", Component: CroakToad, glow: "rgba(248,113,113,0.35)" },
  inky: { name: "INKY", Component: InkyOcto, glow: "rgba(165,243,252,0.35)" },
};
