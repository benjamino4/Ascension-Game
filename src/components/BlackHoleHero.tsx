import React from 'react';
import {
  BLACK_HOLE_VORTEX_STREAMS,
  SYSTEM_PARTICLES,
  type PlayerState,
} from '../gameState';

interface BlackHoleHeroProps {
  player: PlayerState;
  onEnterScenario: () => void;
}

// Solid crescent lensing polygons (zero strokeDasharray, rich tapered thickness)
function buildTaperedCrescentArc(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  startDeg: number,
  endDeg: number,
  maxThickness: number,
): string {
  const steps = 16;
  const outerPts: string[] = [];
  const innerPts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const rad = ((startDeg + (endDeg - startDeg) * t) * Math.PI) / 180;
    const taper = Math.sin(t * Math.PI);
    const th = maxThickness * taper;
    const ox = cx + Math.cos(rad) * (rx + th * 0.5);
    const oy = cy + Math.sin(rad) * (ry + th * 0.5);
    const ix = cx + Math.cos(rad) * (rx - th * 0.5);
    const iy = cy + Math.sin(rad) * (ry - th * 0.5);
    outerPts.push(`${ox.toFixed(1)},${oy.toFixed(1)}`);
    innerPts.unshift(`${ix.toFixed(1)},${iy.toFixed(1)}`);
  }
  return `M ${outerPts.join(' L ')} L ${innerPts.join(' L ')} Z`;
}

const OUTER_LENSING_ARCS = [
  { d: buildTaperedCrescentArc(140, 140, 122, 92, -162, -26, 6.5), fill: '#67E8F9', opacity: 0.52 },
  { d: buildTaperedCrescentArc(140, 140, 124, 94, 18, 152, 7.5), fill: '#A855F7', opacity: 0.48 },
  { d: buildTaperedCrescentArc(140, 140, 108, 82, -110, 44, 5.2), fill: '#F97316', opacity: 0.36 },
  { d: buildTaperedCrescentArc(140, 140, 104, 78, 74, 212, 5.6), fill: '#7C3AED', opacity: 0.52 },
];

