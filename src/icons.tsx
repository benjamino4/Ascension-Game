import React, { useId } from 'react';
import type { CardRarity, CardSpecial, SkillCategory } from './gameState';

interface IconProps {
  className?: string;
}

/* ------------------------------------------------------------------ */
/* 1. REAL MINTED METAL/CRYSTAL COIN FOR CORES (2.5D PHYSICAL PRESENCE) */
/* ------------------------------------------------------------------ */

const MILL_ANGLES = Array.from({ length: 16 }, (_, i) => (i * 360) / 16);

export const CoreCoinIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`coinEdge-${uid}`} x1="6" y1="6" x2="29" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#78350F" />
          <stop offset="55%" stopColor="#3B0764" />
          <stop offset="100%" stopColor="#090512" />
        </linearGradient>
        <linearGradient id={`coinRim-${uid}`} x1="4" y1="4" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="0.18" stopColor="#A5F3FC" />
          <stop offset="0.44" stopColor="#FDE68A" />
          <stop offset="0.72" stopColor="#D97706" />
          <stop offset="1" stopColor="#4C1D95" />
        </linearGradient>
        <linearGradient id={`coinWell-${uid}`} x1="6" y1="6" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#080614" />
          <stop offset="0.55" stopColor="#160E30" />
          <stop offset="100%" stopColor="#2A124C" />
        </linearGradient>
      </defs>

      {/* Cast drop polygon on surface behind coin */}
      <circle cx="17.8" cy="18.2" r="12.5" fill="#010206" fillOpacity="0.88" />

      {/* 2.5D Physical Coin Thickness Rim (Bottom-Right Extrusion) */}
      <circle cx="16.6" cy="16.8" r="12.4" fill={`url(#coinEdge-${uid})`} stroke="#1E1035" strokeWidth="0.7" />
      <path d="M26.2 9.4L28.1 11.3A12.4 12.4 0 0 1 11.2 28.1L9.3 26.2Z" fill="#2E1065" fillOpacity="0.72" />

      {/* Main Minted Coin Face & Outer Chamfered Bevel */}
      <circle cx="14.8" cy="14.8" r="12.3" fill={`url(#coinRim-${uid})`} stroke="#E0F2FE" strokeOpacity="0.6" strokeWidth="0.6" />

      {/* Milled / Ridged Outer Edge Notches */}
      {MILL_ANGLES.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = 14.8 + Math.cos(rad) * 10.7;
        const y1 = 14.8 + Math.sin(rad) * 10.7;
        const x2 = 14.8 + Math.cos(rad) * 12.3;
        const y2 = 14.8 + Math.sin(rad) * 12.3;
        const isLit = deg >= 160 || deg <= 20;
        return (
          <line
            key={idx}
            x1={x1.toFixed(2)}
            y1={y1.toFixed(2)}
            x2={x2.toFixed(2)}
            y2={y2.toFixed(2)}
            stroke={isLit ? '#F8FAFC' : '#2E1065'}
            strokeOpacity={isLit ? 0.72 : 0.78}
            strokeWidth="1.2"
          />
        );
      })}

      {/* Recessed Inner Face Dish */}
      <circle cx="14.8" cy="14.8" r="9.4" fill={`url(#coinWell-${uid})`} stroke="#04030A" strokeWidth="0.9" />

      {/* Inner Rim Ambient Occlusion Shadow (Top-Left inside dish) + Bounce Catchlight (Bottom-Right) */}
      <path
        d="M6.2 18.4A9.4 9.4 0 0 1 18.4 6.2A8.6 8.6 0 0 0 6.2 18.4Z"
        fill="#020108"
        fillOpacity="0.9"
      />
      <path
        d="M23.4 11.2A9.4 9.4 0 0 1 11.2 23.4A8.6 8.6 0 0 0 23.4 11.2Z"
        fill="#A855F7"
        fillOpacity="0.46"
      />

      {/* Dark Engraved Cast Shadow Below Central Emblem */}
      <polygon points="15.8,8.5 21.1,15.8 15.8,23.1 10.5,15.8" fill="#020107" fillOpacity="0.92" />

      {/* Embossed Central Crystalline Arcane Rune (Directional Facet Lighting) */}
      <polygon points="14.8,7.3 14.8,14.8 9.4,14.8" fill="#FFFFFF" />
      <polygon points="14.8,7.3 20.2,14.8 14.8,14.8" fill="#67E8F9" />
      <polygon points="9.4,14.8 14.8,14.8 14.8,22.3" fill="#8B5CF6" />
      <polygon points="14.8,14.8 20.2,14.8 14.8,22.3" fill="#4C1D95" />
      {/* Inner Arcane Facet Core */}
      <polygon points="14.8,10.5 17.5,14.8 14.8,19.1 12.1,14.8" fill="#E0F2FE" fillOpacity="0.6" />
      <polygon points="14.8,10.5 17.5,14.8 14.8,14.8" fill="#FFFFFF" fillOpacity="0.92" />
      <polygon points="14.8,14.8 17.5,14.8 14.8,19.1" fill="#C084FC" fillOpacity="0.85" />

      {/* Subtle Diagonal Metallic Sheen + Top-Left Specular Glint */}
      <polygon points="5.5,10 12.5,3 17,4.5 7,14.5" fill="#FFFFFF" fillOpacity="0.24" />
      <circle cx="9.2" cy="9.2" r="1.25" fill="#FFFFFF" fillOpacity="0.95" />
    </svg>
  );
};

export const CoreShardIcon = CoreCoinIcon;

/* ------------------------------------------------------------------ */
/* 2. REAL HEATER SHIELD (Rank Crest, Stance Badge, Battle Shield FX) */
/* ------------------------------------------------------------------ */

export const RankCrestShield: React.FC<{ rank: string; className?: string }> = ({
  rank,
  className = 'w-11 h-12',
}) => {
  const uid = useId().replace(/:/g, '');
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 48 54" fill="none" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id={`heaterRim-${uid}`} x1="4" y1="3" x2="44" y2="51" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="0.3" stopColor="#67E8F9" />
            <stop offset="0.7" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#3B0764" />
          </linearGradient>
          <linearGradient id={`heaterField-${uid}`} x1="8" y1="6" x2="40" y2="47" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2E1B69" />
            <stop offset="0.5" stopColor="#141630" />
            <stop offset="100%" stopColor="#05060C" />
          </linearGradient>
        </defs>
        <path
          d="M25.5 4.5C19.3 7.3 12.1 7.7 6.7 6.3L8 25.5C9.5 37.1 16.3 46 25.5 51.7C34.7 46 41.5 37.1 43 25.5L44.3 6.3C38.9 7.7 31.7 7.3 25.5 4.5Z"
          fill="#020206"
          fillOpacity="0.85"
        />
        <path
          d="M24 3C17.8 5.8 10.6 6.2 5.2 4.8L6.5 24C8 35.6 14.8 44.5 24 50.2C33.2 44.5 40 35.6 41.5 24L42.8 4.8C37.4 6.2 30.2 5.8 24 3Z"
          fill="#0A0D18"
          stroke={`url(#heaterRim-${uid})`}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M24 6C18.3 8.4 11.8 8.7 7.4 7.6L8.6 23.8C9.9 34.1 16 42 24 46.8C32 42 38.1 34.1 39.4 23.8L40.6 7.6C36.2 8.7 29.7 8.4 24 6Z"
          fill={`url(#heaterField-${uid})`}
          stroke="#64748B"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <polygon points="8,16 26,6 34,10 10,25" fill="#FFFFFF" fillOpacity="0.14" />
        <path d="M10.5 18.5L15.2 21L13.6 24.2" stroke="#94A3B8" strokeOpacity="0.6" strokeWidth="1.1" />
        <path d="M37.5 26L33 24L34.5 21.5" stroke="#06B6D4" strokeOpacity="0.6" strokeWidth="1.1" />
        <path d="M24 44.8V38.8L22 36.2" stroke="#A78BFA" strokeOpacity="0.65" strokeWidth="1.1" />
        <circle cx="11" cy="11" r="1.35" fill="#E2E8F0" />
        <circle cx="37" cy="11" r="1.35" fill="#E2E8F0" />
        <circle cx="24" cy="7.5" r="1.4" fill="#67E8F9" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center pb-0.5 font-mono text-[15px] font-black tracking-tight text-[#F8FAFC]">
        {rank}
      </span>
    </div>
  );
};

export const HeroRankCrestSvg: React.FC<{ rank: string; className?: string }> = ({
  rank,
  className = 'w-20 h-22',
}) => {
  const uid = useId().replace(/:/g, '');
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 120 128" fill="none" className="relative z-10 w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id={`heroMetal-${uid}`} x1="16" y1="8" x2="104" y2="118" gradientUnits="userSpaceOnUse">
            <stop stopColor="#64748B" />
            <stop offset="0.3" stopColor="#1E223B" />
            <stop offset="0.75" stopColor="#0F1120" />
            <stop offset="1" stopColor="#05060C" />
          </linearGradient>
          <linearGradient id={`heroEdge-${uid}`} x1="16" y1="8" x2="104" y2="118" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F8FAFC" />
            <stop offset="0.35" stopColor="#67E8F9" />
            <stop offset="0.7" stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#4C1D95" />
          </linearGradient>
          <radialGradient id={`heroCore-${uid}`} cx="44%" cy="40%" r="54%">
            <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.82" />
            <stop offset="60%" stopColor="#6D28D9" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#070812" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Cast AO shadow polygon */}
        <path
          d="M63 15C47 22 32 23 20 20L23 65C26.5 92.5 42 111.5 63 123C84 111.5 99.5 92.5 103 65L106 20C94 23 79 22 63 15Z"
          fill="#010206"
          fillOpacity="0.9"
        />
        <polygon points="60,4 74,14 60,18 46,14" fill="#06B6D4" fillOpacity="0.24" />
        <path d="M18 34L4 22L10 46L22 52Z" fill="#1E293B" stroke="#67E8F9" strokeOpacity="0.75" strokeWidth="1.2" />
        <path d="M102 34L116 22L110 46L98 52Z" fill="#0F172A" stroke="#8B5CF6" strokeOpacity="0.7" strokeWidth="1.2" />
        <path d="M22 66L7 72L16 88L27 84Z" fill="#1E1B4B" stroke="#8B5CF6" strokeOpacity="0.7" strokeWidth="1.1" />
        <path d="M98 66L113 72L104 88L93 84Z" fill="#1E1B4B" stroke="#EF4444" strokeOpacity="0.55" strokeWidth="1.1" />
        <polygon points="60,2 70,16 60,22 50,16" fill="#06B6D4" fillOpacity="0.38" stroke="#E0F2FE" strokeWidth="1.3" />
        <path
          d="M60 12C44 19 29 20 17 17L20 62C23.5 89.5 39 108.5 60 120C81 108.5 96.5 89.5 100 62L103 17C91 20 76 19 60 12Z"
          fill={`url(#heroMetal-${uid})`}
          stroke={`url(#heroEdge-${uid})`}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M60 22C47 27.5 34.5 28.5 26 26.5L28.5 61C31.5 83.2 43.8 98.4 60 107.6C76.2 98.4 88.5 83.2 91.5 61L94 26.5C85.5 28.5 73 27.5 60 22Z"
          fill={`url(#heroCore-${uid})`}
          stroke="#A78BFA"
          strokeOpacity="0.75"
          strokeWidth="1.4"
        />
        <polygon points="24,42 74,21 90,29 27,64" fill="#FFFFFF" fillOpacity="0.16" />
        <path d="M27 48L39 54L34 62M93 58L82 54L86 45M60 107V91L54 84" stroke="#94A3B8" strokeOpacity="0.65" strokeWidth="1.4" />
        <circle cx="31" cy="31" r="2.2" fill="#E2E8F0" />
        <circle cx="89" cy="31" r="2.2" fill="#E2E8F0" />
        <circle cx="60" cy="23" r="2.4" fill="#67E8F9" />
      </svg>
      <span className="rpg-engraved-title absolute inset-0 z-20 flex items-center justify-center pt-1 text-[32px] font-black tracking-tight text-[#F8FAFC]">
        {rank}
      </span>
    </div>
  );
};

