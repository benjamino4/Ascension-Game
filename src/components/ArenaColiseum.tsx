import React, { useEffect, useRef, useState } from 'react';
import {
  advanceAfterClash,
  assignCardToRole,
  canEndPhase,
  completeAriseExtraction,
  createInitialColiseumState,
  doesCardMatchRole,
  endPlanningPhase,
  getNativeRoleSlot,
  getPlayerSkillMonarchLevel,
  isCardAssignedToSlot,
  resolveFormationClash,
  ROLE_SLOTS,
  triggerAriseShatter,
  unassignRoleSlot,
  type ArenaCard,
  type ColiseumDuelState,
  type RoleSlot,
} from '../arenaEngine';
import {
  applyColiseumOutcome,
  extractAndEquipShadow,
  type PlayerState,
} from '../gameState';
import {
  ArenaHiddenCardBackSvg,
  ChannelEyeIcon,
  CloseRuneIcon,
  CoreCoinIcon,
  GuardShieldIcon,
  HammerSolidIcon,
  HeartSolidIcon,
  LaurelWreathSvg,
  RankCrestShield,
  ShieldSolidIcon,
  SkullSolidIcon,
  StrikeSwordIcon,
  TrophySolidIcon,
  VexBossCrestSvg,
} from '../icons';
import {
  ArenaBoard25D,
  HpArcGauge,
  RoleClashFxOverlay,
} from './ArenaBoardSvg';
import { RpgCard } from './RpgCard';
import { TornPaperRip } from './TornPaperRip';

interface ArenaColiseumProps {
  player: PlayerState;
  setPlayer: React.Dispatch<React.SetStateAction<PlayerState>>;
  fromScenario?: boolean;
  onClose: () => void;
  onNotice: (msg: string) => void;
}

const TURN_TIMER_SECONDS = 40;
const REVEAL_DURATION_MS = 520;
const CLASH_DURATION_MS = 1850;

const ROLE_META: Record<
  RoleSlot,
  {
    title: string;
    hint: string;
    border: string;
    glowBg: string;
    textColor: string;
    Icon: React.FC<{ className?: string }>;
  }
> = {
  WARRIOR: {
    title: 'WARRIOR',
    hint: 'STRIKE',
    border: 'rgba(251, 146, 60, 0.55)',
    glowBg: 'linear-gradient(165deg, rgba(124,45,18,0.68) 0%, rgba(30,10,6,0.92) 100%)',
    textColor: '#FED7AA',
    Icon: StrikeSwordIcon,
  },
  SENTINEL: {
    title: 'SENTINEL',
    hint: 'GUARD',
    border: 'rgba(56, 189, 248, 0.55)',
    glowBg: 'linear-gradient(165deg, rgba(7,89,133,0.68) 0%, rgba(6,20,44,0.92) 100%)',
    textColor: '#BAE6FD',
    Icon: GuardShieldIcon,
  },
  MAGE: {
    title: 'MAGE',
    hint: 'CHANNEL',
    border: 'rgba(192, 132, 252, 0.55)',
    glowBg: 'linear-gradient(165deg, rgba(88,28,135,0.68) 0%, rgba(18,7,38,0.92) 100%)',
    textColor: '#E9D5FF',
    Icon: ChannelEyeIcon,
  },
};

