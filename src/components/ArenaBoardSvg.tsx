import React from 'react';
import type { ClashSummary } from '../arenaEngine';

interface ArenaBoardProps {
  turn: number;
  maxTurns: number;
  combatTicker: string;
  escalationActive: boolean;
  playerAwakened: boolean;
  opponentAwakened: boolean;
  shattering: boolean;
  revealing: boolean;
  resolving: boolean;
  children?: React.ReactNode;
}

export const ArenaBoard25D: React.FC<ArenaBoardProps> = ({
  turn,
  maxTurns,
  combatTicker,
  escalationActive,
  playerAwakened,
  opponentAwakened,
  shattering,
  revealing,
  resolving,
  children,
}) => {
  return (
    <div
      data-testid="arena-playmat"
      className={`rpg-contain relative w-full h-full flex flex-col items-center justify-between overflow-hidden ${
        shattering ? 'animate-arena-shatter' : ''
      }`}
      style={{
        backgroundImage: [
          'radial-gradient(circle at 50% 50%, transparent 48%, rgba(5, 3, 14, 0.72) 100%)',
          'radial-gradient(ellipse 96% 42% at 50% 6%, rgba(190, 110, 35, 0.42), transparent 74%)',
          'radial-gradient(ellipse 94% 48% at 50% 50%, rgba(125, 45, 170, 0.48), transparent 76%)',
          'radial-gradient(ellipse 96% 42% at 50% 94%, rgba(28, 88, 165, 0.36), transparent 74%)',
          'linear-gradient(180deg, #160B09 0%, #160A28 50%, #090C24 100%)',
        ].join(', '),
      }}
    >
      {/* Full-bleed Playmat SVG: 3 Role Rune Lanes (Warrior, Mage, Sentinel) + Sacred Ring + Center Clash Horizon */}
      <svg
        viewBox="0 0 390 460"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id="subtleStoneWeave" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M0 12L12 0L24 12L12 24Z"
              stroke="#FFFFFF"
              strokeOpacity="0.025"
              strokeWidth="0.7"
            />
          </pattern>

          <linearGradient id="centerEquatorialLine" x1="14" y1="230" x2="376" y2="230" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0" />
            <stop offset="25%" stopColor="#C084FC" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#FDE68A" stopOpacity="0.85" />
            <stop offset="75%" stopColor="#C084FC" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="warriorLaneGrad" x1="92" y1="74" x2="92" y2="386" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB923C" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#EF4444" stopOpacity={resolving ? '0.68' : '0.32'} />
            <stop offset="100%" stopColor="#FB923C" stopOpacity="0.18" />
          </linearGradient>

          <linearGradient id="mageLaneGrad" x1="195" y1="42" x2="195" y2="418" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C084FC" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#A855F7" stopOpacity={resolving ? '0.72' : '0.34'} />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0.18" />
          </linearGradient>

          <linearGradient id="sentinelLaneGrad" x1="298" y1="74" x2="298" y2="386" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity={resolving ? '0.68' : '0.32'} />
            <stop offset="100%" stopColor="#67E8F9" stopOpacity="0.18" />
          </linearGradient>

          <radialGradient id="playmatHaloRing" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="390" height="460" fill="url(#subtleStoneWeave)" />
        <polygon points="0,0 240,0 75,260 0,260" fill="#E0F2FE" fillOpacity="0.035" />

        {/* Subtle etched sacred-geometry ring */}
        <g opacity="0.13">
          <circle cx="195" cy="230" r="152" stroke="#F5F3FF" strokeWidth="1.4" />
          <polygon points="195,94 316,162 316,298 195,366 74,298 74,162" stroke="#E0F2FE" strokeWidth="1" />
          <polygon points="195,122 292,230 195,338 98,230" stroke="#FDE68A" strokeWidth="0.9" />
        </g>

        {/* Solid 3-Role Rune Connection Lines (Warrior Front-Left, Mage Back-Center, Sentinel Front-Right) */}
        <path d="M92 92L92 368" stroke="url(#warriorLaneGrad)" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M195 54L195 406" stroke="url(#mageLaneGrad)" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M298 92L298 368" stroke="url(#sentinelLaneGrad)" strokeWidth="2.4" strokeLinecap="round" />

        {/* Triangle Formation Connectors */}
        <polygon
          points="195,56 92,158 298,158"
          fill="#F59E0B"
          fillOpacity="0.04"
          stroke="#F59E0B"
          strokeOpacity="0.24"
          strokeWidth="1.2"
        />
        <polygon
          points="195,404 92,302 298,302"
          fill="#06B6D4"
          fillOpacity="0.04"
          stroke="#67E8F9"
          strokeOpacity="0.24"
          strokeWidth="1.2"
        />

        {/* Center Clash Glow & Solid Horizon */}
        <ellipse cx="195" cy="230" rx="170" ry="52" fill="url(#playmatHaloRing)" />
        <rect x="14" y="229" width="362" height="2" fill="url(#centerEquatorialLine)" />

        {/* Role Lane Diamond Nodes along Center Seam */}
        <polygon points="92,223 99,230 92,237 85,230" fill="#FB923C" stroke="#FEF3C7" strokeWidth="1" />
        <polygon points="298,223 305,230 298,237 291,230" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1" />

        {(opponentAwakened || escalationActive) && (
          <ellipse cx="195" cy="64" rx="145" ry="48" fill="#EF4444" fillOpacity="0.14" />
        )}
        {playerAwakened && (
          <ellipse cx="195" cy="396" rx="145" ry="48" fill="#06B6D4" fillOpacity="0.14" />
        )}
      </svg>

      {/* Compact Floating Combat Ticker + Turn 3 Escalation Plaque */}
      <div className="relative z-20 shrink-0 w-full px-3 pt-1 flex items-center justify-center">
        <div
          aria-live="polite"
          className="w-full rounded-lg px-2.5 py-[3px] bg-[#0C071D]/90 border border-[#A78BFA]/35 flex items-center justify-between gap-2"
        >
          <span className="shrink-0 text-[9px] font-black tracking-[0.1em] text-[#FDE68A] uppercase tabular-nums">
            Turn {turn}/{maxTurns}
          </span>
          <span className="h-2.5 w-px bg-[#8B5CF6]/45 shrink-0" aria-hidden="true" />
          <p className="text-[9px] font-semibold text-[#E2E8F0] truncate flex-1">
            {combatTicker}
          </p>
          {escalationActive && (
            <span className="shrink-0 rounded px-1.5 py-[1px] bg-gradient-to-b from-[#991B1B] to-[#450A0A] border border-[#FDE68A]/70 text-[7.5px] font-black text-[#FEF3C7] uppercase whitespace-nowrap">
              T3 +2 WAR · +1 MAG · +2 SEN
            </span>
          )}
        </div>
      </div>

      {/* Center Reveal Flash Ring (single animated layer during reveal/clash) */}
      {(revealing || resolving) && (
        <div
          aria-hidden="true"
          className="animate-shockwave pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[18] w-36 h-36 flex items-center justify-center"
        >
          <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
            <path
              d="M60 8A52 52 0 1 0 60 112A52 52 0 1 0 60 8ZM60 20A40 40 0 1 1 60 100A40 40 0 1 1 60 20Z"
              fill={resolving ? '#FDE68A' : '#C084FC'}
              fillOpacity="0.72"
            />
          </svg>
        </div>
      )}

      <div className="relative z-10 flex-1 min-h-0 w-full flex flex-col items-center justify-between py-1 px-2.5">
        {children}
      </div>
    </div>
  );
};

interface HpArcProps {
  hp: number;
  maxHp: number;
  side: 'opponent' | 'player';
  shield: number;
  awakened: boolean;
  hitFlash?: boolean;
}

export const HpArcGauge: React.FC<HpArcProps> = ({
  hp,
  maxHp,
  side,
  shield,
  awakened,
  hitFlash = false,
}) => {
  const pct = Math.max(0, Math.min(1, hp / maxHp));
  const isOpp = side === 'opponent';

  return (
    <div className={`relative flex flex-col items-end w-[124px] ${hitFlash ? 'animate-hit-flash' : ''}`}>
      <div
        className={`relative w-full h-2.5 rounded-full bg-[#090514] border overflow-hidden p-[1px] ${
          hitFlash
            ? 'border-[#FFFFFF]'
            : awakened
              ? 'border-[#EF4444]'
              : isOpp
                ? 'border-[#F59E0B]/80'
                : 'border-[#06B6D4]/80'
        }`}
      >
        <div
          className="rpg-bar-fill h-full w-full rounded-full"
          style={{
            transform: `scaleX(${pct})`,
            background: hitFlash
              ? 'linear-gradient(90deg, #DC2626 0%, #FCA5A5 60%, #FFFFFF 100%)'
              : awakened
                ? 'linear-gradient(90deg, #991B1B 0%, #EF4444 58%, #A855F7 100%)'
                : isOpp
                  ? 'linear-gradient(90deg, #D97706 0%, #F59E0B 58%, #FEF3C7 100%)'
                  : 'linear-gradient(90deg, #7C3AED 0%, #06B6D4 58%, #E6F5FF 100%)',
          }}
        />
      </div>

      <div className="mt-0.5 flex items-center gap-1 text-[9px] font-black tabular-nums leading-none">
        <span className={awakened ? 'text-[#FCA5A5]' : isOpp ? 'text-[#FDE68A]' : 'text-[#67E8F9]'}>
          Core {hp}/{maxHp}
        </span>
        {shield > 0 && <span className="text-[#67E8F9] text-[8px]">·+{shield}</span>}
        {awakened && <span className="text-[#EF4444] text-[8px]">·AWAKE</span>}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SOLID 2D ROLE CLASH FX OVERLAY (ZERO BLUR, <= 5 ANIMATED WRAPPERS)       */
/* -------------------------------------------------------------------------- */

export const RoleClashFxOverlay: React.FC<{ clash: ClashSummary }> = ({ clash }) => {
  const warDmg = clash.roles.WARRIOR.damageToOpponentCard;
  const oppWarDmg = clash.roles.WARRIOR.damageToPlayerCard;
  const senBroken = clash.roles.SENTINEL.opponentCardDefeated || clash.roles.SENTINEL.playerCardDefeated;
  const mageLabel = clash.roles.MAGE.effectLabel;

  return (
    <div
      aria-hidden="true"
      data-testid="role-clash-fx"
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
    >
      {/* 1) WARRIOR (Left Lane): Crescent Crimson/Steel Slash + Stone Shards + Damage Number */}
      <div className="animate-warrior-slash absolute left-[4%] top-[34%] w-[118px] h-[126px]">
        <svg viewBox="0 0 130 145" fill="none" className="w-full h-full">
          <path d="M16 116C26 56 64 26 118 22C74 44 46 72 28 124Z" fill="#030206" fillOpacity="0.78" />
          <path d="M12 112C22 52 62 22 116 18C72 40 42 68 24 120Z" fill="#EF4444" />
          <path d="M18 106C28 54 62 28 110 22C72 40 44 64 26 112Z" fill="#FFF1F2" />
          <polygon points="82,22 90,42 112,38 94,52 104,70 84,58 64,68 74,50 56,38 76,42" fill="#FDE68A" />
          <circle cx="84" cy="48" r="7" fill="#FFFFFF" />
          <polygon points="24,42 36,34 32,48" fill="#FDBA74" />
          <polygon points="104,88 118,82 112,96" fill="#F97316" />
          <polygon points="44,98 54,90 52,106" fill="#CBD5E1" />
        </svg>
      </div>

      {/* Floating Warrior Damage Pill in Open Lane Between Cards */}
      <div
        className="animate-float-dmg absolute left-[6%] top-[44%] rounded-md px-1.5 py-0.5 bg-[#2A070B]/95 border border-[#EF4444] text-sm font-black text-[#FECACA] tabular-nums"
        style={{ textShadow: '0 2px 3px #000000' }}
      >
        -{warDmg}
        {oppWarDmg > 0 && (
          <span className="ml-1 text-[10px] text-[#FDBA74]">/ -{oppWarDmg}</span>
        )}
      </div>

      {/* 2) SENTINEL (Right Lane): Solid Hex Heater-Shield Energy Dome + Ripple + GUARD Plaque */}
      <div className="animate-sentinel-dome absolute right-[4%] top-[34%] w-[114px] h-[126px] flex flex-col items-center justify-center">
        <svg viewBox="0 0 120 136" fill="none" className="w-full h-full">
          <circle
            cx="60"
            cy="68"
            r="50"
            stroke={senBroken ? '#EF4444' : '#67E8F9'}
            strokeOpacity="0.82"
            strokeWidth="3.5"
          />
          <path
            d="M60 16L102 32V68C102 96 84 114 60 124C36 114 18 96 18 68V32L60 16Z"
            fill={senBroken ? '#450A0A' : '#082F49'}
            fillOpacity="0.86"
            stroke={senBroken ? '#FCA5A5' : '#67E8F9'}
            strokeWidth="3"
          />
          <polygon
            points="60,24 92,38 60,68 28,38"
            fill={senBroken ? '#DC2626' : '#0EA5E9'}
            fillOpacity="0.72"
            stroke="#FDE68A"
            strokeWidth="1.4"
          />
          <polygon points="60,24 60,68 28,38" fill="#E0F2FE" fillOpacity="0.38" />
          {senBroken ? (
            <>
              <polygon points="34,42 54,66 40,86" fill="#EF4444" />
              <polygon points="86,44 68,68 82,90" fill="#FDE68A" />
            </>
          ) : (
            <circle cx="60" cy="64" r="7" fill="#FFFFFF" stroke="#06B6D4" strokeWidth="2" />
          )}
        </svg>
        <span className="-mt-5 rounded px-1.5 py-[1px] bg-[#041A33] border border-[#67E8F9] text-[8px] font-black tracking-wider text-[#E0F2FE] uppercase">
          {clash.enemyShieldStolen ? 'STOLEN' : senBroken ? 'SHATTER' : 'GUARD'}
        </span>
      </div>

      {/* 3) MAGE (Center Lane): Arcane Star/Eye Sigil + Violet/Cyan Energy Ribbon */}
      <div className="animate-mage-ribbon absolute left-1/2 -translate-x-1/2 top-[13%] w-[138px] h-[144px] flex flex-col items-center justify-center">
        <svg viewBox="0 0 156 176" fill="none" className="w-full h-full">
          <path
            d="M78 156C50 118 38 88 40 38L52 42C52 84 64 112 78 144C92 112 104 84 104 42L116 38C118 88 106 118 78 156Z"
            fill="#9333EA"
            fillOpacity="0.92"
          />
          <path
            d="M78 146C62 116 52 88 52 48L60 50C60 84 68 110 78 134C88 110 96 84 96 50L104 48C104 88 94 116 78 146Z"
            fill="#67E8F9"
            fillOpacity="0.9"
          />
          <polygon
            points="78,48 88,76 118,80 92,96 102,124 78,106 54,124 64,96 38,80 68,76"
            fill="#C084FC"
            stroke="#FEF3C7"
            strokeWidth="1.6"
          />
          <polygon points="78,64 84,82 102,84 86,94 92,110 78,100 64,110 70,94 54,84 72,82" fill="#FFFFFF" />
          <polygon points="28,84 34,90 28,96 22,90" fill="#67E8F9" />
          <polygon points="128,84 134,90 128,96 122,90" fill="#FDE68A" />
        </svg>
        <span className="-mt-5 rounded px-2 py-[1px] bg-[#1D0842] border border-[#C084FC] text-[8px] font-black tracking-wider text-[#F3E8FF] uppercase whitespace-nowrap">
          {mageLabel}
        </span>
      </div>
    </div>
  );
};
