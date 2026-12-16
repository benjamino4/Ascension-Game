import React, { useEffect, useRef, useState } from 'react';
import {
  CARD_FOIL_CATALOG,
  MAX_DECK_SLOTS,
  getCardDisplayHp,
  getCardEffectText,
  getCardRole,
  getNormalizedDeckSlots,
  getShadowSlotOccupied,
  lockArenaStance,
  revealHiddenRule,
  sacrificeDeckCard,
  toggleDeckCardSlot,
  unlockOrEquipFoil,
  type ActiveWindow,
  type ArenaStance,
  type CardFoilId,
  type PlayerState,
} from '../gameState';
import {
  CardRarityGem,
  CheckRuneIcon,
  CoreCoinIcon,
  CrimsonGateSigil,
  HeroRankCrestSvg,
  InsightGemIcon,
  LockedRunePadlockIcon,
  QuestsBurningScrollEmblem,
  SpecialIcon,
  StanceAggressiveIcon,
  StanceBalancedIcon,
  StanceDefensiveIcon,
  VexBossCrestSvg,
} from '../icons';
import { ArenaColiseum } from './ArenaColiseum';
import { PackOpenerView } from './PackOpenerView';
import { PassiveSkillsView } from './PassiveSkillsView';
import { RARITY_THEME, ROLE_BODY_THEME, RpgCard } from './RpgCard';
import { SystemWindow } from './SystemWindow';
import { TornPaperRip } from './TornPaperRip';

const STANCES: Array<{
  id: ArenaStance;
  bonus: string;
  Icon: React.FC<{ className?: string }>;
  activeStyle: string;
}> = [
  {
    id: 'Aggressive',
    bonus: '+2 STRIKE ATK',
    Icon: StanceAggressiveIcon,
    activeStyle: 'border-[#EF4444] bg-[#EF4444]/25 text-[#F8FAFC]',
  },
  {
    id: 'Balanced',
    bonus: '+1/+1 CHANNEL',
    Icon: StanceBalancedIcon,
    activeStyle: 'border-[#8B5CF6] bg-[#8B5CF6]/25 text-[#F8FAFC]',
  },
  {
    id: 'Defensive',
    bonus: '+2 GUARD DEF',
    Icon: StanceDefensiveIcon,
    activeStyle: 'border-[#06B6D4] bg-[#06B6D4]/25 text-[#F8FAFC]',
  },
];

/* ------------------------------------------------------------------ */
/* SCREEN 3: FULL-VIEWPORT DECK / SHADOW ARSENAL                      */
/* ------------------------------------------------------------------ */