export const ShieldBarrierFxSvg: React.FC<{ tint?: 'cyan' | 'gold'; className?: string }> = ({
  tint = 'cyan',
  className = 'w-16 h-18',
}) => {
  const rim = tint === 'gold' ? '#FDE68A' : '#67E8F9';
  const mid = tint === 'gold' ? '#F59E0B' : '#06B6D4';
  const dark = tint === 'gold' ? '#78350F' : '#083344';
  return (
    <svg viewBox="0 0 64 72" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 3C23 7.5 13 8 5 6L7.5 32.5C9.5 48.5 19.2 60.5 32 68.5C44.8 60.5 54.5 48.5 56.5 32.5L59 6C51 8 41 7.5 32 3Z"
        fill={dark}
        fillOpacity="0.72"
        stroke={rim}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M32 8C24.5 11.5 16 12 10 10.5L12 31.8C13.6 44.5 21.5 54.5 32 61.5C42.5 54.5 50.4 44.5 52 31.8L54 10.5C48 12 39.5 11.5 32 8Z"
        fill={mid}
        fillOpacity="0.34"
      />
      <polygon points="32,14 42,20 42,32 32,38 22,32 22,20" fill={rim} fillOpacity="0.28" stroke={rim} strokeOpacity="0.75" strokeWidth="1" />
      <polygon points="21,33 31,39 31,50 21,55 13,44" fill={mid} fillOpacity="0.28" stroke={rim} strokeOpacity="0.55" strokeWidth="0.9" />
      <polygon points="43,33 51,44 43,55 33,50 33,39" fill={mid} fillOpacity="0.28" stroke={rim} strokeOpacity="0.55" strokeWidth="0.9" />
      <polygon points="10,16 32,8 40,12 12,26" fill="#FFFFFF" fillOpacity="0.34" />
      <polygon points="32,20 39,28 32,40 25,28" fill="#FFFFFF" fillOpacity="0.65" />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* 3. REAL CROSSED GREATSWORDS & TACTICAL EMBLEMS                     */
/* ------------------------------------------------------------------ */

export const ArenaDuelEmblem: React.FC<IconProps> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="gsSteelCrimson" x1="6" y1="6" x2="36" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="0.35" stopColor="#94A3B8" />
        <stop offset="0.72" stopColor="#EF4444" />
        <stop offset="100%" stopColor="#450A0A" />
      </linearGradient>
      <linearGradient id="gsSteelViolet" x1="38" y1="6" x2="8" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="0.35" stopColor="#CBD5E1" />
        <stop offset="0.72" stopColor="#8B5CF6" />
        <stop offset="100%" stopColor="#2E1065" />
      </linearGradient>
    </defs>
    <circle cx="22" cy="22" r="17" fill="#EF4444" fillOpacity="0.1" stroke="#EF4444" strokeOpacity="0.45" strokeWidth="1.4" />
    <path
      d="M6 5L12.5 6.8L31.5 25.8L27.5 29.8L8.5 10.8L6 5Z"
      fill="url(#gsSteelCrimson)"
      stroke="#FECACA"
      strokeWidth="1"
      strokeLinejoin="round"
    />
    <path d="M11 10L27.5 26.5" stroke="#450A0A" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M13 8L15.5 7M17.5 12.5L20 11.5M22 17L24.5 16" stroke="#FCA5A5" strokeWidth="1.1" />
    <path d="M24 32.5C27 29.5 31 25.5 34 22.5L35 24.5L26 33.5Z" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="0.9" />
    <path d="M30.5 29.5L36.5 35.5" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
    <polygon points="37.5,34.5 40,37 37.5,39.5 35,37" fill="#FDE68A" stroke="#F59E0B" strokeWidth="0.8" />

    <path
      d="M38 5L31.5 6.8L12.5 25.8L16.5 29.8L35.5 10.8L38 5Z"
      fill="url(#gsSteelViolet)"
      stroke="#E9D5FF"
      strokeWidth="1"
      strokeLinejoin="round"
    />
    <path d="M33 10L16.5 26.5" stroke="#2E1065" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M31 8L28.5 7M26.5 12.5L24 11.5M22 17L19.5 16" stroke="#C4B5FD" strokeWidth="1.1" />
    <path d="M20 32.5C17 29.5 13 25.5 10 22.5L9 24.5L18 33.5Z" fill="#8B5CF6" stroke="#DDD6FE" strokeWidth="0.9" />
    <path d="M13.5 29.5L7.5 35.5" stroke="#312E81" strokeWidth="3.2" strokeLinecap="round" />
    <polygon points="6.5,34.5 9,37 6.5,39.5 4,37" fill="#E9D5FF" stroke="#8B5CF6" strokeWidth="0.8" />
    <path d="M22 12L23.8 17.2L29 19L23.8 20.8L22 26L20.2 20.8L15 19L20.2 17.2L22 12Z" fill="#F8FAFC" />
  </svg>
);

export const ArenaShieldSwordsIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 5C12 6.8 8 7 5.5 6L6.5 16C7.5 21.8 11 26 16 28.8C21 26 24.5 21.8 25.5 16L26.5 6C24 7 20 6.8 16 5Z"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M5 4L24 23M20 25L26 19M22 22L27 27" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M27 4L8 23M12 25L6 19M10 22L5 27" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    <circle cx="16" cy="15.5" r="2.2" fill="currentColor" />
  </svg>
);

export const StrikeSwordIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="strikeBlade" x1="6" y1="4" x2="25" y2="25" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="0.45" stopColor="#FCA5A5" />
        <stop offset="100%" stopColor="#EF4444" />
      </linearGradient>
    </defs>
    <path d="M5 20C9 26 18 28 27 22" stroke="#FCA5A5" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="M25 4L19.5 6.2L9.5 16.2L13.5 20.2L23.5 10.2L25 4Z"
      fill="url(#strikeBlade)"
      stroke="#FEF2F2"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    <path d="M21.5 7.5L12.5 16.5" stroke="#7F1D1D" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M8 15L15 22L13.5 23.5L6.5 16.5Z" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="0.8" />
    <path d="M10.5 19.5L5.5 24.5" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
    <polygon points="4.5,23.5 6.5,25.5 4.5,27.5 2.5,25.5" fill="#FDE68A" />
  </svg>
);

export const GuardShieldIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="guardHeater" x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#67E8F9" />
        <stop offset="0.5" stopColor="#0891B2" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
    </defs>
    <g transform="rotate(-6 16 16)">
      <path
        d="M16 4C11.8 6.2 7.5 6.5 5 5.4L6 16.2C7 22.8 10.8 27.2 16 30C21.2 27.2 25 22.8 26 16.2L27 5.4C24.5 6.5 20.2 6.2 16 4Z"
        fill="url(#guardHeater)"
        fillOpacity="0.34"
        stroke="#67E8F9"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M16 8C12.8 9.6 9.8 9.8 8 9L8.8 16C9.6 20.8 12.4 24 16 26C19.6 24 22.4 20.8 23.2 16L24 9C22.2 9.8 19.2 9.6 16 8Z"
        fill="#082F49"
        stroke="#A5F3FC"
        strokeOpacity="0.65"
        strokeWidth="1"
      />
      <polygon points="16,12 19.5,16.5 16,21.5 12.5,16.5" fill="#67E8F9" fillOpacity="0.72" />
    </g>
  </svg>
);

export const ChannelEyeIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <polygon points="16,1 20,7 27,5 25,12 31,16 25,20 27,27 20,25 16,31 12,25 5,27 7,20 1,16 7,12 5,5 12,7" fill="#4C1D95" fillOpacity="0.55" />
    <path
      d="M4 16C7.8 9.8 11.8 7.5 16 7.5C20.2 7.5 24.2 9.8 28 16C24.2 22.2 20.2 24.5 16 24.5C11.8 24.5 7.8 22.2 4 16Z"
      fill="#2E1065"
      stroke="#DDD6FE"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="16" r="5" fill="#8B5CF6" />
    <circle cx="16" cy="16" r="3" fill="#06B6D4" />
    <polygon points="16,12 18,16 16,20 14,16" fill="#F8FAFC" />
  </svg>
);

