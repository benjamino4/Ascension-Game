import React, { useEffect, useRef } from 'react';
import { CardFoil, type CardFoilFinish } from 'card-foil';
import {
  getCardDisplayHp,
  getCardEffectText,
  getCardRole,
  type CardFoilId,
  type CardRarity,
  type CardRole,
  type CardSpecial,
} from '../gameState';
import { CardArchetypeArt } from '../icons';

export interface RpgCardProps {
  name: string;
  rarity: CardRarity;
  atk: number;
  def: number;
  hp?: number;
  maxHp?: number;
  special: CardSpecial;
  penaltyTag?: string;
  foil?: CardFoilId;
  size?: 'slot' | 'hand6' | 'hand' | 'projection' | 'clash' | 'pack' | 'carousel' | 'hero';
  selected?: boolean;
  drained?: boolean;
  className?: string;
}

export const RARITY_THEME: Record<
  CardRarity,
  {
    metalTop: string;
    metalMid: string;
    metalBot: string;
    rimTop: string;
    rimBottom: string;
    accentHex: string;
    plateBg: string;
    textAccent: string;
    haloBg: string;
  }
> = {
  COMMON: {
    metalTop: '#E2E8F0',
    metalMid: '#64748B',
    metalBot: '#1E293B',
    rimTop: 'rgba(226, 232, 240, 0.78)',
    rimBottom: 'rgba(30, 41, 59, 0.96)',
    accentHex: '#94A3B8',
    plateBg: 'linear-gradient(180deg, #1E293B 0%, #090D16 100%)',
    textAccent: 'text-[#E2E8F0]',
    haloBg: 'linear-gradient(180deg, #E2E8F0 0%, #64748B 55%, #1E293B 100%)',
  },
  RARE: {
    metalTop: '#E0F2FE',
    metalMid: '#0EA5E9',
    metalBot: '#003B99',
    rimTop: 'rgba(165, 243, 252, 0.94)',
    rimBottom: 'rgba(12, 74, 110, 0.96)',
    accentHex: '#1D7FE0',
    plateBg: 'linear-gradient(180deg, #0D3A75 0%, #061A3A 100%)',
    textAccent: 'text-[#93C5FD]',
    haloBg: 'linear-gradient(180deg, #A5F3FC 0%, #1D7FE0 55%, #003B99 100%)',
  },
  MYTHIC: {
    metalTop: '#FDE68A',
    metalMid: '#7C3AED',
    metalBot: '#3B0A8A',
    rimTop: 'rgba(253, 230, 138, 0.98)',
    rimBottom: 'rgba(59, 10, 138, 0.96)',
    accentHex: '#A855F7',
    plateBg: 'linear-gradient(180deg, #4C1D95 0%, #1E0748 100%)',
    textAccent: 'text-[#FDE68A]',
    haloBg: 'linear-gradient(180deg, #FDE68A 0%, #9333EA 52%, #3B0A8A 100%)',
  },
  EPIC: {
    metalTop: '#F3E8FF',
    metalMid: '#9333EA',
    metalBot: '#4C1D95',
    rimTop: 'rgba(233, 213, 255, 0.94)',
    rimBottom: 'rgba(76, 29, 149, 0.96)',
    accentHex: '#9333EA',
    plateBg: 'linear-gradient(180deg, #3B1370 0%, #170630 100%)',
    textAccent: 'text-[#E9D5FF]',
    haloBg: 'linear-gradient(180deg, #E9D5FF 0%, #9333EA 55%, #4C1D95 100%)',
  },
  LEGENDARY: {
    metalTop: '#FEF3C7',
    metalMid: '#FF7A00',
    metalBot: '#9A3412',
    rimTop: 'rgba(254, 243, 199, 0.98)',
    rimBottom: 'rgba(154, 52, 18, 0.98)',
    accentHex: '#FF7A00',
    plateBg: 'linear-gradient(180deg, #7C2D12 0%, #2D0F05 100%)',
    textAccent: 'text-[#FDE68A]',
    haloBg: 'linear-gradient(180deg, #FEF3C7 0%, #FF7A00 52%, #C2410C 100%)',
  },
  SHADOW: {
    metalTop: '#E9D5FF',
    metalMid: '#4C1D95',
    metalBot: '#090414',
    rimTop: 'rgba(216, 180, 254, 0.84)',
    rimBottom: 'rgba(153, 27, 27, 0.94)',
    accentHex: '#8B5CF6',
    plateBg: 'linear-gradient(180deg, #271052 0%, #090314 100%)',
    textAccent: 'text-[#E9D5FF]',
    haloBg: 'linear-gradient(180deg, #C084FC 0%, #7C3AED 46%, #EF4444 100%)',
  },
};