export const BlackHoleHero: React.FC<BlackHoleHeroProps> = ({ player, onEnterScenario }) => {
  return (
    <section
      aria-label="Active Scenario"
      className="rpg-contain relative flex-1 min-h-0 flex flex-col items-center justify-between py-0.5 overflow-hidden"
    >
      {/* FLOATING UNBOXED ENGRAVED HEADER OVER UPPER RIM */}
      <div className="relative z-20 flex flex-col items-center text-center gap-1 pt-0.5">
        <h1 className="rpg-engraved-title text-[21px] leading-none font-black tracking-[0.12em] text-[#F8FAFC] uppercase">
          {player.scenarioTitle}
        </h1>

        <div
          className={`rpg-reliquary-chamfer-sm relative overflow-hidden inline-flex items-center gap-1.5 px-3.5 py-0.5 bg-[#0D071E]/95 border-t border-[#E0F2FE]/28 border-b border-[#8B5CF6]/75 ${
            player.scanlinesEnabled ? 'rpg-scanlines' : ''
          }`}
        >
          <span className="text-[9.5px] font-bold tracking-wider text-[#94A3B8] uppercase">
            Hidden Rule:
          </span>
          <span className="text-[10px] font-black tracking-wide text-[#E9D5FF]">
            {player.hiddenRuleRevealed ? player.hiddenRuleText : '???'}
          </span>
        </div>

        <p className="text-[9.5px] font-bold tracking-[0.14em] text-[#CBD5E1] uppercase tabular-nums">
          <span className="text-[#67E8F9]">
            DAY {player.scenarioDay} / {player.scenarioTotalDays}
          </span>
          <span className="mx-1.5 text-slate-400">•</span>
          <span className="text-[#C4B5FD]">{player.watchers} ASCENDED WATCHERS</span>
        </p>
      </div>

      {/* THE CRIMSON GATE — TRUE ABYSSAL BLACK HOLE VORTEX (2 rotating SVG rings + 6 embers = 8 animated elements max) */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center">
        <div
          className="relative w-[290px] h-[256px] flex items-center justify-center"
          style={{
            background:
              'radial-gradient(ellipse 68% 68% at 50% 50%, rgba(124,58,237,0.34) 24%, rgba(234,88,12,0.16) 46%, rgba(6,182,212,0.12) 62%, transparent 78%)',
          }}
        >
          {/* Ring 1: 22 Tapered Smoke/Ember Suction Ribbons Spiraling Inward (transform rotate only) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 440"
            fill="none"
            className="pointer-events-none absolute w-[330px] h-[306px] animate-sigil-spin"
          >
            <defs>
              <radialGradient id="vortexCyanGrad" cx="50%" cy="50%" r="52%">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.9" />
                <stop offset="45%" stopColor="#06B6D4" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#67E8F9" stopOpacity="0.08" />
              </radialGradient>
              <radialGradient id="vortexVioletGrad" cx="50%" cy="50%" r="52%">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.9" />
                <stop offset="45%" stopColor="#8B5CF6" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#C084FC" stopOpacity="0.08" />
              </radialGradient>
              <radialGradient id="vortexCrimsonGrad" cx="50%" cy="50%" r="52%">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.9" />
                <stop offset="45%" stopColor="#EA580C" stopOpacity="0.86" />
                <stop offset="100%" stopColor="#F97316" stopOpacity="0.08" />
              </radialGradient>
            </defs>
            {BLACK_HOLE_VORTEX_STREAMS.map((stream) => (
              <path
                key={stream.id}
                d={stream.ribbonPath}
                fill={
                  stream.palette === 'cyan'
                    ? 'url(#vortexCyanGrad)'
                    : stream.palette === 'crimson'
                      ? 'url(#vortexCrimsonGrad)'
                      : 'url(#vortexVioletGrad)'
                }
                fillOpacity={stream.opacity}
              />
            ))}
          </svg>

          {/* Ring 2: Counter-Rotating Solid Gravitational Lensing Crescent Arcs */}
          <svg
            aria-hidden="true"
            viewBox="0 0 280 280"
            fill="none"
            className="pointer-events-none absolute w-[252px] h-[252px] animate-sigil-spin-reverse"
          >
            {OUTER_LENSING_ARCS.map((arc, i) => (
              <path key={i} d={arc.d} fill={arc.fill} fillOpacity={arc.opacity} />
            ))}
          </svg>

          {/* 6 Solid Glowing Shards/Embers Pulled Inward (transform + opacity only) */}
          {player.particlesEnabled && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {SYSTEM_PARTICLES.map((p) => {
                const rad = (p.angleDeg * Math.PI) / 180;
                const sx = Math.round(Math.cos(rad) * p.radiusPx);
                const sy = Math.round(Math.sin(rad) * (p.radiusPx * 0.88));
                const bg =
                  p.tint === 'cyan'
                    ? '#67E8F9'
                    : p.tint === 'amber'
                      ? '#FB923C'
                      : '#C084FC';
                return (
                  <span
                    key={p.id}
                    className="animate-gravity-suction absolute rotate-45"
                    style={
                      {
                        width: `${p.sizePx + 2.5}px`,
                        height: `${p.sizePx + 2.5}px`,
                        backgroundColor: bg,
                        '--sx': `${sx}px`,
                        '--sy': `${sy}px`,
                        '--suck-dur': `${p.durationSec}s`,
                        '--suck-delay': `${p.delaySec}s`,
                      } as React.CSSProperties
                    }
                  />
                );
              })}
            </div>
          )}

          {/* Event Horizon Accretion Ring + Irregular Vertical Pitch-Black Singularity Tear (#000000) */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-[3] w-[184px] h-[196px] flex items-center justify-center"
          >
            <svg viewBox="0 0 200 220" fill="none" className="absolute inset-0 w-full h-full">
              <defs>
                <linearGradient id="moltenVioletBand" x1="36" y1="32" x2="164" y2="188" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="28%" stopColor="#67E8F9" stopOpacity="0.88" />
                  <stop offset="65%" stopColor="#8B5CF6" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#EA580C" stopOpacity="0.72" />
                </linearGradient>
                <linearGradient id="innerRazorArc" x1="48" y1="30" x2="148" y2="176" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="35%" stopColor="#A5F3FC" />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.25" />
                </linearGradient>
              </defs>

              {/* Outer molten accretion crescent rim */}
              <path
                d="M100 18C144 20 170 60 168 110C166 162 138 202 98 202C58 200 30 160 32 108C34 58 60 18 100 18ZM101 34C71 34 49 66 48 110C47 152 69 186 100 186C131 186 153 152 152 110C151 66 131 34 101 34Z"
                fill="url(#moltenVioletBand)"
                fillOpacity="0.48"
              />

              {/* Razor white-hot / cyan top-left inner event horizon crescent */}
              <path
                d="M98 28C62 31 39 66 40 112C40 134 46 154 57 169C49 152 46 132 47 112C48 70 69 38 102 35C119 34 134 40 146 53C133 36 116 27 98 28Z"
                fill="url(#innerRazorArc)"
              />

              {/* Bottom-right crimson/violet bounce rim */}
              <path
                d="M155 96C159 138 139 181 102 190C84 194 67 187 55 174C68 184 85 187 101 182C132 173 149 136 146 98C145 86 141 75 135 66C146 74 153 84 155 96Z"
                fill="#C026D3"
                fillOpacity="0.68"
              />

              {/* Pitch-black irregular vertical tear / singularity core (#000000) */}
              <path
                d="M101 34C116 48 128 66 132 88C136 105 142 116 136 134C131 151 124 166 108 182C102 188 97 188 91 181C77 165 69 149 64 131C59 114 63 102 68 86C74 66 84 49 98 34C99 33 100 33 101 34Z"
                fill="#000000"
                stroke="#E0F2FE"
                strokeOpacity="0.55"
                strokeWidth="1.1"
              />
              {/* Deep absolute singularity abyssal center */}
              <path
                d="M100 48C110 62 119 78 122 98C124 114 126 126 120 142C115 156 109 167 100 174C91 167 84 155 80 140C75 124 77 110 80 96C84 78 91 62 100 48Z"
                fill="#000000"
              />

              {/* Specular star glints on event horizon */}
              <polygon points="56,56 59,61 64,62 59,64 56,69 54,64 49,62 54,61" fill="#FFFFFF" />
              <circle cx="143" cy="60" r="1.8" fill="#67E8F9" />
            </svg>

            {/* 7 Carved Solid Orbiting Runic Lock Stones on Rim (3 glowing gold/purple, 4 dark cracked obsidian) */}
            <div
              aria-label={`Scenario progress ${player.scenarioDay} of ${player.scenarioTotalDays} days`}
              className="absolute inset-0"
            >
              {Array.from({ length: player.scenarioTotalDays }, (_, idx) => {
                const isLit = idx < player.scenarioDay;
                const deg = -144 + idx * 48;
                const rad = (deg * Math.PI) / 180;
                const left = 50 + Math.cos(rad) * 41;
                const top = 50 + Math.sin(rad) * 42;
                return (
                  <span
                    key={idx}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 flex items-center justify-center"
                    style={{ left: `${left.toFixed(1)}%`, top: `${top.toFixed(1)}%` }}
                  >
                    <svg viewBox="0 0 16 16" fill="none" className="w-full h-full">
                      {isLit ? (
                        <>
                          <polygon points="8,1 14,5 12,14 4,14 2,5" fill="#7C3AED" stroke="#FEF3C7" strokeWidth="1.2" />
                          <polygon points="8,3 11.5,6 10,12 6,12 4.5,6" fill="#F59E0B" />
                          <polygon points="8,3 8,9 4.5,6" fill="#FFFFFF" fillOpacity="0.7" />
                        </>
                      ) : (
                        <>
                          <polygon points="8,1 14,5 12,14 4,14 2,5" fill="#0B0F1E" stroke="#334155" strokeWidth="1" />
                          <path d="M5 6L8.5 9.5L7 12.5" stroke="#1E293B" strokeWidth="1.2" />
                        </>
                      )}
                    </svg>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* KEYSTONE CTA: CHAMFERED OBSIDIAN RUNIC SLAB */}
      <div className="relative z-20 -mt-1 w-[258px] flex flex-col items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 translate-x-[3px] translate-y-[4px] bg-[#020107]/95 rpg-keystone-slab"
        />
        <button
          type="button"
          onClick={onEnterScenario}
          className="rpg-keystone-slab relative overflow-hidden w-full h-[46px] flex flex-col items-center justify-center cursor-pointer active:scale-[0.98] transition-transform border-t border-[#E0F2FE]/80 border-b-2 border-[#4C1D95]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-3 h-4"
            style={{
              background:
                'linear-gradient(180deg, rgba(224,242,254,0.22), rgba(103,232,249,0.05) 65%, transparent)',
            }}
          />
          <span className="rpg-engraved-title relative z-10 text-[13px] font-black tracking-[0.2em] text-[#F8FAFC] uppercase">
            ENTER SCENARIO
          </span>
          <span
            aria-hidden="true"
            className="relative z-10 mt-1 w-28 h-[2px] bg-gradient-to-r from-[#8B5CF6] via-[#67E8F9] to-[#8B5CF6]"
          />
        </button>
      </div>
    </section>
  );
};