export const SpecialIcon: React.FC<{ special: CardSpecial; className?: string }> = ({
  special,
  className = 'w-6 h-6',
}) => {
  switch (special) {
    case 'Heal':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" fill="#064E3B" fillOpacity="0.5" stroke="#34D399" strokeWidth="1.6" />
          <path d="M16 8L19 13L24 16L19 19L16 24L13 19L8 16L13 13L16 8Z" fill="#6EE7B7" stroke="#ECFEFF" strokeWidth="1" />
          <circle cx="16" cy="16" r="2.2" fill="#FFFFFF" />
        </svg>
      );
    case 'Shield':
      return <ShieldBarrierFxSvg tint="cyan" className={className} />;
    case 'Double Attack':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 23C10 27 21 26 27 19" stroke="#F59E0B" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M8 6L13 7.5L23 17.5L20 20.5L10 10.5L8 6Z" fill="#FCA5A5" stroke="#FFF" strokeWidth="0.9" />
          <path d="M24 6L19 7.5L9 17.5L12 20.5L22 10.5L24 6Z" fill="#C4B5FD" stroke="#FFF" strokeWidth="0.9" />
          <polygon points="16,12 18,16 16,20 14,16" fill="#FDE68A" />
        </svg>
      );
    case 'Steal':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="#2E1065" fillOpacity="0.6" stroke="#C4B5FD" strokeWidth="1.4" />
          <path d="M8 21C11 12 20 12 23 8" stroke="#A78BFA" strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="24,6 25,13 19,10" fill="#67E8F9" />
          <circle cx="10" cy="21" r="3.2" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1" />
        </svg>
      );
    case 'Pierce':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon points="17,5 23,16 17,27 20,16" fill="#06B6D4" fillOpacity="0.55" />
          <polygon points="3,14 21,14 21,18 3,18" fill="#DC2626" />
          <polygon points="29,16 19,10 22,16 19,22" fill="#FCA5A5" />
          <polygon points="27,16 21,13 21,19" fill="#FFFFFF" />
        </svg>
      );
    case 'Drain':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="#3B0764" fillOpacity="0.6" stroke="#A78BFA" strokeWidth="1.5" />
          <path d="M7 10C12 10 14 14 16 16C18 18 20 22 25 22" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M25 10C20 10 18 14 16 16C14 18 12 22 7 22" stroke="#8B5CF6" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="16" cy="16" r="3.4" fill="#05060C" stroke="#E9D5FF" strokeWidth="1.4" />
        </svg>
      );
  }
};

export const InsightGemIcon: React.FC<{ filled: boolean; className?: string }> = ({
  filled,
  className = 'w-4 h-4',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <polygon
      points="12,2 21,12 12,22 3,12"
      fill={filled ? '#7C3AED' : '#0B0B15'}
      stroke={filled ? '#67E8F9' : '#334155'}
      strokeWidth="1.4"
    />
    <polygon
      points="12,5.5 17.5,12 12,18.5 6.5,12"
      fill={filled ? '#06B6D4' : '#111827'}
      fillOpacity={filled ? '0.45' : '0.65'}
      stroke={filled ? '#C4B5FD' : '#475569'}
      strokeWidth="0.95"
    />
    {filled && <circle cx="12" cy="12" r="2.2" fill="#F8FAFC" />}
  </svg>
);

export const CrimsonGateSigil: React.FC<IconProps> = ({ className = 'w-56 h-56' }) => (
  <svg viewBox="0 0 220 220" fill="none" className={`${className} animate-sigil-spin opacity-80`} aria-hidden="true">
    <circle cx="110" cy="110" r="104" stroke="#06B6D4" strokeOpacity="0.28" strokeWidth="1.4" />
    <circle cx="110" cy="110" r="90" stroke="#EF4444" strokeOpacity="0.24" strokeWidth="1.6" />
    <circle cx="110" cy="110" r="64" stroke="#A78BFA" strokeOpacity="0.28" strokeWidth="1.2" />
    <polygon points="110,24 184,152 36,152" stroke="#8B5CF6" strokeOpacity="0.26" strokeWidth="1.2" />
    <polygon points="110,196 184,68 36,68" stroke="#EF4444" strokeOpacity="0.22" strokeWidth="1.2" />
    <ellipse cx="110" cy="110" rx="18" ry="34" fill="#EF4444" fillOpacity="0.14" stroke="#EF4444" strokeOpacity="0.4" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* 4. RICH 2D SHADED BASE ORB EMBLEMS (NO BLUR, LAYERED LIGHT & AO)    */
/* ------------------------------------------------------------------ */

export const ShadowDeckEmblem: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="orbDeckFront" x1="11" y1="7" x2="25" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3B2378" />
        <stop offset="0.5" stopColor="#1B103D" />
        <stop offset="100%" stopColor="#070412" />
      </linearGradient>
    </defs>
    {/* Cast shadow polygon underneath stack */}
    <polygon points="7,13 28,9 32,27 11,32" fill="#010205" fillOpacity="0.88" />
    {/* Back card left */}
    <g transform="rotate(-13 12 18)">
      <polygon points="6,9 18,9 19,10 19,27 18,28 6,28 5,27 5,10" fill="#120E28" stroke="#6D28D9" strokeWidth="1.1" />
      <polygon points="6,9 18,9 18,10.5 6,10.5" fill="#A78BFA" fillOpacity="0.45" />
    </g>
    {/* Back card right */}
    <g transform="rotate(11 24 18)">
      <polygon points="18,8 30,8 31,9 31,26 30,27 18,27 17,26 17,9" fill="#181238" stroke="#7C3AED" strokeWidth="1.1" />
      <polygon points="18,8 30,8 30,9.5 18,9.5" fill="#C4B5FD" fillOpacity="0.4" />
    </g>
    {/* Center foreground card with chamfered corners + directional rim */}
    <polygon points="12.5,6.5 23.5,6.5 25.5,8.5 25.5,27.5 23.5,29.5 12.5,29.5 10.5,27.5 10.5,8.5" fill="url(#orbDeckFront)" stroke="#E0F2FE" strokeOpacity="0.85" strokeWidth="1.2" />
    <polygon points="12.5,6.5 23.5,6.5 24,8 12,8" fill="#FFFFFF" fillOpacity="0.32" />
    <polygon points="10.5,8.5 12,8 12,27 10.5,27.5" fill="#67E8F9" fillOpacity="0.32" />
    {/* Faceted central shadow crystal */}
    <polygon points="18,12 22,18 18,24 14,18" fill="#6D28D9" stroke="#DDD6FE" strokeWidth="0.9" />
    <polygon points="18,12 18,18 14,18" fill="#E9D5FF" />
    <polygon points="18,12 22,18 18,18" fill="#67E8F9" fillOpacity="0.85" />
    <polygon points="18,18 22,18 18,24" fill="#3B0764" />
    <circle cx="18" cy="18" r="1.3" fill="#FFFFFF" />
  </svg>
);

export const SummonPackEmblem: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="orbPackBody" x1="7" y1="4" x2="29" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3B2314" />
        <stop offset="0.45" stopColor="#1B1228" />
        <stop offset="100%" stopColor="#07050F" />
      </linearGradient>
      <linearGradient id="orbPackGold" x1="8" y1="6" x2="28" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FEF3C7" />
        <stop offset="0.5" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#78350F" />
      </linearGradient>
    </defs>
    {/* Cast AO shadow */}
    <polygon points="10,6 28,6 30.5,10 30.5,29 28,33.5 10,33.5 7.5,29 7.5,10" fill="#010205" fillOpacity="0.88" />
    {/* Pack body */}
    <path d="M9 4H27L29 8V28L27 32H9L7 28V8L9 4Z" fill="url(#orbPackBody)" stroke="url(#orbPackGold)" strokeWidth="1.5" strokeLinejoin="round" />
    {/* Top & bottom crimped seals */}
    <polygon points="8,4.5 28,4.5 28.5,8.5 7.5,8.5" fill="#F59E0B" fillOpacity="0.24" />
    <path d="M8 8.5H28M8 27.5H28" stroke="#FDE68A" strokeOpacity="0.72" strokeWidth="1.1" />
    {/* Crossed sealing chains */}
    <polygon points="7.5,11 28.5,23.5 28.5,25.5 7.5,13" fill="#030206" fillOpacity="0.75" />
    <polygon points="7.5,10 28.5,22.5 28.5,24.5 7.5,12" fill="url(#orbPackGold)" fillOpacity="0.9" />
    <polygon points="28.5,11 7.5,23.5 7.5,25.5 28.5,13" fill="#030206" fillOpacity="0.75" />
    <polygon points="28.5,10 7.5,22.5 7.5,24.5 28.5,12" fill="url(#orbPackGold)" fillOpacity="0.82" />
    {/* Central padlock seal diamond */}
    <polygon points="18,12 24,18 18,24 12,18" fill="#451A03" stroke="#FEF3C7" strokeWidth="1.2" />
    <polygon points="18,12 18,18 12,18" fill="#FDE68A" fillOpacity="0.88" />
    <polygon points="18,18 24,18 18,24" fill="#92400E" />
    <circle cx="18" cy="18" r="2" fill="#FFFFFF" />
  </svg>
);

export const SkillsConstellationEmblem: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="orbStarGrad" x1="5" y1="5" x2="27" y2="27" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="0.35" stopColor="#67E8F9" />
        <stop offset="0.75" stopColor="#8B5CF6" />
        <stop offset="100%" stopColor="#3B0764" />
      </linearGradient>
    </defs>
    <circle cx="17" cy="17" r="12.5" fill="#020206" fillOpacity="0.85" />
    <circle cx="16" cy="16" r="12.5" fill="#0B091C" stroke="#8B5CF6" strokeOpacity="0.65" strokeWidth="1.2" />
    <polygon points="16,4 26,21.5 6,21.5" stroke="#A78BFA" strokeOpacity="0.55" strokeWidth="1.1" />
    <polygon points="16,28 26,10.5 6,10.5" stroke="#06B6D4" strokeOpacity="0.55" strokeWidth="1.1" />
    {/* Faceted 4-point Arcane Star */}
    <polygon points="17,7 19.6,14.5 27,17 19.6,19.6 17,27 14.5,19.6 7,17 14.5,14.5" fill="#020107" fillOpacity="0.88" />
    <path d="M16 5.5L18.6 13.4L26.5 16L18.6 18.6L16 26.5L13.4 18.6L5.5 16L13.4 13.4L16 5.5Z" fill="url(#orbStarGrad)" stroke="#E9D5FF" strokeWidth="0.9" />
    <polygon points="16,5.5 16,16 13.4,13.4" fill="#FFFFFF" fillOpacity="0.85" />
    <polygon points="16,16 26.5,16 18.6,18.6" fill="#4C1D95" fillOpacity="0.85" />
    <circle cx="16" cy="16" r="2.1" fill="#FFFFFF" />
  </svg>
);