export const ROLE_BODY_THEME: Record<
  CardRole,
  {
    gradient: string;
    panelBg: string;
    badgeBg: string;
    badgeText: string;
    borderTop: string;
    borderBot: string;
    subtitle: string;
  }
> = {
  STRIKE: {
    gradient: 'linear-gradient(155deg, #FF7A00 0%, #EA580C 52%, #9A3412 100%)',
    panelBg: 'linear-gradient(180deg, rgba(124,45,18,0.88) 0%, rgba(45,14,4,0.96) 100%)',
    badgeBg: '#FED7AA',
    badgeText: '#7C2D12',
    borderTop: '#FFEDD5',
    borderBot: '#7C2D12',
    subtitle: 'STRIKE',
  },
  GUARD: {
    gradient: 'linear-gradient(155deg, #2B92FF 0%, #1D7FE0 50%, #0044CC 100%)',
    panelBg: 'linear-gradient(180deg, rgba(7,46,108,0.88) 0%, rgba(2,18,52,0.96) 100%)',
    badgeBg: '#BAE6FD',
    badgeText: '#082F49',
    borderTop: '#E0F2FE',
    borderBot: '#00297A',
    subtitle: 'GUARD',
  },
  CHANNEL: {
    gradient: 'linear-gradient(155deg, #9333EA 0%, #7C3AED 52%, #4C1D95 100%)',
    panelBg: 'linear-gradient(180deg, rgba(59,19,112,0.9) 0%, rgba(24,7,50,0.97) 100%)',
    badgeBg: '#E9D5FF',
    badgeText: '#3B0764',
    borderTop: '#F3E8FF',
    borderBot: '#2E1065',
    subtitle: 'CHANNEL',
  },
};

function getMicroSpecialTag(special: CardSpecial): string {
  switch (special) {
    case 'Double Attack':
      return '2x ATK';
    case 'Pierce':
      return 'PIERCE';
    case 'Shield':
      return 'SHIELD';
    case 'Drain':
      return 'DRAIN';
    case 'Heal':
      return 'HEAL';
    case 'Steal':
      return 'STEAL';
  }
}