const DeckScreenView: React.FC<{
  player: PlayerState;
  setPlayer: React.Dispatch<React.SetStateAction<PlayerState>>;
  onOpenArena: () => void;
  onClose: () => void;
  onNotice: (msg: string) => void;
}> = ({ player, setPlayer, onOpenArena, onClose, onNotice }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [preferredSlot, setPreferredSlot] = useState<number | undefined>(undefined);
  const [pulsedSlot, setPulsedSlot] = useState<{ idx: number; tick: number } | null>(null);
  const [tearingCardId, setTearingCardId] = useState<string | null>(null);
  const [showFoilsDrawer, setShowFoilsDrawer] = useState(false);
  const [swapSlotCardId, setSwapSlotCardId] = useState<string | null>(null);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardItemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scrollRafRef = useRef<number | null>(null);
  const lastTapRef = useRef<{ cardId: string; ts: number } | null>(null);

  const deck = player.deck;
  const safeIndex = Math.min(Math.max(0, activeIndex), Math.max(0, deck.length - 1));
  const activeCard = deck[safeIndex];
  const slots = getNormalizedDeckSlots(player);
  const equippedCount = slots.filter((s) => s !== null).length;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  useEffect(() => {
    if (activeIndex !== safeIndex) {
      setActiveIndex(safeIndex);
    }
  }, [activeIndex, safeIndex]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const scrollToCardIndex = (idx: number) => {
    const clamped = Math.min(Math.max(0, idx), deck.length - 1);
    setActiveIndex(clamped);
    const track = trackRef.current;
    const el = cardItemRefs.current[clamped];
    if (track && el) {
      const targetLeft = el.offsetLeft - (track.clientWidth - el.clientWidth) / 2;
      track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  };

  const handleTrackScroll = () => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const track = trackRef.current;
      if (!track) return;
      const trackRect = track.getBoundingClientRect();
      const centerX = trackRect.left + trackRect.width / 2;
      let closestIdx = safeIndex;
      let closestDist = Number.POSITIVE_INFINITY;
      cardItemRefs.current.forEach((node, idx) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const nodeCenter = rect.left + rect.width / 2;
        const dist = Math.abs(nodeCenter - centerX);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      if (closestIdx !== safeIndex) {
        setActiveIndex(closestIdx);
      }
    });
  };

  const handleEquipForCard = (cardId: string, explicitSlotIdx?: number) => {
    const slotChoice = typeof explicitSlotIdx === 'number' ? explicitSlotIdx : preferredSlot;
    const isAlreadyInDeck = slots.includes(cardId);
    const allSlotsFull = slots.every((id) => id !== null);
    const targetCard = deck.find((c) => c.id === cardId);

    // If 5/5 slots are full and no explicit slot was chosen (non-Shadow), prompt "SWAP SLOT"
    if (
      !isAlreadyInDeck &&
      allSlotsFull &&
      typeof explicitSlotIdx !== 'number' &&
      !(targetCard?.rarity === 'SHADOW' && getShadowSlotOccupied(player, cardId))
    ) {
      setSwapSlotCardId(cardId);
      onNotice('Deck full (5/5). Choose a slot to swap.');
      return;
    }

    const res = toggleDeckCardSlot(player, cardId, slotChoice);
    if (res.action === 'blocked') {
      onNotice(res.message);
      return;
    }
    setPlayer((prev) => toggleDeckCardSlot(prev, cardId, slotChoice).nextState);
    if (res.action === 'equipped' || res.action === 'replaced') {
      setPulsedSlot({ idx: res.slotIndex, tick: Date.now() });
    }
    setSwapSlotCardId(null);
    setPreferredSlot(undefined);
    onNotice(res.message);
  };

  const handleCardTapInteraction = (cardId: string, idx: number, source: 'carousel' | 'list') => {
    const now = Date.now();
    const prevTap = lastTapRef.current;
    if (prevTap && prevTap.cardId === cardId && now - prevTap.ts < 500) {
      lastTapRef.current = null;
      handleEquipForCard(cardId);
      return;
    }
    lastTapRef.current = { cardId, ts: now };
    if (source === 'list' || idx !== safeIndex) {
      scrollToCardIndex(idx);
    }
  };

  if (!activeCard) {
    return null;
  }

  const equippedSlotIdx = slots.indexOf(activeCard.id);
  const isEquipped = equippedSlotIdx >= 0;
  const isShadowReplaceOrFull = !isEquipped && getShadowSlotOccupied(player, activeCard.id);
  const nextCardAfterTear = deck[(safeIndex + 1) % deck.length];
  const isTearingActive = Boolean(tearingCardId === activeCard.id && deck.length > 1 && nextCardAfterTear);
  const activeTheme = RARITY_THEME[activeCard.rarity];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Deck & Shadow Arsenal"
      data-testid="deck-screen"
      className="rpg-contain absolute inset-0 bottom-[58px] z-40 flex flex-col overflow-hidden animate-window-enter select-none"
      style={{
        background:
          'radial-gradient(ellipse 90% 42% at 50% 10%, rgba(168, 85, 247, 0.28), transparent 72%), radial-gradient(ellipse 80% 42% at 50% 88%, rgba(225, 29, 72, 0.16), transparent 74%), #140B2E',
      }}
    >
      {/* 1) TOP BAR: Close | Rank Badge | Invite */}
      <header className="shrink-0 px-3.5 pt-2.5 pb-1.5 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onClose}
          className="h-8 px-3.5 rounded-full bg-white/10 border border-white/18 text-xs font-bold text-white cursor-pointer active:scale-95"
        >
          Close
        </button>

        <div className="h-8 px-3.5 rounded-full bg-[#24134D] border border-[#C084FC]/45 flex items-center gap-1.5">
          <span className="w-2 h-2 rotate-45 bg-[#FDE68A]" aria-hidden="true" />
          <span className="text-xs font-black text-white tabular-nums">{player.ladderRank}</span>
        </div>

        <button
          type="button"
          onClick={() => onNotice('Invite link copied for @SungJin!')}
          className="h-8 px-3.5 rounded-full bg-white/10 border border-white/18 text-xs font-bold text-white cursor-pointer active:scale-95"
        >
          Invite
        </button>
      </header>

      {/* Scrollable Body for Current Deck + Carousel + Vibrant Collection List */}
      <div
        data-scrollable="true"
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain scrollbar-none px-3.5 pb-3 flex flex-col gap-2.5"
      >
        {/* 2) CURRENT DECK PANEL (5 horizontal liquid-glass slots + Let's Clash CTA) */}
        <section
          aria-label="Current Deck"
          className="rpg-liquid-glass shrink-0 rounded-2xl p-2.5 flex flex-col gap-2"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-black text-white tracking-tight">Current Deck</h2>
              <span className="text-[11px] font-extrabold text-[#C4B5FD] tabular-nums">
                {equippedCount}/{MAX_DECK_SLOTS}
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenArena}
              className="h-8 px-3.5 rounded-full bg-gradient-to-r from-[#FF7A00] via-[#EC4899] to-[#8B5CF6] border border-white/35 text-[11px] font-black text-white uppercase tracking-wide cursor-pointer active:scale-95"
            >
              Let&apos;s Clash
            </button>
          </div>

          <div
            role="list"
            aria-label="5 Deck Slot Sockets"
            className="grid grid-cols-5 gap-1.5"
          >
            {slots.map((cardId, slotIdx) => {
              const slottedCard = cardId ? deck.find((c) => c.id === cardId) : undefined;
              const slotTheme = slottedCard ? RARITY_THEME[slottedCard.rarity] : null;
              const slotRole = slottedCard ? ROLE_BODY_THEME[getCardRole(slottedCard.special)] : null;
              const isActiveCardInSlot = slottedCard?.id === activeCard.id;
              const isPreferredTarget = preferredSlot === slotIdx && !slottedCard;
              const isPulsing = pulsedSlot?.idx === slotIdx;

              return (
                <button
                  key={slotIdx}
                  type="button"
                  role="listitem"
                  aria-label={
                    slottedCard
                      ? `Slot ${slotIdx + 1}: ${slottedCard.name}`
                      : `Slot ${slotIdx + 1}: Empty`
                  }
                  onClick={() => {
                    if (slottedCard) {
                      const cardIdx = deck.findIndex((c) => c.id === slottedCard.id);
                      if (cardIdx >= 0) scrollToCardIndex(cardIdx);
                    } else {
                      setPreferredSlot(slotIdx);
                      onNotice(`Targeted empty Slot ${slotIdx + 1}`);
                    }
                  }}
                  className="relative h-[58px] rounded-xl flex flex-col items-center justify-center p-1 cursor-pointer transition-transform active:scale-95 overflow-hidden"
                  style={{
                    background: slottedCard
                      ? slottedCard.rarity === 'SHADOW'
                        ? 'linear-gradient(155deg, #4C1D95 0%, #1B0938 100%)'
                        : slotRole?.gradient
                      : 'rgba(9, 5, 22, 0.72)',
                    border: isActiveCardInSlot
                      ? '2px solid #FFFFFF'
                      : isPreferredTarget
                        ? '1.5px solid #67E8F9'
                        : slottedCard
                          ? `1px solid ${slotTheme?.accentHex ?? '#A78BFA'}`
                          : '1px solid rgba(255, 255, 255, 0.14)',
                  }}
                >
                  {isPulsing && (
                    <span
                      key={pulsedSlot?.tick}
                      aria-hidden="true"
                      className="animate-slot-flash pointer-events-none absolute inset-0 rounded-xl border-2 border-[#FFFFFF] bg-[#67E8F9]/35"
                    />
                  )}

                  {slottedCard ? (
                    <>
                      <span className="text-[11px] font-black text-white tabular-nums leading-none">
                        {slottedCard.atk}
                      </span>
                      <span className="mt-1 text-[7.5px] font-extrabold text-white/90 truncate max-w-full leading-none">
                        {slottedCard.name.split(' ')[0]}
                      </span>
                      <span className="mt-0.5 text-[6.5px] font-bold uppercase text-white/75 leading-none">
                        {slottedCard.rarity === 'SHADOW' ? 'SHD' : `S${slotIdx + 1}`}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-base font-black text-white/40 leading-none">+</span>
                      <span className="mt-0.5 text-[7px] font-bold text-white/45 uppercase leading-none">
                        S{slotIdx + 1}
                      </span>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* 3) FLOATING HORIZONTAL SWIPEABLE CARD CAROUSEL + PEDESTAL */}
        <div className="relative shrink-0 h-[314px] flex flex-col items-center justify-center overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 inset-x-4 h-[48px]"
          >
            <svg viewBox="0 0 320 56" preserveAspectRatio="none" fill="none" className="w-full h-full">
              <ellipse cx="160" cy="34" rx="116" ry="16" fill="#060211" fillOpacity="0.92" />
              <ellipse cx="160" cy="34" rx="74" ry="8" fill={activeTheme.accentHex} fillOpacity="0.28" />
            </svg>
          </div>

          <div
            ref={trackRef}
            data-scrollable="true"
            onScroll={handleTrackScroll}
            aria-label="Card Arsenal Carousel"
            className="relative z-10 w-full h-full flex items-center overflow-x-auto overflow-y-hidden snap-x snap-mandatory scrollbar-none touch-pan-x pt-2 pb-2"
          >
            <div aria-hidden="true" className="shrink-0 w-[calc(50%-98px)]" />

            {deck.map((card, idx) => {
              const offset = idx - safeIndex;
              const isCenter = offset === 0;
              const cardEquipped = slots.includes(card.id);

              const transformStr = isCenter
                ? 'scale(1.04) translate3d(0, -2px, 0) rotate(0deg)'
                : offset < 0
                  ? 'scale(0.84) translate3d(8px, 12px, 0) rotate(-6deg)'
                  : 'scale(0.84) translate3d(-8px, 12px, 0) rotate(6deg)';

              const opacityClass = isCenter ? 'opacity-100 z-20' : Math.abs(offset) === 1 ? 'opacity-72 z-10' : 'opacity-45 z-0';

              return (
                <div
                  key={card.id}
                  ref={(el) => {
                    cardItemRefs.current[idx] = el;
                  }}
                  data-testid={`carousel-card-${card.id}`}
                  data-active={isCenter ? 'true' : 'false'}
                  onClick={() => handleCardTapInteraction(card.id, idx, 'carousel')}
                  className={`relative shrink-0 w-[196px] mx-1.5 snap-center flex items-center justify-center transition-[transform,opacity] duration-200 ease-out cursor-pointer ${opacityClass}`}
                  style={{ transform: transformStr }}
                >
                  {isCenter && isTearingActive && nextCardAfterTear ? (
                    <TornPaperRip
                      direction="left-to-right"
                      tone="cream"
                      roughness={72}
                      durationMs={820}
                      onComplete={() => {
                        const res = sacrificeDeckCard(player, card.id);
                        setTearingCardId(null);
                        if (res.sacrificed) {
                          setPlayer((prev) => sacrificeDeckCard(prev, card.id).nextState);
                          onNotice(`Sacrificed ${res.sacrificed.name} · +${res.coresGained} Cores`);
                        }
                      }}
                      fromSlot={
                        <RpgCard
                          name={card.name}
                          rarity={card.rarity}
                          atk={card.atk}
                          def={card.def}
                          hp={card.hp}
                          special={card.special}
                          penaltyTag={card.penaltyTag}
                          foil={player.equippedFoil}
                          size="carousel"
                        />
                      }
                      toSlot={
                        <RpgCard
                          name={nextCardAfterTear.name}
                          rarity={nextCardAfterTear.rarity}
                          atk={nextCardAfterTear.atk}
                          def={nextCardAfterTear.def}
                          hp={nextCardAfterTear.hp}
                          special={nextCardAfterTear.special}
                          penaltyTag={nextCardAfterTear.penaltyTag}
                          foil={player.equippedFoil}
                          size="carousel"
                        />
                      }
                    />
                  ) : (
                    <div className="relative">
                      <RpgCard
                        name={card.name}
                        rarity={card.rarity}
                        atk={card.atk}
                        def={card.def}
                        hp={card.hp}
                        special={card.special}
                        penaltyTag={card.penaltyTag}
                        foil={player.equippedFoil}
                        size="carousel"
                      />
                      {cardEquipped && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-2 -right-2 z-30 w-4.5 h-4.5 rotate-45 bg-[#120A2A] border border-[#67E8F9] flex items-center justify-center"
                        >
                          <span className="w-1.5 h-1.5 bg-[#67E8F9]" />
                        </span>
                      )}
                      {!isCenter && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-[14px] bg-[#0B051A]/38 z-30"
                        />
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            <div aria-hidden="true" className="shrink-0 w-[calc(50%-98px)]" />
          </div>
        </div>

        {/* 4) ACTIVE CARD EQUIP / UNEQUIP + SACRIFICE + HOLO FOILS */}
        <div className="shrink-0 flex flex-col gap-1.5">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <CardRarityGem rarity={activeCard.rarity} className="w-3.5 h-3.5 shrink-0" />
              <span className="text-xs font-black text-white truncate">{activeCard.name}</span>
            </div>
            <span className="text-[10px] font-extrabold uppercase shrink-0" style={{ color: activeTheme.metalTop }}>
              {activeCard.rarity} · {activeCard.special}
            </span>
          </div>

          <button
            type="button"
            data-testid="carousel-equip-toggle"
            onClick={() => handleEquipForCard(activeCard.id)}
            className="w-full h-11 rounded-2xl px-4 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] transition-transform"
            style={
              isEquipped
                ? {
                    background:
                      'linear-gradient(135deg, rgba(6,182,212,0.38) 0%, rgba(217,119,6,0.34) 55%, rgba(24,13,56,0.95) 100%)',
                    border: '1.5px solid #FDE68A',
                  }
                : isShadowReplaceOrFull
                  ? {
                      background:
                        'linear-gradient(135deg, rgba(124,58,237,0.42) 0%, rgba(185,28,28,0.38) 60%, rgba(18,8,38,0.98) 100%)',
                      border: '1.5px solid #E9D5FF',
                    }
                  : {
                      background:
                        'linear-gradient(135deg, #6D28D9 0%, #4C1D95 100%)',
                      border: '1.5px solid #DDD6FE',
                    }
            }
          >
            {isEquipped && <CheckRuneIcon className="w-4.5 h-4.5 text-[#FDE68A]" />}
            <span className="text-xs font-black tracking-[0.16em] uppercase text-white">
              {isEquipped ? 'EQUIPPED' : isShadowReplaceOrFull ? 'REPLACE SLOT' : 'EQUIP CARD'}
            </span>
            <span className="text-[10px] font-bold text-white/80">
              {isEquipped
                ? `· Slot ${equippedSlotIdx + 1}`
                : typeof preferredSlot === 'number'
                  ? `· Target S${preferredSlot + 1}`
                  : ''}
            </span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={deck.length <= 1 || Boolean(tearingCardId)}
              onClick={() => setTearingCardId(activeCard.id)}
              className="rounded-xl rpg-reliquary-tablet h-9 px-2.5 flex items-center justify-center gap-1.5 text-[10px] font-black text-[#FECACA] cursor-pointer disabled:opacity-40 active:scale-[0.98]"
            >
              <CoreCoinIcon className="w-[18px] h-[18px] shrink-0" />
              <span className="truncate">
                {isTearingActive
                  ? 'TEARING...'
                  : `SACRIFICE +${activeCard.rarity === 'SHADOW' ? 35 : 25}`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowFoilsDrawer(true)}
              className="rounded-xl rpg-reliquary-tablet h-9 px-2.5 flex items-center justify-center gap-1.5 text-[10px] font-black text-[#FDE68A] cursor-pointer active:scale-[0.98]"
            >
              <span className="w-2 h-2 rotate-45 bg-[#F59E0B] border border-[#FEF3C7]" />
              <span className="truncate">
                FOIL: {(CARD_FOIL_CATALOG.find((f) => f.id === player.equippedFoil)?.label ?? 'Glare').split(' ')[0].toUpperCase()}
              </span>
            </button>
          </div>
        </div>

        {/* 5) VIBRANT CARD COLLECTION LIST (Royal Blue / Fiery Orange / Vivid Purple / Shadow) */}
        <section aria-label="Card Collection" className="shrink-0 flex flex-col gap-2 pt-1">
          <div className="flex items-center justify-between px-0.5">
            <h3 className="text-xs font-black tracking-wide text-[#E9D5FF] uppercase">
              Card Collection
            </h3>
            <span className="text-[10px] font-bold text-[#67E8F9]">
              Double-tap card to equip / unequip
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {deck.map((card, idx) => {
              const role = getCardRole(card.special);
              const roleTheme = ROLE_BODY_THEME[role];
              const isShadow = card.rarity === 'SHADOW';
              const inDeck = slots.includes(card.id);
              const hpVal = getCardDisplayHp(card);

              return (
                <button
                  key={card.id}
                  type="button"
                  data-testid={`collection-card-${card.id}`}
                  data-equipped={inDeck ? 'true' : 'false'}
                  onClick={() => handleCardTapInteraction(card.id, idx, 'list')}
                  className={`w-full rounded-2xl p-3 flex items-center justify-between gap-2.5 text-left cursor-pointer active:scale-[0.99] transition-transform ${
                    inDeck ? 'ring-1.5 ring-[#67E8F9]' : ''
                  }`}
                  style={{
                    background: isShadow
                      ? 'linear-gradient(135deg, #3B1370 0%, #170630 100%)'
                      : roleTheme.gradient,
                    borderTop: `1.5px solid ${inDeck ? '#67E8F9' : isShadow ? '#E9D5FF' : roleTheme.borderTop}`,
                    borderBottom: `2px solid ${isShadow ? '#1B0726' : roleTheme.borderBot}`,
                    boxShadow: '0 4px 0 rgba(5, 2, 16, 0.72)',
                  }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-black text-white truncate">
                        {card.name}
                      </span>
                      {card.penaltyTag && (
                        <span className="rounded-md px-1.5 py-[1px] bg-[#991B1B] border border-[#FECACA]/70 text-[8px] font-black text-white whitespace-nowrap">
                          {card.penaltyTag}
                        </span>
                      )}
                    </div>
                    <p className="text-[10.5px] font-bold text-white/85 truncate">
                      {isShadow ? 'SHADOW' : roleTheme.subtitle} · {getCardEffectText(card.special)}
                    </p>
                  </div>

                  {/* Bold DEF | ATK | HP + Equipped Status */}
                  <div className="shrink-0 flex items-center gap-2.5">
                    <div className="flex items-center gap-2 text-center tabular-nums">
                      <div>
                        <span className="block text-sm font-black text-white leading-none">{card.def}</span>
                        <span className="text-[7px] font-bold text-white/75 uppercase">DEF</span>
                      </div>
                      <div>
                        <span className="block text-sm font-black text-white leading-none">{card.atk}</span>
                        <span className="text-[7px] font-bold text-white/75 uppercase">ATK</span>
                      </div>
                      <div>
                        <span className="block text-sm font-black text-[#FEF3C7] leading-none">{hpVal}</span>
                        <span className="text-[7px] font-bold text-[#FEF3C7]/80 uppercase">HP</span>
                      </div>
                    </div>

                    <span
                      className={`rounded-full px-2 py-0.5 text-[8.5px] font-black uppercase ${
                        inDeck
                          ? 'bg-white text-[#1E1B4B]'
                          : 'bg-black/35 text-white/85 border border-white/25'
                      }`}
                    >
                      {inDeck ? 'EQUIPPED' : '2x EQUIP'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* SWAP SLOT Modal when 5/5 Deck Slots are Full */}
      {swapSlotCardId && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Swap Deck Slot"
          data-testid="deck-swap-slot-modal"
          className="absolute inset-0 z-50 bg-[#0A051C] p-4 flex items-center justify-center animate-window-enter"
        >
          <div className="rpg-liquid-glass w-full rounded-2xl p-4 flex flex-col gap-3">
            <div className="text-center">
              <p className="text-xs font-black tracking-[0.18em] text-[#67E8F9] uppercase">
                SWAP SLOT (5/5 FULL)
              </p>
              <p className="mt-1 text-xs font-bold text-white">
                Select a slot to replace with{' '}
                {deck.find((c) => c.id === swapSlotCardId)?.name ?? 'Card'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-1.5">
              {slots.map((id, idx) => {
                const slotted = id ? deck.find((c) => c.id === id) : undefined;
                return (
                  <button
                    key={idx}
                    type="button"
                    data-testid={`deck-swap-slot-${idx}`}
                    onClick={() => handleEquipForCard(swapSlotCardId, idx)}
                    className="rpg-liquid-glass rounded-xl h-10 px-3 flex items-center justify-between text-xs font-black text-white cursor-pointer active:scale-[0.98]"
                  >
                    <span>
                      Slot {idx + 1}: {slotted?.name ?? 'Empty'}
                    </span>
                    <span className="text-[10px] text-[#FDE68A] uppercase">SWAP</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setSwapSlotCardId(null)}
              className="h-10 rounded-full bg-white/12 border border-white/25 text-xs font-black tracking-wider text-white uppercase cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Holo Foil Selector Drawer */}
      {showFoilsDrawer && (
        <div
          role="region"
          aria-label="Card Holo Foils"
          className="absolute inset-0 z-50 bg-[#0A051C] p-4 flex flex-col justify-between gap-2.5 animate-window-enter"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rotate-45 bg-[#F59E0B]" />
              <span className="text-xs font-black tracking-[0.16em] text-[#FDE68A] uppercase">
                Card Holo Foils
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-black text-white">
              <CoreCoinIcon className="w-4.5 h-4.5" />
              <span>{player.cores}</span>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-2">
            {CARD_FOIL_CATALOG.map((foilOpt) => {
              const isUnlocked = (player.unlockedFoils ?? ['none']).includes(foilOpt.id);
              const isFoilEquipped = (player.equippedFoil ?? 'none') === foilOpt.id;
              return (
                <button
                  key={foilOpt.id}
                  type="button"
                  aria-pressed={isFoilEquipped}
                  onClick={() => {
                    const outcome = unlockOrEquipFoil(player, foilOpt.id as CardFoilId);
                    if (outcome.error) {
                      onNotice(outcome.error);
                      return;
                    }
                    setPlayer((prev) => unlockOrEquipFoil(prev, foilOpt.id as CardFoilId).nextState);
                    onNotice(
                      outcome.unlockedNow
                        ? `Unlocked & Equipped ${foilOpt.label}! (-${foilOpt.cost} Cores)`
                        : `Equipped ${foilOpt.label}`,
                    );
                  }}
                  className="rpg-liquid-glass rounded-xl px-3.5 py-2.5 flex items-center justify-between cursor-pointer active:scale-[0.99]"
                  style={
                    isFoilEquipped
                      ? {
                          border: '1.5px solid #FEF3C7',
                          background: 'linear-gradient(135deg, rgba(139,92,246,0.35), rgba(14,8,34,0.96))',
                        }
                      : undefined
                  }
                >
                  <div className="text-left">
                    <p className="text-xs font-black text-white">{foilOpt.label}</p>
                    <p className="text-[10px] font-semibold text-[#94A3B8]">
                      {isFoilEquipped
                        ? 'Currently Active'
                        : isUnlocked
                          ? 'Unlocked · Tap to Equip'
                          : 'UNLOCK IN STORE'}
                    </p>
                  </div>
                  {isFoilEquipped ? (
                    <CheckRuneIcon className="w-4.5 h-4.5 text-[#67E8F9]" />
                  ) : isUnlocked ? (
                    <span className="text-[10px] font-black text-[#67E8F9]">EQUIP</span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] font-black text-[#FDE68A]">
                      <LockedRunePadlockIcon className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <CoreCoinIcon className="w-3.5 h-3.5" />
                      {foilOpt.cost}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowFoilsDrawer(false)}
            className="h-11 rounded-full bg-white/12 border border-white/25 text-xs font-black tracking-[0.18em] text-white uppercase cursor-pointer"
          >
            Return to Arsenal
          </button>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* MAIN FLOATING WINDOW HOST                                          */
/* ------------------------------------------------------------------ */

export const ActiveSystemWindowHost: React.FC<{
  activeWindow: Exclude<ActiveWindow, null>;
  player: PlayerState;
  setPlayer: React.Dispatch<React.SetStateAction<PlayerState>>;
  onOpenWindow: (win: ActiveWindow) => void;
  onClose: () => void;
  onNotice: (msg: string) => void;
}> = ({ activeWindow, player, setPlayer, onOpenWindow, onClose, onNotice }) => {
  const [draftStance, setDraftStance] = useState<ArenaStance>(player.selectedStance);

  if (activeWindow.type === 'coliseum') {
    return (
      <ArenaColiseum
        player={player}
        setPlayer={setPlayer}
        fromScenario={activeWindow.fromScenario}
        onClose={onClose}
        onNotice={onNotice}
      />
    );
  }

  if (activeWindow.type === 'deck') {
    return (
      <DeckScreenView
        player={player}
        setPlayer={setPlayer}
        onOpenArena={() => onOpenWindow({ type: 'arena' })}
        onClose={onClose}
        onNotice={onNotice}
      />
    );
  }

  if (activeWindow.type === 'scenario') {
    return (
      <SystemWindow
        title="SCENARIO STATUS"
        theme="scenario"
        onClose={onClose}
        backgroundSigil={<CrimsonGateSigil className="w-64 h-64" />}
      >
        <div className="py-1 flex flex-col items-center text-center gap-2">
          <div className="flex items-center gap-2.5 text-[11px] font-bold tracking-[0.16em] text-[#CBD5E1]">
            <span className="text-[#67E8F9] font-black">GATE-03</span>
            <span aria-hidden="true">•</span>
            <span className="tabular-nums">
              DAY {player.scenarioDay} / {player.scenarioTotalDays}
            </span>
          </div>

          <h2 className="rpg-engraved-title text-[24px] leading-none font-black tracking-[0.08em] text-[#F8FAFC] uppercase">
            {player.scenarioTitle}
          </h2>
          <div className="rpg-energy-divider w-44" aria-hidden="true" />

          <div className="rounded-xl rpg-reliquary-tablet mt-1 px-4 py-2">
            <p className="text-xs font-extrabold tracking-wide text-[#E9D5FF]">
              HIDDEN RULE: {player.hiddenRuleRevealed ? player.hiddenRuleText : '???'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1.5" aria-label="Scenario days progress">
          {Array.from({ length: player.scenarioTotalDays }, (_, idx) => (
            <div
              key={idx}
              className={`h-2.5 rounded-full border ${
                idx < player.scenarioDay
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] border-[#DDD6FE]/80'
                  : 'bg-[#090B14] border-slate-800'
              }`}
            />
          ))}
        </div>

        <div className="flex flex-col gap-2.5 pt-1">
          <button
            type="button"
            disabled={player.hiddenRuleRevealed || player.insight <= 0}
            onClick={() => {
              setPlayer((prev) => revealHiddenRule(prev));
              onNotice('Hidden Rule deciphered (-1 Insight)');
            }}
            className="rounded-xl rpg-reliquary-tablet h-11 px-3 flex items-center justify-center gap-2 text-xs font-black text-[#67E8F9] disabled:opacity-40 cursor-pointer"
          >
            <InsightGemIcon filled className="w-4 h-4" />
            <span>
              {player.hiddenRuleRevealed
                ? 'Rule Revealed'
                : 'Spend 1 Insight ◆ to Reveal Rule'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenWindow({ type: 'arena', fromScenario: true });
            }}
            className="rounded-2xl relative overflow-hidden w-full h-12 bg-gradient-to-r from-[#5B21B6] via-[#8B5CF6] to-[#4338CA] border border-white/25 text-sm font-black tracking-[0.18em] text-[#F8FAFC] uppercase cursor-pointer active:scale-[0.98] transition-transform"
          >
            Commence Duel
          </button>
        </div>
      </SystemWindow>
    );
  }

  if (activeWindow.type === 'arena') {
    return (
      <SystemWindow title="ARENA MATCHUP" theme="danger" onClose={onClose}>
        <div
          className="rounded-2xl rpg-reliquary-tablet relative py-3 px-4 flex flex-col items-center text-center overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(239, 68, 68, 0.24), rgba(139, 92, 246, 0.14) 55%, rgba(10, 6, 24, 0.96) 95%)',
          }}
        >
          <span className="text-[10px] font-black tracking-[0.18em] text-[#FCA5A5] uppercase">
            Opponent · E-Rank Upset (+50% Bonus)
          </span>
          <VexBossCrestSvg className="w-24 h-24 my-1" />
          <h2 className="rpg-engraved-title text-[26px] leading-none font-black tracking-wide text-[#F8FAFC]">
            @Vex
          </h2>
          <div className="rpg-energy-divider w-28 my-1.5" aria-hidden="true" />
          <div className="flex items-center gap-2.5 text-xs font-black">
            <span className="text-[#F59E0B]">B-RANK</span>
            <span className="text-slate-500">·</span>
            <span className="text-[#EF4444]">AGGRO</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[10.5px] font-black tracking-[0.16em] text-[#CBD5E1] text-center uppercase">
            Select Stance
          </span>
          <div className="grid grid-cols-3 gap-2">
            {STANCES.map(({ id, bonus, Icon, activeStyle }) => {
              const selected = draftStance === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setDraftStance(id)}
                  className={`rounded-xl rpg-reliquary-tablet relative overflow-hidden py-2.5 px-1.5 flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                    selected ? activeStyle : 'text-[#CBD5E1]'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                  <span className="text-[10px] font-black tracking-wide uppercase">
                    {id}
                  </span>
                  <span className="text-[8.5px] font-bold text-[#94A3B8]">{bonus}</span>
                </button>
              );
            })}
          </div>
        </div>

        {player.lastDuelResult && (
          <p className="text-[11px] font-bold text-center text-[#FDE68A]">
            {player.lastDuelResult}
          </p>
        )}

        <button
          type="button"
          onClick={() => {
            setPlayer((prev) => lockArenaStance(prev, draftStance));
            onOpenWindow({ type: 'coliseum', fromScenario: activeWindow.fromScenario });
          }}
          className="rounded-2xl relative overflow-hidden w-full h-12 bg-gradient-to-r from-[#991B1B] via-[#EF4444] to-[#7F1D1D] border border-white/25 text-sm font-black tracking-[0.18em] text-[#F8FAFC] uppercase cursor-pointer active:scale-[0.98] transition-transform"
        >
          Lock Stance
        </button>
      </SystemWindow>
    );
  }

  if (activeWindow.type === 'status') {
    const activeShadow = player.deck.find((c) => c.equipped && c.rarity === 'SHADOW');
    const xpPct = Math.max(4, Math.min(100, Math.round((player.xp / player.xpMax) * 100)));
    const xpScale = Math.max(0.04, Math.min(1, player.xp / player.xpMax));

    return (
      <SystemWindow title="STATUS WINDOW" theme="system" onClose={onClose}>
        {/* TOP: Ornate E-Rank Crest (left) + Identity & Forged XP Conduit Bar (right) */}
        <div className="flex items-center gap-3.5 pt-0.5">
          <HeroRankCrestSvg rank={player.rank} className="w-[82px] h-[88px] shrink-0" />
          <div className="flex-1 min-w-0 flex flex-col gap-1.5">
            <h2 className="rpg-engraved-title text-[21px] leading-none font-black tracking-wide text-[#F8FAFC] truncate">
              {player.username}
            </h2>
            <p className="text-[11.5px] font-bold text-[#67E8F9]">
              {player.rank}-Rank Mortal • Lv.{player.level}
            </p>

            {/* Forged XP Conduit Bar */}
            <div className="pt-1 flex flex-col gap-1" aria-label={`Experience ${player.xp} of ${player.xpMax}`}>
              <div className="flex items-center justify-between text-[9.5px] font-extrabold tracking-wider text-[#94A3B8]">
                <span>XP CONDUIT</span>
                <span className="text-[#E2E8F0] tabular-nums">
                  {player.xp}/{player.xpMax}
                </span>
              </div>
              <div className="relative h-2.5 w-full rounded-full bg-[#070414] overflow-hidden border border-[#8B5CF6]/45 p-[1px]">
                <div
                  className="rpg-bar-fill h-full w-full rounded-full bg-gradient-to-r from-[#5B21B6] via-[#8B5CF6] to-[#06B6D4]"
                  style={{ transform: `scaleX(${xpScale})` }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 w-[3px] bg-[#FFFFFF]"
                  style={{ left: `calc(${xpPct}% - 2px)` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="rpg-energy-divider" aria-hidden="true" />

        {/* MIDDLE: Three Clean Recessed Liquid-Glass Stat Tablets (ATK, DEF, INSIGHT) */}
        <div className="grid grid-cols-3 gap-2">
          <div className="rpg-liquid-glass rounded-xl py-2.5 px-2 flex flex-col items-center text-center">
            <span className="text-[9.5px] font-black tracking-[0.16em] text-[#94A3B8] uppercase">
              ATK
            </span>
            <span className="rpg-engraved-title mt-0.5 text-[24px] leading-none font-black text-[#FCA5A5] tabular-nums">
              {player.atk}
            </span>
          </div>

          <div className="rpg-liquid-glass rounded-xl py-2.5 px-2 flex flex-col items-center text-center">
            <span className="text-[9.5px] font-black tracking-[0.16em] text-[#94A3B8] uppercase">
              DEF
            </span>
            <span className="rpg-engraved-title mt-0.5 text-[24px] leading-none font-black text-[#67E8F9] tabular-nums">
              {player.def}
            </span>
          </div>

          <div className="rpg-liquid-glass rounded-xl py-2.5 px-2 flex flex-col items-center text-center">
            <span className="text-[9.5px] font-black tracking-[0.16em] text-[#94A3B8] uppercase">
              INSIGHT
            </span>
            <span className="rpg-engraved-title mt-0.5 text-[24px] leading-none font-black text-[#DDD6FE] tabular-nums">
              {player.insight}/{player.maxInsight}
            </span>
          </div>
        </div>

        <div className="rpg-energy-divider" aria-hidden="true" />

        {/* LOWER: Active Shadow Card Miniature Slot + 2 Locked Skill Slot Runes + Core Balance */}
        <div className="flex flex-col gap-2">
          <div className="rpg-liquid-glass rounded-xl px-3 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-9 h-11 rounded-lg shrink-0 flex items-center justify-center border border-[#8B5CF6]/70"
                style={{
                  background: activeShadow
                    ? 'linear-gradient(155deg, #3B1370 0%, #0D051E 100%)'
                    : '#070414',
                }}
              >
                {activeShadow ? (
                  <SpecialIcon special={activeShadow.special} className="w-5 h-5" />
                ) : (
                  <span className="w-2 h-2 rotate-45 bg-slate-700" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-[8.5px] font-black tracking-[0.14em] text-[#C084FC] uppercase">
                  Active Shadow Vessel
                </p>
                <p className="rpg-engraved-title text-xs font-black text-[#F8FAFC] truncate">
                  {activeShadow ? activeShadow.name : 'Unassigned'}
                </p>
                {activeShadow && (
                  <p className="text-[10px] font-bold text-[#94A3B8] tabular-nums">
                    ATK {activeShadow.atk} · DEF {activeShadow.def} · {activeShadow.special}
                  </p>
                )}
              </div>
            </div>

            {activeShadow?.penaltyTag && (
              <span className="rounded-md shrink-0 px-2 py-1 bg-gradient-to-b from-[#DC2626] to-[#7F1D1D] border border-[#FECACA]/65 text-[8px] font-black text-[#FFF1F2] whitespace-nowrap">
                {activeShadow.penaltyTag}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-1.5">
            {[
              { label: 'Skill Slot 1 — Unlocks Lv.5', title: 'Shadow Domain' },
              { label: 'Skill Slot 2 — Unlocks Lv.10', title: "Monarch's Aura" },
            ].map((slot) => (
              <div
                key={slot.label}
                className="rpg-liquid-glass rounded-xl px-3 py-2 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    aria-hidden="true"
                    className="w-5 h-5 rounded-md shrink-0 bg-[#080518] border border-slate-700 flex items-center justify-center"
                  >
                    <span className="w-1.5 h-1.5 rotate-45 bg-slate-600" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#E2E8F0] truncate">
                      {slot.label}
                    </p>
                    <p className="text-[9px] font-bold tracking-wider text-[#64748B] uppercase">
                      {slot.title}
                    </p>
                  </div>
                </div>
                <LockedRunePadlockIcon className="w-4 h-4 shrink-0 text-[#64748B]" />
              </div>
            ))}
          </div>

          <div className="pt-0.5 px-1 flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-[0.14em] text-[#94A3B8] uppercase">
              Treasury Balance
            </span>
            <div className="flex items-center gap-1.5">
              <CoreCoinIcon className="w-5 h-5 shrink-0" />
              <span className="text-sm font-black text-[#F8FAFC] tabular-nums">
                {player.cores}
              </span>
              <span className="text-[10px] font-extrabold tracking-wider text-[#FDE68A]">
                CORES
              </span>
            </div>
          </div>
        </div>
      </SystemWindow>
    );
  }

  if (activeWindow.type === 'packs') {
    return (
      <PackOpenerView
        player={player}
        setPlayer={setPlayer}
        onOpenDeck={() => onOpenWindow({ type: 'deck' })}
        onClose={onClose}
        onNotice={onNotice}
      />
    );
  }

  if (activeWindow.type === 'skills') {
    return (
      <PassiveSkillsView
        player={player}
        setPlayer={setPlayer}
        onClose={onClose}
        onNotice={onNotice}
      />
    );
  }

  if (activeWindow.type === 'quests') {
    return (
      <SystemWindow title="SYSTEM QUESTS" theme="system" onClose={onClose}>
        <div className="py-2 flex flex-col items-center text-center gap-2.5">
          <QuestsBurningScrollEmblem className="w-20 h-20" />
          <h2 className="rpg-engraved-title text-lg font-black tracking-wide text-[#F8FAFC] uppercase">
            Daily Trial: Crimson Gate
          </h2>
          <div className="rpg-energy-divider w-36" aria-hidden="true" />
          <p className="text-xs font-semibold text-[#CBD5E1]">
            Clear Day {player.scenarioDay}/{player.scenarioTotalDays} inside {player.scenarioTitle}.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-2xl h-11 bg-gradient-to-r from-[#6D28D9] to-[#8B5CF6] text-xs font-black tracking-[0.18em] text-[#F8FAFC] uppercase cursor-pointer"
        >
          Acknowledge
        </button>
      </SystemWindow>
    );
  }

  if (activeWindow.type === 'alert') {
    return (
      <SystemWindow title="SYSTEM NOTIFICATION" theme="ascended" onClose={onClose}>
        <p className="text-xs font-bold text-[#FDE68A]">
          WATCHER ALERT · {player.watchers} Ascended constellations are observing your {player.rank}-Rank progression.
        </p>
        <div className="rpg-energy-divider" aria-hidden="true" />
        <p className="text-xs text-[#CBD5E1]">
          DAILY QUEST · Complete 1 Ranked Arena Matchup or Gate trial before midnight.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-2xl h-11 bg-gradient-to-r from-[#D97706] to-[#F59E0B] text-[#05060C] text-xs font-black tracking-widest uppercase cursor-pointer"
        >
          Dismiss Alert
        </button>
      </SystemWindow>
    );
  }

  return (
    <SystemWindow title="SYSTEM DISPLAY" theme="system" onClose={onClose}>
      <div className="flex items-center justify-between py-1">
        <span className="text-sm font-semibold text-[#F8FAFC]">CRT Scanline Overlay</span>
        <button
          type="button"
          onClick={() =>
            setPlayer((prev) => ({ ...prev, scanlinesEnabled: !prev.scanlinesEnabled }))
          }
          className="rounded-xl rpg-reliquary-tablet px-3 py-1.5 text-xs font-black text-[#67E8F9] cursor-pointer"
        >
          {player.scanlinesEnabled ? 'ON' : 'OFF'}
        </button>
      </div>
      <div className="flex items-center justify-between py-1">
        <span className="text-sm font-semibold text-[#F8FAFC]">Ambient Ember Sparks</span>
        <button
          type="button"
          onClick={() =>
            setPlayer((prev) => ({ ...prev, particlesEnabled: !prev.particlesEnabled }))
          }
          className="rounded-xl rpg-reliquary-tablet px-3 py-1.5 text-xs font-black text-[#67E8F9] cursor-pointer"
        >
          {player.particlesEnabled ? 'ON' : 'OFF'}
        </button>
      </div>
    </SystemWindow>
  );
};