export const QuestsBurningScrollEmblem: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="orbScrollParch" x1="7" y1="6" x2="25" y2="26" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E293B" />
        <stop offset="0.55" stopColor="#0E1729" />
        <stop offset="100%" stopColor="#050811" />
      </linearGradient>
    </defs>
    {/* Cast shadow */}
    <polygon points="9,6 26,6 26.5,26 21,28.5 8,28.5" fill="#010205" fillOpacity="0.88" />
    {/* Scroll parchment body */}
    <path d="M8 6H24L25 10L23.5 14L25 18L23 24L20 26H8L7 22L8.5 16L7 10L8 6Z" fill="url(#orbScrollParch)" stroke="#67E8F9" strokeWidth="1.3" strokeLinejoin="round" />
    <polygon points="8.5,7 19,7 11,18 8.5,16" fill="#E0F2FE" fillOpacity="0.1" />
    {/* Top & bottom carved wooden/steel scroll rods */}
    <rect x="6" y="4" width="20" height="3.2" rx="1" fill="#1E293B" stroke="#E0F2FE" strokeWidth="1" />
    <rect x="6" y="25" width="18" height="3.2" rx="1" fill="#1E293B" stroke="#F59E0B" strokeWidth="1" />
    {/* Glowing rune lines */}
    <path d="M11 11.5H20M11 15.5H18M11 19.5H15.5" stroke="#67E8F9" strokeWidth="1.5" strokeLinecap="round" />
    {/* Burning crimson wax seal + ember flame */}
    <polygon points="19.5,14.5 22.5,18.5 21,22 18,22 16.5,18.5" fill="#F97316" fillOpacity="0.85" />
    <circle cx="19.5" cy="20.2" r="2.4" fill="#DC2626" stroke="#FEF3C7" strokeWidth="0.9" />
    <circle cx="19" cy="19.5" r="0.8" fill="#FEF3C7" />
  </svg>
);

export const BaseCitadelIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path d="M3 24H25M5 21H23" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M6 21V11L8 9V6L10.5 7.5V12H8" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M22 21V11L20 9V6L17.5 7.5V12H20" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M10.5 21V13.5L14 10L17.5 13.5V21" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <polygon points="14,3 16.5,6 14,8.5 11.5,6" fill="currentColor" fillOpacity="0.9" />
    <ellipse cx="14" cy="17" rx="1.8" ry="3" fill="currentColor" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);

export const DeckTarotIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="6" width="11" height="16" rx="1" transform="rotate(-10 4 6)" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2" />
    <rect x="13" y="5" width="11" height="16" rx="1" transform="rotate(9 13 5)" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.75" strokeWidth="1.2" />
    <rect x="8.5" y="5.5" width="12" height="18" rx="1" fill="#0B0B16" stroke="currentColor" strokeWidth="1.6" />
    <path d="M11 14.5C12.3 12.7 13.3 12 14.5 12C15.7 12 16.7 12.7 18 14.5C16.7 16.3 15.7 17 14.5 17C13.3 17 12.3 16.3 11 14.5Z" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="14.5" cy="14.5" r="1.5" fill="currentColor" />
  </svg>
);

export const ProfileMonarchMaskIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path d="M14 2.5L22.5 8.5L24 19L19.5 24.5H8.5L4 19L5.5 8.5L14 2.5Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <polygon points="14,5 16.5,8.5 14,11.5 11.5,8.5" fill="currentColor" />
    <path d="M7.5 12.5L14 14.5L20.5 12.5L18.5 21.5L14 23.5L9.5 21.5L7.5 12.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M10 15.5L12.5 16.2M18 15.5L15.5 16.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const GearIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M10.2 2.5H13.8L14.5 5.2C15.2 5.4 15.9 5.8 16.5 6.3L19.1 5.2L21 8.3L18.8 10.1C19 10.7 19.1 11.3 19.1 12C19.1 12.7 19 13.3 18.8 13.9L21 15.7L19.1 18.8L16.5 17.7C15.9 18.2 15.2 18.6 14.5 18.8L13.8 21.5H10.2L9.5 18.8C8.8 18.6 8.1 18.2 7.5 17.7L4.9 18.8L3 15.7L5.2 13.9C5 13.3 4.9 12.7 4.9 12C4.9 11.3 5 10.7 5.2 10.1L3 8.3L4.9 5.2L7.5 6.3C8.1 5.8 8.8 5.4 9.5 5.2L10.2 2.5Z"
      fill="#1E293B"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="3.4" fill="#0B0E18" stroke="#67E8F9" strokeWidth="1.3" />
    <circle cx="12" cy="12" r="1.2" fill="#E0F2FE" />
  </svg>
);

export const CloseRuneIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <polygon points="12,2.5 21.5,12 12,21.5 2.5,12" fill="#080B14" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.1" />
    <path d="M8.8 8.8L15.2 15.2M15.2 8.8L8.8 15.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="12" cy="12" r="1.1" fill="currentColor" />
  </svg>
);

export const CheckRuneIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <polygon points="10,1.5 18.5,10 10,18.5 1.5,10" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.2" />
    <path d="M6.2 10.2L8.8 12.8L13.8 7.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const StanceAggressiveIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <StrikeSwordIcon className={className} />
);

export const StanceDefensiveIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <GuardShieldIcon className={className} />
);

export const StanceBalancedIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <ChannelEyeIcon className={className} />
);

export const LockedRunePadlockIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M8 11V7.5A4 4 0 0 1 16 7.5V11" stroke="currentColor" strokeWidth="1.7" />
    <rect x="5" y="11" width="14" height="10" rx="1.5" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
    <polygon points="12,13.5 14,16 12,18.5 10,16" fill="currentColor" />
  </svg>
);

export const WorldAstralBackdrop: React.FC<IconProps> = ({ className = 'w-[420px] h-[420px]' }) => (
  <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden="true">
    <circle cx="200" cy="200" r="190" stroke="#8B5CF6" strokeOpacity="0.16" strokeWidth="1.4" />
    <circle cx="200" cy="200" r="165" stroke="#06B6D4" strokeOpacity="0.12" strokeWidth="1.1" />
    <circle cx="200" cy="200" r="132" stroke="#8B5CF6" strokeOpacity="0.18" strokeWidth="1.6" />
    <polygon points="200,26 350,286 50,286" stroke="#8B5CF6" strokeOpacity="0.13" strokeWidth="1.1" />
    <polygon points="200,374 350,114 50,114" stroke="#06B6D4" strokeOpacity="0.11" strokeWidth="1.1" />
  </svg>
);

export const MonolithHorizonSvg: React.FC<IconProps> = ({ className = 'w-full h-56' }) => (
  <svg viewBox="0 0 430 220" preserveAspectRatio="none" fill="none" className={className} aria-hidden="true">
    <path
      d="M0 220V145L28 110L48 135V72L76 34L98 78V152L134 128L156 158V88L182 52L204 94V156L228 140L256 76L284 42L308 92V150L342 122L364 148V64L394 26L416 74V138L430 124V220H0Z"
      fill="#161436"
      fillOpacity="0.35"
    />
    <path d="M76 34V185M182 52V188M284 42V186M394 26V182" stroke="#06B6D4" strokeOpacity="0.16" strokeWidth="1" />
  </svg>
);

export const VexBossCrestSvg: React.FC<IconProps> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="vexAura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#EF4444" stopOpacity="0.55" />
        <stop offset="65%" stopColor="#7F1D1D" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#07070D" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="vexCloak" x1="30" y1="22" x2="90" y2="104" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4A0E1B" />
        <stop offset="0.5" stopColor="#1D0A16" />
        <stop offset="1" stopColor="#07070D" />
      </linearGradient>
    </defs>
    <circle cx="60" cy="60" r="54" fill="url(#vexAura)" />
    <path d="M60 8A52 52 0 0 1 108 44L102 47A46 46 0 0 0 60 14Z" fill="#F59E0B" fillOpacity="0.55" />
    <path d="M60 8A52 52 0 0 0 12 44L18 47A46 46 0 0 1 60 14Z" fill="#EF4444" fillOpacity="0.6" />
    <path d="M60 112A52 52 0 0 1 16 82L22 79A46 46 0 0 0 60 106Z" fill="#EF4444" fillOpacity="0.5" />
    <path d="M60 112A52 52 0 0 0 104 82L98 79A46 46 0 0 1 60 106Z" fill="#F59E0B" fillOpacity="0.5" />
    <path d="M60 16L90 40L98 92L76 106H44L22 92L30 40L60 16Z" fill="url(#vexCloak)" stroke="#F59E0B" strokeOpacity="0.72" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M36 56L60 44L84 56L75 88L60 98L45 88L36 56Z" fill="#0A0610" stroke="#EF4444" strokeWidth="1.6" />
    <polygon points="18,44 35,52 26,68" fill="#F59E0B" fillOpacity="0.85" />
    <polygon points="102,44 85,52 94,68" fill="#F59E0B" fillOpacity="0.85" />
    <path d="M44 63L55 67L46 70Z" fill="#FCA5A5" />
    <path d="M76 63L65 67L74 70Z" fill="#FCA5A5" />
    <path d="M60 26L66 37L60 46L54 37L60 26Z" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1" />
  </svg>
);

export const CardRarityGem: React.FC<{ rarity: CardRarity; className?: string }> = ({
  rarity,
  className = 'w-3.5 h-3.5',
}) => {
  const colors: Record<CardRarity, { fill: string; stroke: string; core: string }> = {
    COMMON: { fill: '#475569', stroke: '#CBD5E1', core: '#E2E8F0' },
    RARE: { fill: '#0284C7', stroke: '#67E8F9', core: '#ECFEFF' },
    MYTHIC: { fill: '#7C3AED', stroke: '#FDE68A', core: '#F3E8FF' },
    EPIC: { fill: '#7C3AED', stroke: '#DDD6FE', core: '#F5F3FF' },
    LEGENDARY: { fill: '#D97706', stroke: '#FEF3C7', core: '#FFFBEB' },
    SHADOW: { fill: '#4C1D95', stroke: '#EF4444', core: '#E9D5FF' },
  };
  const c = colors[rarity];
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      {(rarity === 'LEGENDARY' || rarity === 'MYTHIC') && (
        <path
          d="M8 0.5V2.5M8 13.5V15.5M0.5 8H2.5M13.5 8H15.5"
          stroke={rarity === 'MYTHIC' ? '#FDE68A' : '#FDE68A'}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      )}
      <polygon points="8,1.5 14,8 8,14.5 2,8" fill={c.fill} stroke={c.stroke} strokeWidth="1.2" />
      <polygon points="8,4.2 11.2,8 8,11.8 4.8,8" fill={c.core} fillOpacity="0.88" />
    </svg>
  );
};

export type CardArchetype = 'knight' | 'hound' | 'shadow' | 'guardian' | 'arcane' | 'reaver';

export function resolveCardArchetype(name: string, special: CardSpecial, rarity: CardRarity): CardArchetype {
  if (rarity === 'SHADOW') return 'shadow';
  const lower = name.toLowerCase();
  if (lower.includes('igris') || lower.includes('sovereign') || lower.includes('knight') || lower.includes('blade')) {
    return 'knight';
  }
  if (lower.includes('wolf') || lower.includes('cerberus') || lower.includes('fang')) return 'hound';
  if (lower.includes('reaver') || lower.includes('leech')) return 'reaver';
  if (special === 'Shield' || lower.includes('ruler') || lower.includes('aegis') || lower.includes('ward')) {
    return 'guardian';
  }
  if (
    special === 'Heal' ||
    special === 'Drain' ||
    special === 'Steal' ||
    lower.includes('elixir') ||
    lower.includes('pulse') ||
    lower.includes('extraction')
  ) {
    return 'arcane';
  }
  return 'knight';
}