const PlayerRoleSocket: React.FC<{
  role: RoleSlot;
  card: ArenaCard | null;
  phase: ColiseumDuelState['phase'];
  highlighted: boolean;
  resolvedCard?: ArenaCard;
  onTap: () => void;
}> = ({ role, card, phase, highlighted, resolvedCard, onTap }) => {
  const meta = ROLE_META[role];
  const Icon = meta.Icon;

  if ((phase === 'REVEAL' || phase === 'CLASH_RESOLVE') && resolvedCard) {
    return (
      <div
        data-testid={`player-slot-${role}`}
        className="relative flex flex-col items-center animate-slot-reveal"
      >
        <RpgCard
          name={resolvedCard.name}
          rarity={resolvedCard.rarity}
          atk={resolvedCard.atk}
          def={resolvedCard.def}
          hp={resolvedCard.currentHp}
          maxHp={resolvedCard.maxHp}
          special={resolvedCard.special}
          penaltyTag={resolvedCard.penaltyTag}
          size="slot"
          drained={resolvedCard.defeated}
        />
        <span
          className="mt-0.5 rounded px-1 py-[1px] bg-[#0B051B] border border-white/15 text-[6.5px] font-black tracking-wider uppercase"
          style={{ color: resolvedCard.defeated ? '#EF4444' : meta.textColor }}
        >
          {resolvedCard.defeated ? `${role} KO` : `${role} · ${resolvedCard.currentHp}HP`}
        </span>
      </div>
    );
  }

  return (
    <button
      type="button"
      data-testid={`player-slot-${role}`}
      onClick={onTap}
      disabled={phase !== 'PLANNING'}
      aria-label={
        card
          ? `${role} socket assigned ${card.name} face-down. Tap to return to hand.`
          : `${role} socket empty. Tap to assign selected card.`
      }
      className={`relative flex flex-col items-center cursor-pointer transition-transform active:scale-95 ${
        highlighted ? 'scale-[1.06]' : ''
      }`}
    >
      {card ? (
        <div className="flex flex-col items-center">
          <ArenaHiddenCardBackSvg
            side="player"
            className="w-[64px] h-[86px]"
          />
          <span
            className="mt-0.5 rounded px-1.5 py-[1px] bg-[#0B051C] border border-[#67E8F9]/55 text-[6.5px] font-black tracking-wider text-[#E0F2FE] uppercase max-w-[78px] truncate"
          >
            {role} · {card.name.split(',')[0]}
          </span>
        </div>
      ) : (
        <div
          className="relative w-[64px] h-[86px] rounded-[8px] flex flex-col items-center justify-center p-1 text-center"
          style={{
            background: highlighted
              ? meta.glowBg
              : 'linear-gradient(165deg, rgba(16, 18, 50, 0.84) 0%, rgba(7, 9, 24, 0.94) 100%)',
            border: highlighted ? `1.5px solid ${meta.textColor}` : `1.5px solid ${meta.border}`,
            boxShadow: 'inset 0 5px 12px rgba(2, 1, 8, 0.9)',
          }}
        >
          <Icon className="w-5 h-5 mb-1 opacity-90" />
          <span
            className="text-[7px] font-black tracking-wider uppercase leading-tight"
            style={{ color: meta.textColor }}
          >
            {meta.title}
          </span>
          <span className="mt-0.5 text-[6px] font-bold text-white/60 uppercase">
            {highlighted ? 'TAP PLACE' : meta.hint}
          </span>
        </div>
      )}
    </button>
  );
};

const OpponentRoleSocket: React.FC<{
  role: RoleSlot;
  phase: ColiseumDuelState['phase'];
  revealedCard?: ArenaCard;
}> = ({ role, phase, revealedCard }) => {
  const meta = ROLE_META[role];
  const isFaceUp = (phase === 'REVEAL' || phase === 'CLASH_RESOLVE') && revealedCard;

  return (
    <div
      data-testid={`opp-slot-${role}`}
      className="relative flex flex-col items-center"
    >
      {isFaceUp ? (
        <div className="flex flex-col items-center animate-slot-reveal">
          <RpgCard
            name={revealedCard.name}
            rarity={revealedCard.rarity}
            atk={revealedCard.atk}
            def={revealedCard.def}
            hp={revealedCard.currentHp}
            maxHp={revealedCard.maxHp}
            special={revealedCard.special}
            size="slot"
            drained={revealedCard.defeated}
          />
          <span
            className="mt-0.5 rounded px-1 py-[1px] bg-[#160718] border border-white/15 text-[6.5px] font-black tracking-wider uppercase"
            style={{ color: revealedCard.defeated ? '#EF4444' : meta.textColor }}
          >
            {revealedCard.defeated ? `${role} KO` : `${role} · ${revealedCard.currentHp}HP`}
          </span>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <ArenaHiddenCardBackSvg
            side="opponent"
            className="w-[64px] h-[86px]"
          />
          <span
            className="mt-0.5 rounded px-1.5 py-[1px] bg-[#160718] border border-[#F59E0B]/40 text-[6.5px] font-black tracking-wider uppercase"
            style={{ color: meta.textColor }}
          >
            {role}
          </span>
        </div>
      )}
    </div>
  );
};

const TimerRingBadge: React.FC<{
  secondsLeft: number;
  maxSeconds: number;
  active: boolean;
  tone: 'amber' | 'cyan';
  children: React.ReactNode;
}> = ({ secondsLeft, maxSeconds, active, tone, children }) => {
  const pct = active ? Math.max(0, Math.min(1, secondsLeft / maxSeconds)) : 0;
  const rightDeg = pct > 0.5 ? (pct - 0.5) * 360 : 0;
  const leftDeg = pct >= 0.5 ? 180 : pct * 360;
  const ringColor = secondsLeft <= 8 ? '#EF4444' : tone === 'amber' ? '#F59E0B' : '#06B6D4';

  return (
    <div className="relative w-9 h-9 flex items-center justify-center shrink-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full border border-white/15"
      />
      {active && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: 'inset(0 0 0 50%)' }}
          >
            <div
              className="w-full h-full transition-transform duration-500 linear"
              style={{ transform: `rotate(${rightDeg}deg)` }}
            >
              <div
                className="w-1/2 h-full rounded-l-full border-2 border-r-0"
                style={{ borderColor: ringColor }}
              />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: 'inset(0 50% 0 0)' }}
          >
            <div
              className="w-full h-full transition-transform duration-500 linear"
              style={{ transform: `rotate(${leftDeg}deg)` }}
            >
              <div
                className="ml-[50%] w-1/2 h-full rounded-r-full border-2 border-l-0"
                style={{ borderColor: ringColor }}
              />
            </div>
          </div>
        </>
      )}
      {children}
    </div>
  );
};