export const RpgCard: React.FC<RpgCardProps> = ({
  name,
  rarity,
  atk,
  def,
  hp,
  maxHp,
  special,
  penaltyTag,
  foil = 'none',
  size = 'hero',
  selected = false,
  drained = false,
  className = '',
}) => {
  const foilRootRef = useRef<HTMLDivElement | null>(null);
  const foilControllerRef = useRef<CardFoil | null>(null);

  const isCommon = rarity === 'COMMON';
  const isRare = rarity === 'RARE';
  const isMythic = rarity === 'MYTHIC';
  const effectiveFoil: CardFoilId = isCommon ? 'none' : foil;

  useEffect(() => {
    const el = foilRootRef.current;
    if (!el) return;
    const finish: CardFoilFinish = effectiveFoil === 'none' ? 'etched' : effectiveFoil;
    const controller = new CardFoil(el, {
      finish,
      intensity: isCommon ? 0 : effectiveFoil === 'none' ? 0.35 : 0.85,
      tilt: !isCommon,
      specular: !isCommon,
      shimmer: false,
    });
    foilControllerRef.current = controller;
    return () => {
      controller.destroy();
      foilControllerRef.current = null;
    };
  }, [isCommon, effectiveFoil]);

  useEffect(() => {
    const controller = foilControllerRef.current;
    if (!controller) return;
    const finish: CardFoilFinish = effectiveFoil === 'none' ? 'etched' : effectiveFoil;
    controller.setFinish(finish);
    controller.setIntensity(isCommon ? 0 : effectiveFoil === 'none' ? 0.35 : 0.85);
    controller.setTilt(!isCommon);
    controller.setSpecular(!isCommon);
    controller.setShimmer(false);
  }, [effectiveFoil, isCommon]);

  const theme = RARITY_THEME[rarity];
  const role = getCardRole(special);
  const roleStyle = ROLE_BODY_THEME[role];
  const isShadow = rarity === 'SHADOW';
  const isLegendary = rarity === 'LEGENDARY';
  const microTag = getMicroSpecialTag(special);
  const effectText = getCardEffectText(special);
  const displayHp = getCardDisplayHp({ atk, def, hp });
  const shortName = name.split(',')[0] ?? name;

  const isSlot = size === 'slot';
  const isHand6 = size === 'hand6';
  const isHand = size === 'hand';
  const isAnyHand = isHand || isHand6;
  const isProjection = size === 'projection';
  const isClash = size === 'clash';
  const isPack = size === 'pack';
  const isCarousel = size === 'carousel';
  const isHero = size === 'hero';
  const isLarge = isHero || isCarousel;
  const isCompact = isAnyHand || isProjection || isSlot;

  const outerSizeClass = isSlot
    ? 'w-[64px] h-[86px]'
    : isHand6
      ? 'w-[72px] h-[102px]'
      : isHand
        ? 'w-[84px] h-[122px]'
        : isProjection
          ? 'w-[92px] h-[132px]'
          : isClash
            ? 'w-[116px] h-[166px]'
            : isPack
              ? 'w-[152px] h-[214px]'
              : isCarousel
                ? 'w-[196px] h-[270px]'
                : 'w-[224px] h-[308px]';

  const selectedStateClass = isHand6
    ? selected
      ? '-translate-y-[8px] scale-[1.05] z-30'
      : 'opacity-98 hover:opacity-100'
    : isHand
      ? selected
        ? '-translate-y-[14px] scale-[1.08] z-30'
        : 'opacity-98 hover:opacity-100'
      : '';

  const showHalo = (isAnyHand && selected) || ((isLarge || isPack) && (isLegendary || isMythic));
  const castOffsetClass = isLarge
    ? 'translate-x-[6px] translate-y-[9px]'
    : isPack
      ? 'translate-x-[5px] translate-y-[8px]'
      : isAnyHand && selected
        ? 'translate-x-[5px] translate-y-[9px]'
        : isClash
          ? 'translate-x-[5px] translate-y-[7px]'
          : 'translate-x-[3px] translate-y-[4px]';

  const cardBg = isShadow
    ? 'linear-gradient(155deg, #221033 0%, #140826 52%, #0B0414 100%)'
    : isCommon
      ? 'linear-gradient(155deg, #475569 0%, #334155 52%, #1E293B 100%)'
      : isRare
        ? 'linear-gradient(155deg, #1D7FE0 0%, #0E56B3 52%, #003B99 100%)'
        : isMythic
          ? 'linear-gradient(155deg, #7C3AED 0%, #5B21B6 52%, #3B0A8A 100%)'
          : roleStyle.gradient;

  const panelBg = isShadow
    ? 'linear-gradient(180deg, rgba(24,8,48,0.94) 0%, rgba(7,3,16,0.99) 100%)'
    : isCommon
      ? 'linear-gradient(180deg, rgba(30,41,59,0.92) 0%, rgba(15,23,42,0.98) 100%)'
      : isMythic
        ? 'linear-gradient(180deg, rgba(59,10,138,0.94) 0%, rgba(23,5,58,0.98) 100%)'
        : roleStyle.panelBg;

  const roundedClass = isShadow ? 'rpg-chamfer-sm' : isLarge || isPack ? 'rounded-[14px]' : 'rounded-[9px]';

  return (
    <div
      className={`relative ${outerSizeClass} transition-transform duration-150 ${selectedStateClass} ${
        drained ? 'grayscale opacity-75' : ''
      } ${className}`}
    >
      {/* Solid Cast Shadow Polygon Offset Down-Right */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${roundedClass} bg-[#020107]/95 ${castOffsetClass}`}
      />

      {/* Thick 2px Dark Cardstock Bottom-Right Edge Extrusion */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${roundedClass} translate-x-[2px] translate-y-[2px]`}
        style={{ background: isShadow ? '#1B0726' : roleStyle.borderBot }}
      />

      {showHalo && (
        <div
          aria-hidden="true"
          className={`animate-rarity-halo pointer-events-none absolute -inset-[3px] ${roundedClass}`}
          style={{ background: theme.haloBg }}
        />
      )}

      <div
        ref={foilRootRef}
        className={`rpg-foil-host block w-full h-full ${roundedClass}`}
        data-foil={effectiveFoil}
      >
        {/* Vibrant Solid Card Body */}
        <div
          className={`relative w-full h-full flex flex-col justify-between overflow-hidden ${
            isLarge ? 'p-2' : isPack ? 'p-2' : isClash ? 'p-1.5' : 'p-1'
          } ${roundedClass}`}
                  style={{
                    background: cardBg,
                    borderTop: `1.5px solid ${
                      isShadow
                        ? '#E9D5FF'
                        : isMythic
                          ? '#FDE68A'
                          : isCommon
                            ? '#94A3B8'
                            : isRare
                              ? '#A5F3FC'
                              : roleStyle.borderTop
                    }`,
                    borderLeft: `1.5px solid ${
                      isShadow
                        ? '#A78BFA'
                        : isMythic
                          ? '#FDE68A'
                          : isCommon
                            ? '#64748B'
                            : isRare
                              ? '#67E8F9'
                              : roleStyle.borderTop
                    }`,
                    borderRight: `1.5px solid ${
                      isShadow ? '#4C1D95' : isMythic ? '#B45309' : isCommon ? '#334155' : roleStyle.borderBot
                    }`,
                    borderBottom: `2px solid ${
                      isShadow ? '#7F1D1D' : isMythic ? '#92400E' : isCommon ? '#0F172A' : roleStyle.borderBot
                    }`,
                  }}
                >
                  {/* Worn Iron Edge Nicks for Common Cards */}
                  {isCommon && (
                    <svg
                      viewBox="0 0 100 144"
                      preserveAspectRatio="none"
                      fill="none"
                      className="pointer-events-none absolute inset-0 w-full h-full z-20"
                      aria-hidden="true"
                    >
                      <polygon points="0,24 4,27 0,30" fill="#0F172A" />
                      <polygon points="100,108 95,112 100,116" fill="#0F172A" />
                    </svg>
                  )}

                  {/* Ornate Gold Corner Filigree for Mythic Cards */}
                  {isMythic && (
                    <svg
                      viewBox="0 0 100 144"
                      preserveAspectRatio="none"
                      fill="none"
                      className="pointer-events-none absolute inset-0 w-full h-full z-20"
                      aria-hidden="true"
                    >
                      <path d="M5 17V5H17M95 17V5H83M5 127V139H17M95 127V139H83" stroke="#FDE68A" strokeWidth="1.6" />
                      <polygon points="5,5 12,5 5,12" fill="#FDE68A" fillOpacity="0.85" />
                      <polygon points="95,5 88,5 95,12" fill="#F59E0B" fillOpacity="0.85" />
                    </svg>
                  )}

                  {/* Jagged Obsidian Edges for Shadow Cards */}
                  {isShadow && (
                    <svg
                      viewBox="0 0 100 144"
                      preserveAspectRatio="none"
                      fill="none"
                      className="pointer-events-none absolute inset-0 w-full h-full z-20"
                      aria-hidden="true"
                    >
                      <polygon points="0,34 7,40 2,48 9,54 0,60" fill="#CBD5E1" fillOpacity="0.65" />
                      <polygon points="100,36 93,43 98,50 91,58 100,64" fill="#C084FC" fillOpacity="0.65" />
                      <polygon points="0,78 8,85 2,92 0,98" fill="#EF4444" fillOpacity="0.72" />
                      <polygon points="100,78 92,85 98,92 100,98" fill="#7C3AED" fillOpacity="0.72" />
                    </svg>
                  )}

                  {/* 2D Liquid-glass curved meniscus sheen + corner specular droplets (omitted on Common worn iron) */}
                  {!isCommon && (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-9 z-10"
                        style={{
                          borderRadius: '0 0 60% 40% / 0 0 14px 8px',
                          background:
                            'linear-gradient(172deg, rgba(255,255,255,0.22) 0%, rgba(224,242,254,0.08) 55%, transparent 100%)',
                        }}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1.5 left-2 w-[2.5px] h-[2.5px] rounded-full bg-white/90 z-20"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1.5 right-2 w-[2px] h-[2px] rounded-full bg-[#E0F2FE]/80 z-20"
                      />
                    </>
                  )}

                  {/* 1) INTEGRATED TOP HEADER */}
                  <div className="relative z-10 w-full flex items-start justify-between gap-1 shrink-0">
                    <div className="min-w-0 flex-1 text-left">
                      <p
                        className={`font-black text-[#FFFFFF] leading-tight truncate ${
                          isSlot
                            ? 'text-[6.2px]'
                            : isHand6
                              ? 'text-[6.8px]'
                              : isHand
                                ? 'text-[7.5px]'
                                : isProjection
                                  ? 'text-[8px]'
                                  : isClash
                                    ? 'text-[9.5px]'
                                    : isPack
                                      ? 'text-[10.5px]'
                                      : isCarousel
                                        ? 'text-[12.5px]'
                                        : 'text-[14px]'
                        }`}
                        style={{ textShadow: '0 1.5px 2px rgba(0,0,0,0.85)' }}
                      >
                        {isLarge || isClash || isPack ? name : shortName}
                      </p>
                      <p
                        className={`font-extrabold uppercase tracking-wider leading-none ${
                          isCompact
                            ? 'text-[5.2px] text-white/85'
                            : isClash
                              ? 'text-[6.2px] text-white/85'
                              : isPack
                                ? 'text-[6.8px] text-white/85'
                                : 'text-[8px] text-white/85'
                        }`}
                      >
                        {isShadow ? 'SHADOW' : roleStyle.subtitle}
                      </p>
                    </div>

                    {/* Bold Stat Cluster: DEF | ATK | HP */}
                    <div
                      className={`shrink-0 flex items-center tabular-nums leading-none ${
                        isCompact ? 'gap-1' : isClash || isPack ? 'gap-1.5' : 'gap-2'
                      }`}
                      style={{ textShadow: '0 1.5px 2px rgba(0,0,0,0.9)' }}
                    >
                      <div className="flex flex-col items-center">
                        <span
                          className={`font-black text-white ${
                            isCompact
                              ? 'text-[8.5px]'
                              : isClash
                                ? 'text-[10.5px]'
                                : isPack
                                  ? 'text-[11.5px]'
                                  : 'text-[15px]'
                          }`}
                        >
                          {def}
                        </span>
                        {!isCompact && (
                          <span className="text-[5.5px] font-extrabold text-white/75 uppercase">
                            DEF
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col items-center">
                        <span
                          className={`font-black text-white ${
                            isCompact
                              ? 'text-[8.5px]'
                              : isClash
                                ? 'text-[10.5px]'
                                : isPack
                                  ? 'text-[11.5px]'
                                  : 'text-[15px]'
                          }`}
                        >
                          {atk}
                        </span>
                        {!isCompact && (
                          <span className="text-[5.5px] font-extrabold text-white/75 uppercase">
                            ATK
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col items-center">
                        <span
                          className={`font-black text-[#FEF3C7] ${
                            isCompact
                              ? 'text-[8.5px]'
                              : isClash
                                ? 'text-[10.5px]'
                                : isPack
                                  ? 'text-[11.5px]'
                                  : 'text-[15px]'
                          }`}
                        >
                          {displayHp}
                        </span>
                        {!isCompact && (
                          <span className="text-[5.5px] font-extrabold text-[#FEF3C7]/80 uppercase">
                            HP
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 2) 50% ROUNDED CEL-SHADED ART WINDOW */}
                  <div
                    className={`relative z-10 w-full border-2 border-[#05030B] overflow-hidden flex items-center justify-center bg-[#06040D] ${
                      isSlot
                        ? 'h-[40px] rounded-[4px]'
                        : isHand6
                          ? 'h-[49px] rounded-[5px]'
                          : isHand
                            ? 'h-[60px] rounded-[6px]'
                            : isProjection
                              ? 'h-[66px] rounded-[6px]'
                              : isClash
                                ? 'h-[82px] rounded-[7px]'
                                : isPack
                                  ? 'h-[104px] rounded-[8px]'
                                  : isCarousel
                                    ? 'h-[138px] rounded-[9px]'
                                    : 'h-[158px] rounded-[10px]'
                    }`}
                  >
                    <CardArchetypeArt
                      name={name}
                      special={special}
                      rarity={rarity}
                      className="w-full h-full"
                    />

                    {/* Subtle Diagonal Gloss Sheen Across Art for Mythic */}
                    {isMythic && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-6 -left-6 w-14 h-[180%] rotate-24 bg-gradient-to-r from-transparent via-[#FEF3C7]/28 to-transparent z-10"
                      />
                    )}

                    {/* Solid Crimson Wax-Seal Banner for Shadow Penalty */}
                    {penaltyTag && (
                      <div
                        className={`absolute top-1 right-1 z-20 flex items-center gap-1 rpg-chamfer-sm bg-gradient-to-b from-[#DC2626] via-[#991B1B] to-[#450A0A] border border-[#FECACA] font-black text-[#FFF1F2] leading-none whitespace-nowrap ${
                          isCompact
                            ? 'px-1 py-[2px] text-[5px]'
                            : isClash
                              ? 'px-1.5 py-[2.5px] text-[6px]'
                              : isPack
                                ? 'px-1.5 py-[3px] text-[6.5px]'
                                : 'px-2 py-1 text-[8px]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-block rounded-full bg-[#FCA5A5] ${
                            isLarge ? 'w-1.5 h-1.5' : 'w-1 h-1'
                          }`}
                        />
                        {isPack ? `SPECIAL • ${penaltyTag}` : penaltyTag}
                      </div>
                    )}
                  </div>

                  {/* 3) BOTTOM TINTED LIQUID-GLASS ABILITY PANEL */}
                  <div
                    className={`relative z-10 w-full flex flex-col justify-center overflow-hidden ${
                      isHand
                        ? 'px-1 py-[2.5px] rounded-[5px]'
                        : isProjection
                          ? 'px-1.5 py-[3px] rounded-[5px]'
                          : isClash
                            ? 'px-1.5 py-1 rounded-[6px]'
                            : isPack
                              ? 'px-2 py-1 rounded-[7px]'
                              : 'px-2.5 py-1.5 rounded-[8px]'
                    }`}
                    style={{
                      background: panelBg,
                      borderTop: '1px solid rgba(103, 232, 249, 0.36)',
                      borderLeft: '1px solid rgba(224, 242, 254, 0.24)',
                      borderRight: '1px solid rgba(139, 92, 246, 0.36)',
                      borderBottom: '1px solid rgba(4, 2, 12, 0.85)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`inline-block font-black uppercase tracking-wider rounded-[3px] leading-none ${
                          isCompact
                            ? 'px-1 py-[1.5px] text-[5.2px]'
                            : isClash
                              ? 'px-1.5 py-[2px] text-[6.5px]'
                              : isPack
                                ? 'px-1.5 py-[2.5px] text-[7px]'
                                : 'px-2 py-[3px] text-[8.5px]'
                        }`}
                        style={{
                          backgroundColor: isShadow ? '#E9D5FF' : roleStyle.badgeBg,
                          color: isShadow ? '#2E1065' : roleStyle.badgeText,
                        }}
                      >
                        {microTag}
                      </span>
                      {!isCompact && (
                        <span
                          className={`font-black text-[7px] uppercase tracking-wider ${
                            isMythic
                              ? 'text-[#FDE68A]'
                              : isRare
                                ? 'text-[#67E8F9]'
                                : isCommon
                                  ? 'text-[#CBD5E1]'
                                  : isShadow
                                    ? 'text-[#E9D5FF]'
                                    : 'text-white/80'
                          }`}
                        >
                          {rarity}
                        </span>
                      )}
                    </div>
                    {typeof maxHp === 'number' && maxHp > 0 && (
                      <div className="mt-[2px] h-[3px] w-full rounded-full bg-[#04020B] overflow-hidden">
                        <div
                          className="rpg-bar-fill h-full w-full rounded-full"
                          style={{
                            transform: `scaleX(${Math.max(0, Math.min(1, displayHp / maxHp))})`,
                            background:
                              displayHp / maxHp <= 0.35
                                ? '#EF4444'
                                : displayHp < maxHp
                                  ? '#F59E0B'
                                  : '#34D399',
                          }}
                        />
                      </div>
                    )}
                    {!isSlot && (
                      <p
                        className={`font-bold text-white/95 leading-tight truncate ${
                          isHand6
                            ? 'mt-[1px] text-[4.8px]'
                            : isHand
                              ? 'mt-[1.5px] text-[5.5px]'
                              : isProjection
                                ? 'mt-[1.5px] text-[6px]'
                                : isClash
                                  ? 'mt-0.5 text-[7px]'
                                  : isPack
                                    ? 'mt-0.5 text-[8.5px]'
                                    : 'mt-1 text-[10px]'
                        }`}
                      >
                        {effectText}
                      </p>
                    )}
                  </div>
                </div>
      </div>
    </div>
  );
};