export const CardArchetypeArt: React.FC<{
  name: string;
  special: CardSpecial;
  rarity: CardRarity;
  className?: string;
}> = ({ name, special, rarity, className = 'w-full h-full' }) => {
  const archetype = resolveCardArchetype(name, special, rarity);
  const isShadow = rarity === 'SHADOW';
  const isHeal = special === 'Heal';
  const reactUid = useId().replace(/:/g, '');
  const uid = `${archetype}-${isShadow ? 'shd' : isHeal ? 'heal' : 'std'}-${reactUid}`;

  return (
    <svg viewBox="0 0 120 96" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`sky-${uid}`} cx="50%" cy="38%" r="68%">
          <stop
            offset="0%"
            stopColor={
              isShadow
                ? '#7C3AED'
                : archetype === 'hound' || archetype === 'reaver'
                  ? '#F97316'
                  : archetype === 'guardian'
                    ? '#06B6D4'
                    : archetype === 'arcane'
                      ? isHeal
                        ? '#10B981'
                        : '#8B5CF6'
                      : '#DC2626'
            }
            stopOpacity="0.72"
          />
          <stop
            offset="48%"
            stopColor={
              isShadow
                ? '#3B0764'
                : archetype === 'hound' || archetype === 'reaver'
                  ? '#7F1D1D'
                  : archetype === 'guardian'
                    ? '#0E7490'
                    : archetype === 'arcane'
                      ? isHeal
                        ? '#065F46'
                        : '#3B0764'
                      : '#450A0A'
            }
            stopOpacity="0.68"
          />
          <stop offset="100%" stopColor="#04050B" stopOpacity="1" />
        </radialGradient>

        <linearGradient id={`steel-${uid}`} x1="0" y1="0" x2="120" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="45%" stopColor="#475569" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>

        <linearGradient id={`crimson-${uid}`} x1="60" y1="8" x2="60" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCA5A5" />
          <stop offset="35%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#450A0A" />
        </linearGradient>

        <linearGradient id={`gold-${uid}`} x1="20" y1="10" x2="100" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="48%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>

        <linearGradient id={`sheen-${uid}`} x1="0" y1="0" x2="120" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.2" />
          <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.14" />
        </linearGradient>
      </defs>

      <rect width="120" height="96" fill={`url(#sky-${uid})`} />
      {/* Dynamic cel-shaded radial burst beams */}
      <polygon points="60,46 0,6 22,0" fill="#FFFFFF" fillOpacity="0.1" />
      <polygon points="60,46 120,6 98,0" fill="#FFFFFF" fillOpacity="0.1" />
      <polygon points="60,46 0,58 0,38" fill="#FFFFFF" fillOpacity="0.08" />
      <polygon points="60,46 120,58 120,38" fill="#FFFFFF" fillOpacity="0.08" />
      <polygon
        points="0,96 0,66 16,52 28,62 44,40 58,56 76,38 92,58 106,46 120,60 120,96"
        fill="#090712"
        fillOpacity="0.9"
      />
      <polygon points="0,96 0,76 26,64 52,78 82,62 120,76 120,96" fill="#040409" />

      {archetype === 'knight' && (
        <>
          <circle cx="60" cy="36" r="27" fill="#EA580C" fillOpacity="0.45" />
          <circle cx="60" cy="36" r="21" fill="#0B0612" stroke="#F97316" strokeWidth="2.2" />
          {/* Flowing Crimson Cape & Armored Shoulders */}
          <path d="M14 94C12 66 28 54 18 30C30 40 35 58 30 78L44 94H14Z" fill="#DC2626" stroke="#06040D" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M106 94C108 66 92 54 102 30C90 40 85 58 90 78L76 94H106Z" fill="#991B1B" stroke="#06040D" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M60 11C70 3 94 7 103 24C88 18 76 22 68 31L60 24Z" fill={`url(#crimson-${uid})`} stroke="#06040D" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="16,70 42,48 48,90 18,95" fill="#1E1830" stroke="#06040D" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="104,70 78,48 72,90 102,95" fill="#141022" stroke="#06040D" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="22,66 40,52 37,62 24,72" fill="#EF4444" />
          <polygon points="98,66 80,52 83,62 96,72" fill="#B91C1C" />
          <polygon points="36,54 60,44 84,54 78,95 42,95" fill="#110D1E" stroke="#06040D" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Horned Dark Knight Helm */}
          <polygon points="46,24 35,6 50,17" fill="#E2E8F0" stroke="#06040D" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="74,24 85,6 70,17" fill="#94A3B8" stroke="#06040D" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="60,11 74,24 70,46 60,53 50,46 46,24" fill="#231B38" stroke="#06040D" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="60,11 74,24 70,46 60,53" fill="#0D0916" fillOpacity="0.65" />
          {/* Expressive Glowing Crimson Eyes */}
          <polygon points="48,30 59,34 59,38 49,36" fill="#FF4500" />
          <polygon points="72,30 61,34 61,38 71,36" fill="#FF4500" />
          <polygon points="51,32 57,34 52,35" fill="#FFFBEB" />
          <polygon points="69,32 63,34 68,35" fill="#FFFBEB" />
          {/* Red Greatsword */}
          <polygon points="60,36 66,46 64,95 56,95 54,46" fill={`url(#steel-${uid})`} stroke="#06040D" strokeWidth="2.2" />
          <polygon points="60,36 66,46 64,95 60,95" fill="#EF4444" fillOpacity="0.72" />
          <polygon points="39,51 81,51 74,57 46,57" fill={`url(#gold-${uid})`} stroke="#06040D" strokeWidth="1.8" />
          <polygon points="60,48 64.5,54 60,60 55.5,54" fill="#EF4444" stroke="#FEF2F2" strokeWidth="1" />
        </>
      )}

      {archetype === 'hound' && (
        <>
          <circle cx="60" cy="46" r="32" fill="#F97316" fillOpacity="0.4" />
          <path d="M14 42L28 14L42 25L60 8L78 25L92 14L106 42L90 68L60 90L30 68L14 42Z" fill="#B91C1C" stroke="#06040D" strokeWidth="2.4" strokeLinejoin="round" />
          <path
            d="M24 24L44 10L53 28H67L76 10L96 24L84 60L60 86L36 60L24 24Z"
            fill="#1A0A12"
            stroke="#06040D"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <polygon points="44,10 53,28 40,30" fill="#EA580C" />
          <polygon points="76,10 67,28 80,30" fill="#C2410C" />
          <polygon points="50,32 60,26 70,32 64,56 56,56" fill="#3B0D18" stroke="#06040D" strokeWidth="1.8" />
          {/* Expressive Glowing Predator Eyes */}
          <polygon points="35,38 54,45 41,52" fill="#FF7A00" stroke="#06040D" strokeWidth="1.5" />
          <polygon points="85,38 66,45 79,52" fill="#FF7A00" stroke="#06040D" strokeWidth="1.5" />
          <polygon points="40,41 49,45 43,48" fill="#FFFBEB" />
          <polygon points="80,41 71,45 77,48" fill="#FFFBEB" />
          {/* Razor Fangs */}
          <polygon points="42,59 48,77 54,62 60,81 66,62 72,77 78,59 69,66 60,64 51,66" fill="#F8FAFC" stroke="#06040D" strokeWidth="1.6" strokeLinejoin="round" />
        </>
      )}

      {archetype === 'shadow' && (
        <>
          {/* Obsidian Shadow Dragon / Monarch */}
          <circle cx="60" cy="40" r="30" fill="#6D28D9" fillOpacity="0.52" />
          <circle cx="60" cy="40" r="23" fill="#030207" stroke="#A855F7" strokeWidth="2.2" />
          <path d="M8 94C6 60 28 48 12 18C28 30 34 52 28 74L42 94H8Z" fill="#4C1D95" stroke="#06040D" strokeWidth="2.2" />
          <path d="M112 94C114 60 92 48 108 18C92 30 86 52 92 74L78 94H112Z" fill="#6D28D9" stroke="#06040D" strokeWidth="2.2" />
          <polygon points="10,12 31,24 23,31 37,44 15,34 25,25" fill="#EF4444" stroke="#06040D" strokeWidth="1.4" />
          <polygon points="110,12 89,24 97,31 83,44 105,34 95,25" fill="#C4B5FD" stroke="#06040D" strokeWidth="1.4" />
          <polygon points="22,94 34,54 16,22 42,32 60,12 78,32 104,22 86,54 98,94" fill="#0A0616" stroke="#06040D" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="36,30 18,5 46,21" fill="#4C1D95" stroke="#06040D" strokeWidth="2" />
          <polygon points="84,30 102,5 74,21" fill="#4C1D95" stroke="#06040D" strokeWidth="2" />
          <polygon points="40,34 60,22 80,34 74,66 60,82 46,66" fill="#05020C" stroke="#A78BFA" strokeWidth="1.8" />
          <polygon points="44,40 57,46 46,52" fill="#E879F9" />
          <polygon points="76,40 63,46 74,52" fill="#E879F9" />
          <polygon points="47,44 54,46 48,48" fill="#FFFFFF" />
          <polygon points="73,44 66,46 72,48" fill="#FFFFFF" />
          <polygon points="48,66 52,75 56,67 60,78 64,67 68,75 72,66" fill="#F3E8FF" stroke="#06040D" strokeWidth="1.2" />
          <polygon points="60,52 65,59 60,66 55,59" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1" />
        </>
      )}

      {archetype === 'guardian' && (
        <>
          <polygon points="6,92 22,24 38,92" fill="#0284C7" fillOpacity="0.6" />
          <polygon points="114,92 98,24 82,92" fill="#0284C7" fillOpacity="0.6" />
          {/* Winged Shield Guardian Wings */}
          <polygon points="24,42 3,22 12,58 29,65" fill="#38BDF8" stroke="#06040D" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="96,42 117,22 108,58 91,65" fill="#0284C7" stroke="#06040D" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="60,4 72,15 69,34 51,34 48,15" fill={`url(#steel-${uid})`} stroke="#06040D" strokeWidth="2.2" />
          <polygon points="52,18 68,18 66,22 54,22" fill="#67E8F9" />
          {/* Heavy Heater Shield */}
          <path
            d="M60 22C47 28 34 29 25 26L28 57C31 74 43 85 60 92C77 85 89 74 92 57L95 26C86 29 73 28 60 22Z"
            fill="#07223B"
            stroke="#06040D"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M60 28C49 33 38 34 31 32L33.5 56C36 70 46.5 79 60 84.5C73.5 79 84 70 86.5 56L89 32C82 34 71 33 60 28Z"
            fill="#0EA5E9"
            fillOpacity="0.68"
            stroke="#E0F2FE"
            strokeWidth="1.4"
          />
          <polygon points="60,37 72,56 60,75 48,56" fill="#67E8F9" stroke="#06040D" strokeWidth="1.6" />
          <polygon points="60,37 72,56 60,56" fill="#ECFEFF" />
        </>
      )}

      {archetype === 'arcane' && (
        <>
          <circle cx="60" cy="48" r="34" fill={isHeal ? '#10B981' : '#8B5CF6'} fillOpacity="0.38" />
          <path
            d="M16 74C22 44 42 26 78 20C52 34 34 50 26 78Z"
            fill={isHeal ? '#34D399' : '#A855F7'}
            fillOpacity="0.68"
          />
          <path
            d="M104 74C98 44 78 26 42 20C68 34 86 50 94 78Z"
            fill="#06B6D4"
            fillOpacity="0.58"
          />
          {/* Hooded Arcane Mage */}
          <polygon points="60,8 85,32 95,94 25,94 35,32" fill="#170E2E" stroke="#06040D" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="43,32 60,17 77,32 70,58 50,58" fill="#05020C" stroke="#A78BFA" strokeWidth="1.4" />
          <path
            d="M44 36C49 29 54 27 60 27C66 27 71 29 76 36C71 43 66 45 60 45C54 45 49 43 44 36Z"
            fill="#3B0764"
            stroke="#DDD6FE"
            strokeWidth="1.3"
          />
          <circle cx="60" cy="36" r="5" fill={isHeal ? '#10B981' : '#A855F7'} />
          <polygon points="60,31 62.6,36 60,41 57.4,36" fill="#FFFFFF" />
          <circle cx="60" cy="67" r="14" fill={isHeal ? '#059669' : '#6D28D9'} stroke="#06040D" strokeWidth="2" />
          <polygon points="60,55 69,67 60,79 51,67" fill={isHeal ? '#6EE7B7' : '#C4B5FD'} />
          <polygon points="60,60 65,67 60,74 55,67" fill="#FFFFFF" />
        </>
      )}

      {archetype === 'reaver' && (
        <>
          <circle cx="60" cy="48" r="28" fill="#991B1B" fillOpacity="0.62" />
          <polygon points="18,14 36,16 86,66 74,78 24,28" fill={`url(#gold-${uid})`} stroke="#06040D" strokeWidth="2.2" />
          <polygon points="102,14 84,16 34,66 46,78 96,28" fill={`url(#crimson-${uid})`} stroke="#06040D" strokeWidth="2.2" />
          <polygon points="60,30 69,48 60,66 51,48" fill="#EF4444" stroke="#06040D" strokeWidth="1.8" />
          <polygon points="60,36 65,48 60,48" fill="#FEF3C7" />
        </>
      )}

      <polygon points="0,32 76,0 104,8 12,62" fill="#FFFFFF" fillOpacity="0.12" />
      <rect width="120" height="96" fill={`url(#sheen-${uid})`} />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* 5. VICTORY SCREEN SOLID 2D ICONS & OPPONENT FANNED CARD BACKS      */