export const ArenaColiseum: React.FC<ArenaColiseumProps> = ({
  player,
  setPlayer,
  fromScenario = false,
  onClose,
  onNotice,
}) => {
  const shadowMonarchLevel = getPlayerSkillMonarchLevel(player);
  const [duel, setDuel] = useState<ColiseumDuelState>(() =>
    createInitialColiseumState(player.selectedStance, player.deck, {
      shadowMonarchLevel,
    }),
  );
  const [secondsLeft, setSecondsLeft] = useState<number>(TURN_TIMER_SECONDS);
  const outcomeAppliedRef = useRef(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  useEffect(() => {
    if (duel.phase !== 'PLANNING') return;
    setSecondsLeft(TURN_TIMER_SECONDS);

    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setDuel((cur) =>
            cur.phase === 'PLANNING'
              ? endPlanningPhase(cur, { allowAutoFill: true })
              : cur,
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [duel.phase, duel.turn]);

  useEffect(() => {
    if (duel.phase !== 'REVEAL') return;
    const t = window.setTimeout(() => {
      setDuel((cur) => resolveFormationClash(cur));
    }, REVEAL_DURATION_MS);
    return () => window.clearTimeout(t);
  }, [duel.phase]);

  useEffect(() => {
    if (duel.phase !== 'CLASH_RESOLVE') return;
    const t = window.setTimeout(() => {
      setDuel((cur) => advanceAfterClash(cur, { shadowMonarchLevel }));
    }, CLASH_DURATION_MS);
    return () => window.clearTimeout(t);
  }, [duel.phase, shadowMonarchLevel]);

  useEffect(() => {
    if (duel.phase !== 'DUEL_END' || outcomeAppliedRef.current) return;
    outcomeAppliedRef.current = true;
    const won = duel.winner === 'PLAYER';
    setPlayer((prev) =>
      applyColiseumOutcome(prev, {
        won,
        coresDelta: duel.coresReward,
        xpDelta: duel.xpReward,
        fromScenario,
      }),
    );
  }, [duel.phase, duel.winner, duel.coresReward, duel.xpReward, fromScenario, setPlayer]);

  useEffect(() => {
    if (duel.phase !== 'ARISE_SHATTER') return;
    const t = window.setTimeout(() => {
      setDuel((cur) => completeAriseExtraction(cur));
    }, 850);
    return () => window.clearTimeout(t);
  }, [duel.phase]);

  const handleCardTap = (cardId: string) => {
    if (duel.phase !== 'PLANNING') return;
    const assignedSlot = isCardAssignedToSlot(duel.playerSlots, cardId);
    if (assignedSlot) {
      setDuel((cur) => unassignRoleSlot(cur, assignedSlot));
      return;
    }
    setDuel((cur) => ({
      ...cur,
      selectedHandCardId: cur.selectedHandCardId === cardId ? null : cardId,
    }));
  };

  const handleSocketTap = (role: RoleSlot) => {
    if (duel.phase !== 'PLANNING') return;
    const existing = duel.playerSlots[role];
    const selectedId = duel.selectedHandCardId;

    // Tap assigned slot with nothing newly selected -> return card to hand
    if (existing && (!selectedId || existing.id === selectedId)) {
      setDuel((cur) => unassignRoleSlot(cur, role));
      return;
    }

    if (selectedId) {
      const selectedCard = duel.playerHand.find((c) => c.id === selectedId);
      if (selectedCard && doesCardMatchRole(selectedCard, role)) {
        setDuel((cur) => assignCardToRole(cur, selectedId, role));
        return;
      }
    }

    // Auto-select first matching unassigned card for that role socket
    const unassigned = duel.playerHand.filter(
      (c) => isCardAssignedToSlot(duel.playerSlots, c.id) === null,
    );
    const matching =
      unassigned.find((c) => doesCardMatchRole(c, role)) ??
      (selectedId ? duel.playerHand.find((c) => c.id === selectedId) : undefined) ??
      unassigned[0];
    if (matching) {
      setDuel((cur) => assignCardToRole(cur, matching.id, role));
    }
  };

  const handleEndPhase = () => {
    if (!canEndPhase(duel)) return;
    setDuel((cur) => endPlanningPhase(cur));
  };

  const handleRestart = () => {
    outcomeAppliedRef.current = false;
    setDuel(
      createInitialColiseumState(player.selectedStance, player.deck, {
        shadowMonarchLevel,
      }),
    );
  };

  const escalationActive = duel.turn >= 3;
  const playerAwakened = duel.playerHp <= 3;
  const opponentAwakened = duel.opponentHp <= 3;
  const isPlanning = duel.phase === 'PLANNING';
  const isRevealing = duel.phase === 'REVEAL';
  const isResolving = duel.phase === 'CLASH_RESOLVE';
  const readyToEndPhase = canEndPhase(duel);
  const assignedCount = ROLE_SLOTS.filter((r) => duel.playerSlots[r] !== null).length;

  const selectedHandCard = duel.selectedHandCardId
    ? duel.playerHand.find((c) => c.id === duel.selectedHandCardId) ?? null
    : null;

  const oppHit = isResolving && (duel.lastClash?.totalCoreDamageToOpponent ?? 0) > 0;
  const playerHit = isResolving && (duel.lastClash?.totalCoreDamageToPlayer ?? 0) > 0;

  const resolvedPlayerForm = isRevealing
    ? duel.pendingPlayerFormation
    : isResolving
      ? duel.lastClash?.playerFormation ?? null
      : null;

  const resolvedOppForm = isRevealing
    ? duel.pendingOpponentFormation
    : isResolving
      ? duel.lastClash?.opponentFormation ?? null
      : null;

  const bestCard = duel.bestMatchCard ?? duel.playerHand[0];
  const isVictory = duel.winner === 'PLAYER';
  const victoryPoints = isVictory ? `+${duel.coresReward}` : `+${duel.xpReward}`;
  const summaryCards =
    duel.lostCards.length > 0 ? duel.lostCards : duel.playedCards.slice(0, 3);

  return (
    <div
      role="region"
      aria-label="Astral Coliseum Arena"
      data-testid="arena-screen"
      className="rpg-contain absolute inset-0 bottom-[58px] z-40 flex flex-col overflow-hidden bg-[#090616] animate-window-enter"
    >
      {/* ZONE 1: OPPONENT HUD (~8-9%) */}
      <header className="shrink-0 h-[52px] px-3 bg-gradient-to-b from-[#211026] to-[#120918] flex items-center justify-between gap-2 border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <TimerRingBadge
            secondsLeft={secondsLeft}
            maxSeconds={TURN_TIMER_SECONDS}
            active={isPlanning}
            tone="amber"
          >
            <VexBossCrestSvg className="relative z-10 w-7 h-7" />
          </TimerRingBadge>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-xs font-black text-[#FEF3C7]">@Vex</span>
              <span className="text-[9px] font-black text-[#F59E0B]">B-RANK</span>
            </div>
            <p className="text-[8px] font-bold text-[#FDBA74] uppercase tracking-wider whitespace-nowrap">
              {isPlanning
                ? 'HIDDEN FORMATION · 40S'
                : isRevealing
                  ? 'REVEALING CARDS...'
                  : 'CLASHING 3 ROLES'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <HpArcGauge
            hp={duel.opponentHp}
            maxHp={duel.opponentMaxHp}
            side="opponent"
            shield={duel.opponentShield}
            awakened={opponentAwakened}
            hitFlash={oppHit}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Exit arena"
            className="w-7 h-7 flex items-center justify-center text-[#CBD5E1] hover:text-[#F8FAFC] active:scale-95 cursor-pointer"
          >
            <CloseRuneIcon className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* ZONES 2, 3, 4: PLAYMAT WITH OPPONENT TRIANGLE, CLASH SEAM, PLAYER TRIANGLE */}
      <div className="relative flex-1 min-h-0 w-full overflow-hidden">
        <ArenaBoard25D
          turn={duel.turn}
          maxTurns={duel.maxTurns}
          combatTicker={duel.combatLog[0] ?? ''}
          escalationActive={escalationActive}
          playerAwakened={playerAwakened}
          opponentAwakened={opponentAwakened}
          shattering={duel.phase === 'ARISE_SHATTER'}
          revealing={isRevealing}
          resolving={isResolving}
        >
          {/* ZONE 2: OPPONENT FORMATION TRIANGLE (Back-Center MAGE behind Front WARRIOR & SENTINEL) */}
          <div className="relative w-full flex flex-col items-center justify-center pt-0.5">
            <div className="relative z-10 -mb-3">
              <OpponentRoleSocket
                role="MAGE"
                phase={duel.phase}
                revealedCard={resolvedOppForm?.MAGE}
              />
            </div>
            <div className="w-full max-w-[310px] flex items-center justify-between px-3">
              <OpponentRoleSocket
                role="WARRIOR"
                phase={duel.phase}
                revealedCard={resolvedOppForm?.WARRIOR}
              />
              <OpponentRoleSocket
                role="SENTINEL"
                phase={duel.phase}
                revealedCard={resolvedOppForm?.SENTINEL}
              />
            </div>
          </div>

          {/* ZONE 3: CENTER CLASH SEAM (Raised Gold/Violet Medallion + Role ATK vs DEF Readout) */}
          <div className="relative z-20 h-[34px] w-full flex items-center justify-center">
            {isResolving && duel.lastClash ? (
              <div className="rounded-full px-3 py-0.5 bg-[#120829] border border-[#FDE68A]/75 flex items-center gap-2">
                <span className="text-[10px] font-black text-[#FCA5A5] tabular-nums">
                  ATK {duel.lastClash.roles.WARRIOR.playerPower}
                </span>
                <span className="rpg-engraved-title text-[10.5px] font-black text-[#FDE68A]">
                  VS
                </span>
                <span className="text-[10px] font-black text-[#93C5FD] tabular-nums">
                  DEF {duel.lastClash.roles.SENTINEL.opponentPower}
                </span>
                <span className="h-2.5 w-px bg-white/25" aria-hidden="true" />
                <span
                  className={`text-[8.5px] font-black uppercase ${
                    duel.lastClash.clashWinner === 'PLAYER'
                      ? 'text-[#34D399]'
                      : duel.lastClash.clashWinner === 'OPPONENT'
                        ? 'text-[#EF4444]'
                        : 'text-[#FDE68A]'
                  }`}
                >
                  {duel.lastClash.clashWinner === 'PLAYER'
                    ? 'WIN'
                    : duel.lastClash.clashWinner === 'OPPONENT'
                      ? 'LOSS'
                      : 'DRAW'}
                </span>
              </div>
            ) : isRevealing ? (
              <div className="rounded-full px-3.5 py-0.5 bg-[#2A0E4D] border border-[#FDE68A] text-[9.5px] font-black tracking-[0.16em] text-[#FEF3C7] uppercase">
                REVEALING FORMATIONS...
              </div>
            ) : (
              <div className="relative flex items-center justify-center">
                {/* Raised Gold/Violet Clash Medallion */}
                <svg viewBox="0 0 216 32" fill="none" className="w-[216px] h-[32px]" aria-hidden="true">
                  <polygon points="16,3 200,3 213,16 200,29 16,29 3,16" fill="#070312" />
                  <polygon points="15,2 199,2 212,15 199,28 15,28 2,15" fill="#180A36" stroke="#F59E0B" strokeWidth="1.4" />
                  <polygon points="108,2 119,15 108,28 97,15" fill="#5B21B6" stroke="#FEF3C7" strokeWidth="1.3" />
                  <circle cx="108" cy="15" r="2.2" fill="#FFFFFF" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-between px-6">
                  <span className="text-[7.5px] font-black tracking-[0.12em] text-[#FDE68A] uppercase">
                    FORMATION
                  </span>
                  <span className="text-[7.5px] font-extrabold text-[#E0F2FE] tabular-nums">
                    {assignedCount}/3 ARMED
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* ZONE 4: PLAYER MIRROR TRIANGLE (Front WARRIOR + SENTINEL, Back-Center MAGE) */}
          <div className="relative w-full flex flex-col items-center justify-center pb-0.5">
            <div className="w-full max-w-[310px] flex items-center justify-between px-3">
              <PlayerRoleSocket
                role="WARRIOR"
                card={duel.playerSlots.WARRIOR}
                phase={duel.phase}
                highlighted={
                  isPlanning &&
                  selectedHandCard !== null &&
                  doesCardMatchRole(selectedHandCard, 'WARRIOR')
                }
                resolvedCard={resolvedPlayerForm?.WARRIOR}
                onTap={() => handleSocketTap('WARRIOR')}
              />
              <PlayerRoleSocket
                role="SENTINEL"
                card={duel.playerSlots.SENTINEL}
                phase={duel.phase}
                highlighted={
                  isPlanning &&
                  selectedHandCard !== null &&
                  doesCardMatchRole(selectedHandCard, 'SENTINEL')
                }
                resolvedCard={resolvedPlayerForm?.SENTINEL}
                onTap={() => handleSocketTap('SENTINEL')}
              />
            </div>
            <div className="relative z-10 -mt-3">
              <PlayerRoleSocket
                role="MAGE"
                card={duel.playerSlots.MAGE}
                phase={duel.phase}
                highlighted={
                  isPlanning &&
                  selectedHandCard !== null &&
                  doesCardMatchRole(selectedHandCard, 'MAGE')
                }
                resolvedCard={resolvedPlayerForm?.MAGE}
                onTap={() => handleSocketTap('MAGE')}
              />
            </div>
          </div>

          {isResolving && duel.lastClash && (
            <RoleClashFxOverlay clash={duel.lastClash} />
          )}
        </ArenaBoard25D>
      </div>

      {/* ZONE 5: PLAYER HUD + END PHASE SCULPTED BUTTON (~10%) */}
      <div className="shrink-0 px-3 py-1.5 bg-gradient-to-b from-[#0E0B26] to-[#080515] flex items-center justify-between gap-2 border-t border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <TimerRingBadge
            secondsLeft={secondsLeft}
            maxSeconds={TURN_TIMER_SECONDS}
            active={isPlanning}
            tone="cyan"
          >
            <RankCrestShield rank={player.rank} className="relative z-10 w-5.5 h-6.5" />
          </TimerRingBadge>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-black text-[#F8FAFC] truncate">
                {player.username}
              </span>
              <span
                aria-label={`Turn timer ${secondsLeft} seconds`}
                className={`text-[9.5px] font-black tabular-nums ${
                  !isPlanning
                    ? 'text-[#FDE68A]'
                    : secondsLeft <= 8
                      ? 'text-[#EF4444]'
                      : 'text-[#67E8F9]'
                }`}
              >
                {isPlanning ? `${secondsLeft}s` : 'LOCKED'}
              </span>
            </div>
            <HpArcGauge
              hp={duel.playerHp}
              maxHp={duel.playerMaxHp}
              side="player"
              shield={duel.playerShield}
              awakened={playerAwakened}
              hitFlash={playerHit}
            />
          </div>
        </div>

        <button
          type="button"
          data-testid="end-phase-btn"
          disabled={!readyToEndPhase}
          onClick={handleEndPhase}
          className={`shrink-0 h-10 px-3.5 rounded-xl font-black text-[10.5px] tracking-[0.12em] uppercase transition-transform active:scale-95 border ${
            readyToEndPhase
              ? 'cursor-pointer bg-gradient-to-b from-[#F59E0B] via-[#D97706] to-[#92400E] border-t-[#FEF3C7] border-l-[#FDE68A] border-r-[#92400E] border-b-[#451A03] text-[#1A0D02]'
              : 'cursor-not-allowed bg-[#16102E] border-white/15 text-[#94A3B8] opacity-65'
          }`}
          style={{
            boxShadow: readyToEndPhase ? '0 3px 0 #451A03' : undefined,
          }}
        >
          {isPlanning
            ? readyToEndPhase
              ? 'END PHASE'
              : `END PHASE ${assignedCount}/3`
            : 'LOCKED'}
        </button>
      </div>

      {/* ZONE 6: 6-CARD FANNED HAND (~18%) */}
      <div
        aria-label="Player card hand"
        data-testid="player-hand"
        className="shrink-0 w-full pt-2.5 pb-1.5 px-2 bg-[#070413] flex items-end justify-center overflow-visible border-t border-white/5"
      >
        <div className="flex items-end justify-center">
          {duel.playerHand.slice(0, 6).map((card, idx, arr) => {
            const assignedRole = isCardAssignedToSlot(duel.playerSlots, card.id);
            const isSelected = isPlanning && duel.selectedHandCardId === card.id && !assignedRole;
            const center = (arr.length - 1) / 2;
            const delta = idx - center;
            const rotDeg = isSelected ? 0 : Math.round(delta * 2.5);
            const dropPx = isSelected ? 0 : Math.round(Math.abs(delta) * 2.2);
            const nativeRole = getNativeRoleSlot(card);

            return (
              <button
                key={card.id}
                type="button"
                data-testid={`hand-card-${idx}`}
                disabled={!isPlanning}
                aria-label={`${card.name} ${nativeRole} ATK ${card.atk} DEF ${card.def} HP ${card.currentHp}`}
                aria-pressed={isSelected}
                onClick={() => handleCardTap(card.id)}
                className={`relative -ml-[13px] first:ml-0 cursor-pointer text-left transition-transform duration-150 ${
                  isSelected ? 'z-30' : ''
                } ${assignedRole ? 'opacity-45 translate-y-[8px]' : ''}`}
                style={{
                  zIndex: isSelected ? 35 : 10 + idx,
                  transform: assignedRole
                    ? 'translateY(8px) scale(0.92)'
                    : isSelected
                      ? undefined
                      : `rotate(${rotDeg}deg) translateY(${dropPx}px)`,
                }}
              >
                <RpgCard
                  name={card.name}
                  rarity={card.rarity}
                  atk={card.atk}
                  def={card.def}
                  hp={card.currentHp}
                  maxHp={card.maxHp}
                  special={card.special}
                  penaltyTag={card.penaltyTag}
                  foil={player.equippedFoil}
                  size="hand6"
                  selected={isSelected}
                />
                {assignedRole && (
                  <span className="pointer-events-none absolute inset-x-1 top-1/2 -translate-y-1/2 z-30 rounded bg-[#070312]/95 border border-[#67E8F9]/80 py-[2px] text-center text-[6px] font-black tracking-wider text-[#67E8F9] uppercase">
                    {assignedRole}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* VICTORY / DEFEAT FULL-BLEED TAKEOVER */}
      {duel.phase === 'DUEL_END' && (
        <div
          data-testid="victory-screen"
          className="absolute inset-0 z-50 flex flex-col justify-between px-4 pt-3 pb-3 overflow-hidden animate-window-enter"
          style={{
            background: isVictory
              ? 'radial-gradient(circle at 50% 88%, #E11D48 0%, rgba(225,29,72,0.45) 36%, transparent 64%), radial-gradient(circle at 50% 24%, #9D1FA8 0%, #5B1385 45%, #2B0747 100%)'
              : 'radial-gradient(circle at 50% 85%, #991B1B 0%, rgba(153,27,27,0.4) 40%, transparent 70%), radial-gradient(circle at 50% 22%, #4C1D95 0%, #1F0B3B 50%, #0D041C 100%)',
          }}
        >
          <div className="relative z-10 flex items-center justify-between">
            <div className="w-8" />
            <div className="rpg-liquid-glass inline-flex items-center gap-2 rounded-full px-3 py-1">
              <VexBossCrestSvg className="w-5 h-5" />
              <span className="text-[11px] font-bold text-white/90">vs. @Vex (B-RANK)</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Victory Screen"
              className="w-8 h-8 rounded-full bg-[#1A0833]/75 border border-white/15 flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
            >
              <CloseRuneIcon className="w-4 h-4" />
            </button>
          </div>

          <div className="relative flex flex-col items-center justify-center my-0.5">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none rpg-display-font text-[42px] font-black tracking-wide text-white/18 leading-none -mb-5"
            >
              {isVictory ? 'Victory' : 'Defeat'}
            </span>

            <div className="relative w-[240px] h-[176px] flex items-center justify-center">
              <LaurelWreathSvg className="pointer-events-none w-[236px] h-[160px]" />
              {bestCard && (
                <div className="absolute -rotate-3">
                  <RpgCard
                    name={bestCard.name}
                    rarity={bestCard.rarity}
                    atk={bestCard.atk}
                    def={bestCard.def}
                    hp={bestCard.currentHp}
                    maxHp={bestCard.maxHp}
                    special={bestCard.special}
                    penaltyTag={bestCard.penaltyTag}
                    foil={player.equippedFoil}
                    size="clash"
                  />
                </div>
              )}
            </div>
            <span className="mt-1.5 text-[10.5px] font-extrabold tracking-[0.14em] uppercase text-[#FDE68A]">
              MVP Formation Card
            </span>
          </div>

          <div className="relative z-10 flex flex-col gap-1.5">
            <div className="rpg-liquid-glass rounded-xl px-3.5 py-2 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <TrophySolidIcon className="w-5 h-5 shrink-0" />
                <span className="text-xs font-bold text-white/90">Points &amp; Rewards</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-black text-[#FDE68A] tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <CoreCoinIcon className="w-4 h-4" /> {victoryPoints}
                </span>
                <span className="text-white/40">•</span>
                <span className="text-[#67E8F9]">+{duel.xpReward} XP</span>
              </div>
            </div>

            <div className="rpg-liquid-glass rounded-xl px-3.5 py-2 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <HeartSolidIcon className="w-5 h-5 shrink-0" />
                <span className="text-xs font-bold text-white/90">Core HP Remaining</span>
              </div>
              <span className="text-xs font-black text-white tabular-nums">
                {duel.playerHp} / {duel.playerMaxHp}
              </span>
            </div>

            <div className="rpg-liquid-glass rounded-xl px-3.5 py-2 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <HammerSolidIcon className="w-5 h-5 shrink-0" />
                <span className="text-xs font-bold text-white/90">Core Damage dealt</span>
              </div>
              <span className="text-xs font-black text-[#FDBA74] tabular-nums">
                {duel.totalDamageDealt}
              </span>
            </div>

            <div className="rpg-liquid-glass rounded-xl px-3.5 py-2 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldSolidIcon className="w-5 h-5 shrink-0" />
                <span className="text-xs font-bold text-white/90">Core Damage taken</span>
              </div>
              <span className="text-xs font-black text-[#93C5FD] tabular-nums">
                {duel.totalDamageTaken}
              </span>
            </div>

            <div className="rpg-liquid-glass rounded-xl px-3.5 py-2 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <SkullSolidIcon className="w-5 h-5 shrink-0" />
                <span className="text-xs font-bold text-white/90">
                  {duel.lostCards.length > 0 ? 'Lost cards' : 'Deployed vessels'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex items-center -space-x-1">
                  {summaryCards.slice(0, 4).map((c) => (
                    <span
                      key={c.id}
                      className="w-3.5 h-5 rounded-[3px] border border-white/60 inline-block"
                      style={{
                        background:
                          c.rarity === 'SHADOW'
                            ? '#5B21B6'
                            : c.special === 'Shield'
                              ? '#1D7FE0'
                              : c.special === 'Pierce' || c.special === 'Double Attack'
                                ? '#EA580C'
                                : '#9333EA',
                      }}
                    />
                  ))}
                </div>
                <span className="text-xs font-black text-white tabular-nums">
                  {duel.lostCards.length > 0 ? duel.lostCards.length : duel.playedCards.length}
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-1.5 pt-1">
            {isVictory && (
              <button
                type="button"
                onClick={() => setDuel((cur) => triggerAriseShatter(cur))}
                className="w-full h-11 rounded-full bg-gradient-to-r from-[#5B21B6] via-[#8B5CF6] to-[#EC4899] border border-white/45 text-xs font-black tracking-[0.18em] text-white uppercase cursor-pointer active:scale-[0.98] transition-transform"
              >
                ARISE · EXTRACT SHADOW ({duel.extractionChancePct}%)
              </button>
            )}

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  onNotice(
                    isVictory
                      ? `Shared Victory vs @Vex (+${duel.coresReward} Cores)!`
                      : 'Shared Coliseum match recap!',
                  );
                }}
                className="h-10 rounded-full bg-[#1B0733]/80 border border-white/25 text-xs font-extrabold text-white cursor-pointer active:scale-[0.98]"
              >
                Share
              </button>

              {isVictory ? (
                <button
                  type="button"
                  onClick={() => {
                    onNotice(`Victory claimed! +${duel.coresReward} Cores`);
                    onClose();
                  }}
                  className="h-10 rounded-full bg-white text-[#3B0D5C] text-xs font-black cursor-pointer active:scale-[0.98]"
                >
                  Claim Victory
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRestart}
                  className="h-10 rounded-full bg-white text-[#450A0A] text-xs font-black cursor-pointer active:scale-[0.98]"
                >
                  Retry Duel
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ARISE SHATTER -> GREY DRAIN TORN-PAPER REVEAL */}
      {duel.phase === 'ARISE_SHATTER' && (
        <div className="absolute inset-0 z-50 bg-[#080414]/95 flex flex-col items-center justify-center gap-3 text-center">
          {duel.extractedShadow && (
            <TornPaperRip
              direction="left-to-right"
              tone="cream"
              roughness={72}
              durationMs={800}
              fromSlot={
                <RpgCard
                  name={duel.extractedShadow.name}
                  rarity="COMMON"
                  atk={duel.extractedShadow.atk}
                  def={duel.extractedShadow.def}
                  hp={duel.extractedShadow.hp}
                  special={duel.extractedShadow.special}
                  size="clash"
                  drained
                />
              }
              toSlot={
                <RpgCard
                  name={duel.extractedShadow.name}
                  rarity="SHADOW"
                  atk={duel.extractedShadow.atk}
                  def={duel.extractedShadow.def}
                  hp={duel.extractedShadow.hp}
                  special={duel.extractedShadow.special}
                  penaltyTag="FROZEN -20%"
                  foil={player.equippedFoil}
                  size="clash"
                />
              }
            />
          )}
          <p className="text-xs font-black tracking-[0.22em] text-[#E9D5FF] uppercase">
            Extracting Shadow Vessel...
          </p>
        </div>
      )}

      {/* ARISE EXTRACTED: JAGGED SHADOW CARD + EQUIP SHADOW */}
      {duel.phase === 'ARISE_EXTRACTED' && duel.extractedShadow && (
        <div
          className="absolute inset-0 z-50 flex flex-col items-center justify-center p-4 text-center gap-4 animate-window-enter"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(124,58,237,0.52), rgba(11,4,28,0.98) 72%)',
          }}
        >
          <span className="text-xs font-black tracking-[0.22em] text-[#C4B5FD] uppercase">
            Shadow Extracted
          </span>
          <div className="animate-arise-erupt">
            <RpgCard
              name={duel.extractedShadow.name}
              rarity="SHADOW"
              atk={duel.extractedShadow.atk}
              def={duel.extractedShadow.def}
              hp={duel.extractedShadow.hp}
              special={duel.extractedShadow.special}
              penaltyTag="FROZEN -20%"
              foil={player.equippedFoil}
              size="carousel"
            />
          </div>
          <div className="flex items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                const extracted = duel.extractedShadow!;
                setPlayer((prev) => extractAndEquipShadow(prev, extracted));
                onNotice(`Shadow Extracted & Equipped: ${extracted.name}`);
                onClose();
              }}
              className="rounded-full px-5 h-11 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] border border-white/40 text-xs font-black tracking-wider text-white uppercase cursor-pointer"
            >
              Equip Shadow
            </button>
            <button
              type="button"
              onClick={() => {
                onNotice(`Victory vs @Vex · +${duel.coresReward} Cores`);
                onClose();
              }}
              className="rounded-full px-5 h-11 bg-[#1B0733]/85 border border-white/25 text-xs font-bold text-[#CBD5E1] uppercase cursor-pointer"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