/* ------------------------------------------------------------------ */

export const TrophySolidIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M5 4H19V9C19 12.8 16 15.5 12 15.5C8 15.5 5 12.8 5 9V4Z" fill="#FBBF24" stroke="#78350F" strokeWidth="1.4" />
    <path d="M5 6H2.5C2.5 10 4.5 11.5 6 11.5M19 6H21.5C21.5 10 19.5 11.5 18 11.5" stroke="#FDE68A" strokeWidth="1.8" strokeLinecap="round" />
    <rect x="10" y="15.5" width="4" height="3.5" fill="#D97706" />
    <polygon points="7,19 17,19 18.5,21.5 5.5,21.5" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.1" />
    <polygon points="7,5.5 11,5.5 9,12 7,10" fill="#FFFFFF" fillOpacity="0.45" />
  </svg>
);

export const HeartSolidIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 20.5C12 20.5 3.5 15 3.5 8.8C3.5 5.8 5.8 3.8 8.3 3.8C10 3.8 11.4 4.7 12 6C12.6 4.7 14 3.8 15.7 3.8C18.2 3.8 20.5 5.8 20.5 8.8C20.5 15 12 20.5 12 20.5Z"
      fill="#FB7185"
      stroke="#881337"
      strokeWidth="1.4"
    />
    <polygon points="6.5,7 9.5,5.5 8,9.5 6,9" fill="#FFF1F2" fillOpacity="0.65" />
  </svg>
);

export const HammerSolidIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <polygon points="10,4 19,13 15.5,16.5 6.5,7.5" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.4" />
    <polygon points="10,4 14.5,8.5 11,12 6.5,7.5" fill="#FFFFFF" fillOpacity="0.55" />
    <path d="M12 13L4.5 20.5" stroke="#D97706" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M12 13L4.5 20.5" stroke="#FEF3C7" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

export const ShieldSolidIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 3L19.5 6V11.5C19.5 16.2 16.2 19.8 12 21.5C7.8 19.8 4.5 16.2 4.5 11.5V6L12 3Z"
      fill="#38BDF8"
      stroke="#0C4A6E"
      strokeWidth="1.4"
    />
    <polygon points="12,5 17.5,7.2 12,13 6.5,7.2" fill="#E0F2FE" fillOpacity="0.55" />
  </svg>
);

export const SkullSolidIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 3.5C7.8 3.5 5 6.6 5 10.6C5 13 6.2 14.8 7.6 15.8V19.5H16.4V15.8C17.8 14.8 19 13 19 10.6C19 6.6 16.2 3.5 12 3.5Z"
      fill="#E2E8F0"
      stroke="#1E1B4B"
      strokeWidth="1.4"
    />
    <circle cx="9.2" cy="11" r="1.8" fill="#1E1B4B" />
    <circle cx="14.8" cy="11" r="1.8" fill="#1E1B4B" />
    <polygon points="12,13 13,15 11,15" fill="#1E1B4B" />
    <path d="M10 17.5V19.5M12 17.5V19.5M14 17.5V19.5" stroke="#475569" strokeWidth="1.2" />
  </svg>
);

export const LaurelWreathSvg: React.FC<IconProps> = ({ className = 'w-64 h-44' }) => (
  <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
    <g fill="#FFFFFF" fillOpacity="0.16">
      <path d="M52 130C34 114 26 84 34 52C38 72 46 86 58 96C46 98 40 112 52 130Z" />
      <path d="M40 100C22 86 18 60 28 32C30 50 36 64 46 74C36 78 32 88 40 100Z" />
      <path d="M48 70C36 54 38 30 54 12C50 28 52 44 60 54C50 56 46 62 48 70Z" />
      <path d="M188 130C206 114 214 84 206 52C202 72 194 86 182 96C194 98 200 112 188 130Z" />
      <path d="M200 100C218 86 222 60 212 32C210 50 204 64 194 74C204 78 208 88 200 100Z" />
      <path d="M192 70C204 54 202 30 186 12C190 28 188 44 180 54C190 56 194 62 192 70Z" />
    </g>
  </svg>
);

export const OpponentCardBackStack: React.FC<{ count?: number; className?: string }> = ({
  count = 5,
  className = '',
}) => {
  const visible = Math.max(1, Math.min(5, count));
  const angles = [-14, -7, 0, 7, 14];
  const offsets = [4, 1, 0, 1, 4];
  return (
    <div className={`flex items-center justify-center ${className}`} aria-hidden="true">
      {Array.from({ length: visible }, (_, idx) => (
        <div
          key={idx}
          className="relative -ml-3 first:ml-0 w-[26px] h-[36px] rounded-[4px] border border-[#F59E0B]/80"
          style={{
            transform: `rotate(${angles[idx]}deg) translateY(${offsets[idx]}px)`,
            background: 'linear-gradient(155deg, #3B185F 0%, #1B0B33 65%, #090414 100%)',
            boxShadow: '2px 3px 0 rgba(2,2,8,0.85)',
          }}
        >
          <svg viewBox="0 0 24 32" fill="none" className="w-full h-full">
            <rect x="2.5" y="2.5" width="19" height="27" rx="2" stroke="#FDE68A" strokeOpacity="0.45" strokeWidth="1" />
            <path d="M7 9L12 13L17 9L15 16L12 22L9 16L7 9Z" fill="#F59E0B" fillOpacity="0.72" />
            <circle cx="12" cy="15" r="2.2" fill="#FEF3C7" />
          </svg>
        </div>
      ))}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 6. OBSIDIAN FOIL PACK, CARD BACK, RARITY BURSTS & SKILL MEDALLIONS */
/* ------------------------------------------------------------------ */

export const PackFoilSvg: React.FC<{
  splitHalf?: 'full' | 'top' | 'bottom';
  className?: string;
}> = ({ splitHalf = 'full', className = 'w-[180px] h-[250px]' }) => {
  const uid = useId().replace(/:/g, '');
  // Deterministic jagged sawtooth top & bottom foil crimp points
  const topCrimps = Array.from({ length: 14 }, (_, i) => {
    const x1 = 16 + i * 10.5;
    const x2 = x1 + 5.25;
    return `${x1.toFixed(1)},12 ${x2.toFixed(1)},5`;
  }).join(' ');
  const botCrimps = Array.from({ length: 14 }, (_, i) => {
    const x1 = 16 + (13 - i) * 10.5 + 10.5;
    const x2 = x1 - 5.25;
    return `${x1.toFixed(1)},238 ${x2.toFixed(1)},245`;
  }).join(' ');

  const clipPoly =
    splitHalf === 'top'
      ? 'polygon(0 0, 100% 0, 100% 47%, 78% 51%, 56% 44%, 34% 52%, 14% 46%, 0 49%)'
      : splitHalf === 'bottom'
        ? 'polygon(0 49%, 14% 46%, 34% 52%, 56% 44%, 78% 51%, 100% 47%, 100% 100%, 0 100%)'
        : undefined;

  return (
    <div
      className={`relative select-none ${className}`}
      style={clipPoly ? { clipPath: clipPoly } : undefined}
    >
      <svg viewBox="0 0 180 250" fill="none" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id={`packWrapper-${uid}`} x1="18" y1="12" x2="164" y2="238" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B1D6E" />
            <stop offset="0.38" stopColor="#1B0B38" />
            <stop offset="0.78" stopColor="#0E0522" />
            <stop offset="1" stopColor="#05020C" />
          </linearGradient>
          <linearGradient id={`packGold-${uid}`} x1="20" y1="10" x2="160" y2="240" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="0.35" stopColor="#F59E0B" />
            <stop offset="0.7" stopColor="#B45309" />
            <stop offset="1" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id={`packWell-${uid}`} x1="34" y1="36" x2="146" y2="214" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#05020E" />
            <stop offset="0.6" stopColor="#130829" />
            <stop offset="1" stopColor="#26104C" />
          </linearGradient>
        </defs>

        {/* Heavy Cast Drop Polygon */}
        {splitHalf === 'full' && (
          <polygon
            points="24,18 172,18 172,244 24,244"
            fill="#020107"
            fillOpacity="0.88"
          />
        )}

        {/* 2.5D Thickness Edge */}
        <polygon
          points="20,14 166,14 168,240 20,240"
          fill="#2E1065"
          stroke="#0A0416"
          strokeWidth="1"
        />

        {/* Sawtooth Crimped Metallic Foil Wrapper */}
        <polygon
          points={`16,12 ${topCrimps} 164,12 164,238 ${botCrimps} 16,238`}
          fill={`url(#packWrapper-${uid})`}
          stroke={`url(#packGold-${uid})`}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Crimped Foil Top & Bottom Rib Bands */}
        <rect x="16" y="13" width="148" height="17" fill="#F59E0B" fillOpacity="0.16" />
        <rect x="16" y="220" width="148" height="17" fill="#7C3AED" fillOpacity="0.22" />
        <path d="M16 30H164M16 220H164" stroke="#FDE68A" strokeOpacity="0.58" strokeWidth="1.2" />
        <path d="M22 18V27M34 18V27M46 18V27M58 18V27M70 18V27M82 18V27M94 18V27M106 18V27M118 18V27M130 18V27M142 18V27M154 18V27" stroke="#FDE68A" strokeOpacity="0.34" strokeWidth="1" />
        <path d="M22 223V232M34 223V232M46 223V232M58 223V232M70 223V232M82 223V232M94 223V232M106 223V232M118 223V232M130 223V232M142 223V232M154 223V232" stroke="#C084FC" strokeOpacity="0.35" strokeWidth="1" />

        {/* Subtle Solid Foil Fold Facet Lines (No Blur) */}
        <polygon points="16,30 48,30 16,74" fill="#FFFFFF" fillOpacity="0.08" />
        <polygon points="164,220 132,220 164,176" fill="#A855F7" fillOpacity="0.16" />
        <path d="M18 32L36 52M162 32L144 52M18 218L36 198M162 218L144 198" stroke="#E0F2FE" strokeOpacity="0.25" strokeWidth="1" />

        {/* Recessed Inner Panel with Ambient Occlusion */}
        <polygon
          points="36,42 144,42 152,50 152,200 144,208 36,208 28,200 28,50"
          fill={`url(#packWell-${uid})`}
          stroke="#05020C"
          strokeWidth="2"
        />
        {/* Inner AO shadow rim top-left, violet catchlight bottom-right */}
        <path d="M30 198V51L37 44H142" stroke="#020107" strokeWidth="2.4" />
        <path d="M150 52V199L143 206H38" stroke="#A855F7" strokeOpacity="0.48" strokeWidth="1.5" />

        {/* Outer Arcane Frame Ring */}
        <circle cx="90" cy="125" r="46" fill="#0B041B" stroke={`url(#packGold-${uid})`} strokeWidth="2.2" />
        <circle cx="90" cy="125" r="38" stroke="#67E8F9" strokeOpacity="0.48" strokeWidth="1.1" />
        <polygon points="90,71 136,125 90,179 44,125" stroke="#FDE68A" strokeOpacity="0.45" strokeWidth="1.1" />

        {/* Embossed Central Gold/Cyan Arcane Sigil */}
        <polygon points="92,83 122,127 92,171 62,127" fill="#020107" fillOpacity="0.88" />
        <polygon points="90,81 120,125 90,169 60,125" fill="#1C0B3B" stroke="#FEF3C7" strokeWidth="1.4" />
        {/* Directional Facets */}
        <polygon points="90,81 90,125 60,125" fill="#FDE68A" />
        <polygon points="90,81 120,125 90,125" fill="#67E8F9" />
        <polygon points="60,125 90,125 90,169" fill="#9333EA" />
        <polygon points="90,125 120,125 90,169" fill="#4C1D95" />
        {/* Inner Crown Horned Seal */}
        <polygon points="90,99 106,125 90,151 74,125" fill="#0D0521" stroke="#FEF3C7" strokeWidth="1.2" />
        <polygon points="90,104 97,125 90,146 83,125" fill="#FFFFFF" fillOpacity="0.92" />
        <circle cx="90" cy="125" r="4.2" fill="#06B6D4" stroke="#FFFFFF" strokeWidth="1" />

        {/* Warm Gold Top-Left Specular Glint + Corner Rivets */}
        <circle cx="36" cy="50" r="2.2" fill="#FEF3C7" />
        <circle cx="144" cy="50" r="2.2" fill="#F59E0B" />
        <circle cx="36" cy="200" r="2.2" fill="#A855F7" />
        <circle cx="144" cy="200" r="2.2" fill="#67E8F9" />
      </svg>

      {/* Diagonal Animated Gloss Sheen (Transform & Opacity only) */}
      {splitHalf === 'full' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-4 inset-x-4 overflow-hidden"
        >
          <div
            className="animate-pack-sheen w-16 h-full -skew-x-20"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(254, 243, 199, 0.34) 48%, rgba(255, 255, 255, 0.55) 55%, transparent 100%)',
            }}
          />
        </div>
      )}
    </div>
  );
};

export const PackPlasmaBurstSvg: React.FC<IconProps> = ({ className = 'w-72 h-72' }) => (
  <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
    <polygon points="120,4 134,92 192,26 146,104 236,104 152,126 226,184 140,146 158,236 120,154 82,236 100,146 14,184 88,126 4,104 94,104 48,26 106,92" fill="#9333EA" fillOpacity="0.88" />
    <polygon points="120,26 130,98 176,50 140,110 212,118 144,130 196,178 134,140 132,216 120,146 108,216 106,140 44,178 96,130 28,118 100,110 64,50 110,98" fill="#F59E0B" fillOpacity="0.92" />
    <polygon points="120,56 128,108 166,84 132,120 184,120 132,130 166,158 128,136 120,184 112,136 74,158 108,130 56,120 108,120 74,84 112,108" fill="#FEF3C7" />
    <circle cx="120" cy="120" r="24" fill="#FFFFFF" />
  </svg>
);

export const CardBackFoilSvg: React.FC<IconProps> = ({ className = 'w-full h-full' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 152 214" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`cbBody-${uid}`} x1="8" y1="8" x2="144" y2="206" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A1454" />
          <stop offset="0.52" stopColor="#14082C" />
          <stop offset="100%" stopColor="#070212" />
        </linearGradient>
        <linearGradient id={`cbGold-${uid}`} x1="12" y1="10" x2="140" y2="204" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="0.4" stopColor="#F59E0B" />
          <stop offset="1" stopColor="#78350F" />
        </linearGradient>
      </defs>
      {/* Solid Card Body */}
      <rect x="2" y="2" width="148" height="210" rx="11" fill={`url(#cbBody-${uid})`} stroke={`url(#cbGold-${uid})`} strokeWidth="3" />
      {/* Top-Left Gloss Highlight */}
      <polygon points="4,36 78,4 116,4 4,76" fill="#FFFFFF" fillOpacity="0.1" />
      {/* Inner Recessed AO Bezel */}
      <rect x="11" y="11" width="130" height="192" rx="7" fill="#090316" stroke="#A78BFA" strokeOpacity="0.38" strokeWidth="1.2" />
      {/* Ornate Gold Corner Brackets */}
      <path d="M16 32V16H32M136 32V16H120M16 182V198H32M136 182V198H120" stroke="#FDE68A" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="16,16 25,16 16,25" fill="#FDE68A" />
      <polygon points="136,16 127,16 136,25" fill="#F59E0B" />
      <polygon points="16,198 25,198 16,189" fill="#F59E0B" />
      <polygon points="136,198 127,198 136,189" fill="#92400E" />
      {/* Center Embossed Horned Sigil */}
      <circle cx="76" cy="107" r="38" fill="#170933" stroke="#F59E0B" strokeOpacity="0.72" strokeWidth="1.6" />
      <circle cx="76" cy="107" r="30" stroke="#67E8F9" strokeOpacity="0.4" strokeWidth="1" />
      <polygon points="76,58 106,107 76,156 46,107" stroke="#FDE68A" strokeOpacity="0.65" strokeWidth="1.2" />
      {/* Horned Crown */}
      <path d="M53 84L65 65L72 82H80L87 65L99 84L88 104H64L53 84Z" fill="#1E0C42" stroke="#FEF3C7" strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points="76,74 96,107 76,140 56,107" fill="#6D28D9" stroke="#FDE68A" strokeWidth="1.4" />
      <polygon points="76,74 76,107 56,107" fill="#FDE68A" fillOpacity="0.9" />
      <polygon points="76,74 96,107 76,107" fill="#67E8F9" fillOpacity="0.85" />
      <circle cx="76" cy="107" r="5" fill="#FFFFFF" stroke="#4C1D95" strokeWidth="1.4" />
    </svg>
  );
};

export const RarityBurstSvg: React.FC<{ rarity: CardRarity; className?: string }> = ({
  rarity,
  className = 'w-[220px] h-[270px]',
}) => {
  if (rarity === 'COMMON') {
    return (
      <svg viewBox="0 0 220 270" fill="none" className={className} aria-hidden="true">
        <circle cx="110" cy="135" r="96" stroke="#CBD5E1" strokeOpacity="0.55" strokeWidth="6" />
        <circle cx="110" cy="135" r="76" stroke="#94A3B8" strokeOpacity="0.42" strokeWidth="3" />
      </svg>
    );
  }
  if (rarity === 'RARE') {
    return (
      <svg viewBox="0 0 220 270" fill="none" className={className} aria-hidden="true">
        <circle cx="110" cy="135" r="88" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="4" />
        <polygon points="110,12 124,116 208,135 124,154 110,258 96,154 12,135 96,116" fill="#0EA5E9" fillOpacity="0.68" />
        <polygon points="110,38 118,122 184,135 118,148 110,232 102,148 36,135 102,122" fill="#ECFEFF" fillOpacity="0.9" />
        <polygon points="36,54 110,126 184,54 120,135 184,216 110,144 36,216 100,135" fill="#67E8F9" fillOpacity="0.48" />
      </svg>
    );
  }
  if (rarity === 'MYTHIC' || rarity === 'EPIC') {
    return (
      <svg viewBox="0 0 220 270" fill="none" className={className} aria-hidden="true">
        <polygon points="110,6 130,104 214,62 146,126 218,166 136,152 170,248 110,168 50,248 84,152 2,166 74,126 6,62 90,104" fill="#9333EA" fillOpacity="0.78" />
        <polygon points="110,28 122,114 196,82 134,132 192,188 124,148 110,240 96,148 28,188 86,132 24,82 98,114" fill="#FDE68A" fillOpacity="0.72" />
        <polygon points="36,36 44,44 36,52 28,44" fill="#FDE68A" />
        <polygon points="184,38 192,46 184,54 176,46" fill="#E879F9" />
        <polygon points="28,208 36,216 28,224 20,216" fill="#C084FC" />
        <polygon points="190,206 198,214 190,222 182,214" fill="#FDE68A" />
      </svg>
    );
  }
  if (rarity === 'SHADOW') {
    return (
      <svg viewBox="0 0 220 270" fill="none" className={className} aria-hidden="true">
        {/* Void Obsidian Smoke Polygons */}
        <polygon points="22,60 72,22 118,32 188,42 204,134 184,228 112,256 32,232 12,140" fill="#090312" fillOpacity="0.92" stroke="#7C3AED" strokeWidth="3" />
        <circle cx="110" cy="135" r="88" stroke="#DC2626" strokeOpacity="0.82" strokeWidth="3.5" />
        {/* Jagged Crimson & Violet Lightning */}
        <polyline points="20,44 58,74 44,96 86,120" stroke="#EF4444" strokeWidth="4" strokeLinejoin="round" />
        <polyline points="200,48 164,82 178,104 134,126" stroke="#A855F7" strokeWidth="4" strokeLinejoin="round" />
        <polyline points="24,226 66,188 52,166 94,146" stroke="#C084FC" strokeWidth="3.5" strokeLinejoin="round" />
        <polyline points="196,226 154,188 168,166 126,146" stroke="#EF4444" strokeWidth="3.5" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 270" fill="none" className={className} aria-hidden="true">
      <polygon points="110,6 126,104 210,56 140,126 216,162 134,150 174,244 110,166 46,244 86,150 4,162 80,126 10,56 94,104" fill="#F59E0B" fillOpacity="0.86" />
      <circle cx="110" cy="135" r="64" fill="#FEF3C7" fillOpacity="0.55" />
    </svg>
  );
};

export const SkillMedallionSvg: React.FC<{
  skillId: string;
  category: SkillCategory;
  level?: number;
  className?: string;
}> = ({ skillId, category, level = 1, className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  const palette: Record<
    SkillCategory,
    { rimTop: string; rimBot: string; well: string; glyph: string; core: string }
  > = {
    shadow: { rimTop: '#E9D5FF', rimBot: '#4C1D95', well: '#120529', glyph: '#C084FC', core: '#EF4444' },
    insight: { rimTop: '#E0F2FE', rimBot: '#0369A1', well: '#041A33', glyph: '#67E8F9', core: '#FFFFFF' },
    combat: { rimTop: '#FECACA', rimBot: '#991B1B', well: '#22060D', glyph: '#F87171', core: '#FEF3C7' },
    utility: { rimTop: '#FEF3C7', rimBot: '#B45309', well: '#241204', glyph: '#FBBF24', core: '#FFFFFF' },
  };
  const p = palette[category];

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`medRim-${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.rimTop} />
          <stop offset="0.45" stopColor={p.glyph} />
          <stop offset="100%" stopColor={p.rimBot} />
        </linearGradient>
      </defs>

      {/* Cast Shadow */}
      <circle cx="33.5" cy="34" r="26.5" fill="#020107" fillOpacity="0.88" />
      {/* Level >= 5 Golden Crown Aura Ring */}
      {level >= 5 && (
        <circle cx="32" cy="32" r="29" stroke="#FDE68A" strokeOpacity="0.85" strokeWidth="1.6" />
      )}
      {/* Outer Beveled Metal Ring */}
      <circle cx="32" cy="32" r="26" fill={`url(#medRim-${uid})`} stroke="#070412" strokeWidth="1.4" />
      {/* Recessed Obsidian Inner Dish with AO */}
      <circle cx="32" cy="32" r="20.5" fill={p.well} stroke="#04020B" strokeWidth="1.8" />
      <path d="M14 40A20 20 0 0 1 40 14A18.5 18.5 0 0 0 14 40Z" fill="#010105" fillOpacity="0.85" />
      {/* Level >= 2 Inner Arcane Ring */}
      {level >= 2 && (
        <circle cx="32" cy="32" r="17" stroke={p.rimTop} strokeOpacity="0.48" strokeWidth="1.2" />
      )}
      {/* Level >= 3 Cardinal Crystal Nodes */}
      {level >= 3 && (
        <>
          <polygon points="32,4 35,8 32,12 29,8" fill={p.core} />
          <polygon points="32,52 35,56 32,60 29,56" fill={p.core} />
          <polygon points="4,32 8,29 12,32 8,35" fill={p.core} />
          <polygon points="52,32 56,29 60,32 56,35" fill={p.core} />
        </>
      )}

      {/* Skill-Specific Center Glyph */}
      {skillId === 'shadow-affinity' && (
        <>
          <polygon points="32,15 44,32 32,49 20,32" fill={p.rimBot} stroke={p.rimTop} strokeWidth="1.4" />
          <polygon points="32,15 32,32 20,32" fill={p.rimTop} fillOpacity="0.9" />
          <polygon points="32,22 39,32 32,42 25,32" fill={p.core} />
        </>
      )}
      {skillId === 'prophets-eye' && (
        <>
          <path d="M15 32C20 22 26 19 32 19C38 19 44 22 49 32C44 42 38 45 32 45C26 45 20 42 15 32Z" fill="#092A4F" stroke={p.rimTop} strokeWidth="1.6" />
          <circle cx="32" cy="32" r="7" fill={p.glyph} />
          <polygon points="32,24 35,32 32,40 29,32" fill="#041A33" />
          <circle cx="32" cy="32" r="2.2" fill="#FFFFFF" />
        </>
      )}
      {skillId === 'blade-resonance' && (
        <>
          <polygon points="32,13 38,24 35,44 29,44 26,24" fill={p.rimTop} stroke="#070412" strokeWidth="1.2" />
          <polygon points="21,39 43,39 39,44 25,44" fill="#FDE68A" />
          <rect x="30" y="44" width="4" height="6" fill={p.rimBot} />
        </>
      )}
      {skillId === 'aegis-ward' && (
        <>
          <path d="M32 16L45 21V31C45 40 39 46 32 49C25 46 19 40 19 31V21L32 16Z" fill={p.rimBot} stroke={p.rimTop} strokeWidth="1.6" />
          <polygon points="32,21 40,24.5 32,39 24,24.5" fill={p.glyph} />
          <circle cx="32" cy="31" r="2.8" fill={p.core} />
        </>
      )}
      {skillId === 'chain-weaver' && (
        <>
          <polygon points="24,20 35,20 31,32 20,32" stroke={p.rimTop} strokeWidth="2.8" />
          <polygon points="33,32 44,32 40,44 29,44" stroke={p.glyph} strokeWidth="2.8" />
          <circle cx="32" cy="32" r="3" fill={p.core} />
        </>
      )}
      {skillId === 'shadow-monarch' && (
        <>
          <path d="M18 42L21 22L28 31L32 17L36 31L43 22L46 42H18Z" fill={p.glyph} stroke={p.rimTop} strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="32,25 36,34 32,40 28,34" fill={p.core} />
        </>
      )}
      {skillId === 'collectors-focus' && (
        <>
          <polygon points="32,15 46,27 40,46 24,46 18,27" fill={p.rimBot} stroke={p.rimTop} strokeWidth="1.5" />
          <polygon points="32,15 46,27 32,32" fill={p.core} fillOpacity="0.9" />
          <polygon points="32,15 18,27 32,32" fill={p.glyph} fillOpacity="0.9" />
          <circle cx="32" cy="33" r="3.4" fill="#FFFFFF" />
        </>
      )}
      {skillId === 'gatebreaker' && (
        <>
          <polygon points="32,14 44,24 44,44 20,44 20,24" fill="#0B0616" stroke={p.rimTop} strokeWidth="1.6" />
          <polygon points="32,20 38,32 32,42 26,32" fill={p.glyph} />
          <circle cx="32" cy="30" r="2.5" fill={p.core} />
        </>
      )}
    </svg>
  );
};

export const ArenaHiddenCardBackSvg: React.FC<{
  side?: 'player' | 'opponent';
  roleLabel?: string;
  className?: string;
}> = ({ side = 'opponent', roleLabel, className = 'w-[64px] h-[86px]' }) => {
  const uid = useId().replace(/:/g, '');
  const isPlayer = side === 'player';
  return (
    <div className={`relative select-none ${className}`}>
      {/* Solid Offset Cast Shadow Polygon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[8px] bg-[#020107]/95 translate-x-[3px] translate-y-[4px]"
      />
      <svg viewBox="0 0 80 108" fill="none" className="relative z-10 w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id={`ahBody-${uid}`} x1="4" y1="4" x2="76" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isPlayer ? '#281458' : '#32103B'} />
            <stop offset="0.55" stopColor="#120726" />
            <stop offset="1" stopColor="#060210" />
          </linearGradient>
          <linearGradient id={`ahRim-${uid}`} x1="4" y1="4" x2="76" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="0.45" stopColor="#F59E0B" />
            <stop offset="1" stopColor={isPlayer ? '#6D28D9' : '#991B1B'} />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="76" height="104" rx="8" fill={`url(#ahBody-${uid})`} stroke={`url(#ahRim-${uid})`} strokeWidth="2.4" />
        <polygon points="4,22 44,4 64,4 4,46" fill="#FFFFFF" fillOpacity="0.1" />
        <rect x="8" y="8" width="64" height="92" rx="5" fill="#090316" stroke={isPlayer ? '#67E8F9' : '#F59E0B'} strokeOpacity="0.45" strokeWidth="1" />
        <path d="M12 22V12H22M68 22V12H58M12 86V96H22M68 86V96H58" stroke="#FDE68A" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="40" cy="52" r="20" fill="#180934" stroke="#F59E0B" strokeOpacity="0.75" strokeWidth="1.4" />
        <polygon points="40,28 56,52 40,76 24,52" stroke="#FDE68A" strokeOpacity="0.65" strokeWidth="1.1" />
        <polygon points="40,35 50,52 40,69 30,52" fill={isPlayer ? '#06B6D4' : '#7C3AED'} stroke="#FEF3C7" strokeWidth="1.1" />
        <polygon points="40,35 40,52 30,52" fill="#FEF3C7" fillOpacity="0.9" />
        <circle cx="40" cy="54" r="3" fill="#FFFFFF" />
      </svg>
    </div>
  );
};



