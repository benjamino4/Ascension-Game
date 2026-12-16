import React, { useEffect, useRef, useState } from 'react';
import {
  INITIAL_PLAYER_STATE,
  getActiveDockTab,
  initTelegramMiniApp,
  type ActiveWindow,
  type PlayerState,
  type TelegramWebApp,
} from './gameState';
import {
  ArenaDuelEmblem,
  ArenaShieldSwordsIcon,
  BaseCitadelIcon,
  CoreCoinIcon,
  DeckTarotIcon,
  GearIcon,
  InsightGemIcon,
  MonolithHorizonSvg,
  ProfileMonarchMaskIcon,
  QuestsBurningScrollEmblem,
  RankCrestShield,
  ShadowDeckEmblem,
  SkillsConstellationEmblem,
  SummonPackEmblem,
  WorldAstralBackdrop,
} from './icons';
import { ActiveSystemWindowHost } from './components/SubViews';
import { BlackHoleHero } from './components/BlackHoleHero';

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebApp;
    };
  }
}

export default function App() {
  const [player, setPlayer] = useState<PlayerState>(INITIAL_PLAYER_STATE);
  const [activeWindow, setActiveWindow] = useState<ActiveWindow>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const tgName = initTelegramMiniApp(window.Telegram?.WebApp);
    if (tgName) setPlayer((prev) => ({ ...prev, username: tgName }));

    const preventTouchMove = (e: TouchEvent) => {
      if (!(e.target as HTMLElement | null)?.closest('[data-scrollable="true"]')) {
        e.preventDefault();
      }
    };
    document.body.addEventListener('touchmove', preventTouchMove, { passive: false });
    return () => {
      document.body.removeEventListener('touchmove', preventTouchMove);
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const flashNotice = (msg: string) => {
    setStatusNotice(msg);
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setStatusNotice((cur) => (cur === msg ? null : cur));
      noticeTimerRef.current = null;
    }, 2400);
  };

  const xpRatio = Math.max(0.04, Math.min(1, player.xp / player.xpMax));
  const activeDock = getActiveDockTab(activeWindow);
  const isWindowOpen = activeWindow !== null;

  return (
    <div
      className="fixed inset-0 h-[100dvh] w-screen flex flex-col overflow-hidden bg-[#080516] text-[#F8FAFC]"
      data-testid="locked-shell"
    >
      <div
        className="w-full max-w-[430px] h-full mx-auto flex flex-col overflow-hidden relative md:border-x md:border-violet-500/20"
        style={{
          background:
            'radial-gradient(ellipse 80% 45% at 50% 40%, rgba(124, 58, 237, 0.24), transparent 72%), radial-gradient(ellipse 68% 36% at 55% 36%, rgba(234, 88, 12, 0.14), transparent 68%), #080516',
        }}
      >
        {/* BASE SCREEN: completely unmounted while any floating SystemWindow is active */}
        {!isWindowOpen ? (
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden relative">
            {/* Static Astral Backdrop */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
              <div className="absolute inset-0 flex items-center justify-center opacity-42">
                <WorldAstralBackdrop className="w-[420px] h-[420px]" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 flex justify-center opacity-72">
                <MonolithHorizonSvg className="w-full max-w-[430px] h-52" />
              </div>
            </div>

            {/* 1) TOP STATUS RIBBON */}
            <header className="rpg-contain shrink-0 px-3.5 pt-2.5 pb-1 flex flex-col gap-1.5 z-10">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActiveWindow({ type: 'status' })}
                  aria-label="Open Status Window"
                  className="flex items-center gap-2 min-w-0 text-left cursor-pointer group"
                >
                  <RankCrestShield rank={player.rank} className="w-11 h-12 -ml-0.5 shrink-0" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[14px] font-black tracking-tight text-[#F8FAFC] truncate">
                        {player.username}
                      </span>
                      <span className="text-[10.5px] font-extrabold text-[#67E8F9] tabular-nums shrink-0">
                        • Lv.{player.level}
                      </span>
                    </div>
                    <p className="text-[10px] font-bold tracking-[0.06em] text-[#CBD5E1]/85">
                      {player.rank}-Rank Mortal
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-2 shrink-0">
                  {/* Minted Core Coin + 3 Faceted Insight Diamond Gems in Sharp Brackets */}
                  <div className="rpg-reliquary-chamfer-sm rpg-reliquary-tablet px-2.5 py-1 flex items-center gap-2.5">
                    <div className="flex items-center gap-1.5">
                      <CoreCoinIcon className="w-[19px] h-[19px] shrink-0" />
                      <span className="text-xs font-black text-[#F8FAFC] tabular-nums">
                        {player.cores}
                      </span>
                    </div>

                    <div
                      className="flex items-center gap-0.5 pl-1.5 border-l border-[#A78BFA]/35"
                      aria-label={`Insight ${player.insight} of ${player.maxInsight}`}
                    >
                      <span aria-hidden="true" className="text-[10px] font-black text-[#67E8F9]/60 leading-none">
                        [
                      </span>
                      {Array.from({ length: player.maxInsight }, (_, idx) => (
                        <InsightGemIcon
                          key={idx}
                          filled={idx < player.insight}
                          className="w-3.5 h-3.5"
                        />
                      ))}
                      <span aria-hidden="true" className="text-[10px] font-black text-[#67E8F9]/60 leading-none">
                        ]
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveWindow({ type: 'settings' })}
                    aria-label="Settings"
                    className="w-8 h-8 -mr-1 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
                  >
                    <GearIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Forged XP Conduit Bar */}
              <div
                className="flex items-center gap-2"
                aria-label={`Experience ${player.xp} of ${player.xpMax}`}
              >
                <span className="text-[9.5px] font-black tracking-widest text-[#C4B5FD] shrink-0">
                  XP
                </span>
                <div className="flex-1 h-2 rounded-full bg-[#09061A] overflow-hidden border border-[#8B5CF6]/40 p-[1px]">
                  <div
                    className="rpg-bar-fill h-full w-full rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#06B6D4]"
                    style={{ transform: `scaleX(${xpRatio})` }}
                  />
                </div>
                <span className="text-[9.5px] font-extrabold text-[#CBD5E1] tabular-nums shrink-0">
                  {player.xp}/{player.xpMax}
                </span>
              </div>
            </header>

            {/* 2) CENTER BLACK HOLE VORTEX + BOTTOM TACTICAL DOCK */}
            <main className="flex-1 min-h-0 overflow-hidden px-3.5 pb-1.5 flex flex-col justify-between z-10">
              <BlackHoleHero
                player={player}
                onEnterScenario={() => setActiveWindow({ type: 'scenario' })}
              />

              {/* 3) BOTTOM TACTICAL DOCK */}
              <section aria-label="Tactical Actions" className="rpg-contain shrink-0 flex flex-col gap-2 pt-1">
                <button
                  type="button"
                  aria-label={`ARENA DUEL STREAK x${player.streak} ENGAGE`}
                  onClick={() => setActiveWindow({ type: 'arena' })}
                  className="rpg-blade-plate relative h-[46px] px-4 flex items-center justify-between border-t border-[#E0F2FE]/45 border-b border-[#991B1B]/80 active:scale-[0.98] transition-transform cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <ArenaDuelEmblem className="w-7 h-7 shrink-0" />
                    <span className="rpg-engraved-title text-[13.5px] font-black tracking-[0.14em] text-[#F8FAFC] uppercase">
                      ARENA DUEL
                    </span>
                    <span className="text-[10.5px] font-black text-[#F59E0B] tracking-wide">
                      STREAK x{player.streak}
                    </span>
                  </div>
                  <span className="rpg-reliquary-chamfer-sm text-[10px] font-black tracking-widest text-[#FCA5A5] bg-[#EF4444]/25 border border-[#EF4444]/70 px-2.5 py-0.5">
                    ENGAGE
                  </span>
                </button>

                {/* 4 Sculpted Chamfered Orbs (DECK, PACKS, SKILLS, QUESTS) */}
                <div className="grid grid-cols-4 gap-2 px-1">
                  {(
                    [
                      {
                        aria: 'SHADOW DECK',
                        label: 'DECK',
                        win: { type: 'deck' } as ActiveWindow,
                        accent: '#A78BFA',
                        bounce: '#6D28D9',
                        bg: 'radial-gradient(circle at 38% 30%, rgba(139,92,246,0.34), #09051A 78%)',
                        Icon: ShadowDeckEmblem,
                      },
                      {
                        aria: 'SUMMON PACKS',
                        label: 'PACKS',
                        win: { type: 'packs' } as ActiveWindow,
                        accent: '#FDE68A',
                        bounce: '#92400E',
                        bg: 'radial-gradient(circle at 38% 30%, rgba(245,158,11,0.28), #09051A 78%)',
                        Icon: SummonPackEmblem,
                      },
                      {
                        aria: 'SKILLS',
                        label: 'SKILLS',
                        win: { type: 'skills' } as ActiveWindow,
                        accent: '#C4B5FD',
                        bounce: '#5B21B6',
                        bg: 'radial-gradient(circle at 38% 30%, rgba(167,139,250,0.28), #09051A 78%)',
                        Icon: SkillsConstellationEmblem,
                      },
                      {
                        aria: 'QUESTS',
                        label: 'QUESTS',
                        win: { type: 'quests' } as ActiveWindow,
                        accent: '#67E8F9',
                        bounce: '#7C3AED',
                        bg: 'radial-gradient(circle at 38% 30%, rgba(6,182,212,0.28), #09051A 78%)',
                        Icon: QuestsBurningScrollEmblem,
                      },
                    ] as const
                  ).map(({ aria, label, win, accent, bounce, bg, Icon }) => (
                    <button
                      key={label}
                      type="button"
                      aria-label={aria}
                      onClick={() => setActiveWindow(win)}
                      className="flex flex-col items-center gap-1 group cursor-pointer active:scale-95 transition-transform"
                    >
                      <span className="relative w-[52px] h-[52px] flex items-center justify-center">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 translate-x-[2px] translate-y-[2.5px] bg-[#020107]/95 rpg-orb-chamfer"
                        />
                        <span
                          className="rpg-orb-chamfer relative w-full h-full flex items-center justify-center"
                          style={{
                            background: bg,
                            borderTop: '1px solid rgba(224, 242, 254, 0.58)',
                            borderLeft: `1px solid ${accent}`,
                            borderRight: `1px solid ${bounce}`,
                            borderBottom: '1.5px solid #020206',
                          }}
                        >
                          <svg
                            viewBox="0 0 52 52"
                            fill="none"
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 w-full h-full"
                          >
                            <polygon
                              points="10,1 42,1 51,10 51,42 42,51 10,51 1,42 1,10"
                              stroke={accent}
                              strokeOpacity="0.48"
                              strokeWidth="0.9"
                            />
                          </svg>
                          <Icon className="relative z-10 w-7 h-7" />
                        </span>
                      </span>
                      <span className="text-[9.5px] font-black tracking-[0.14em] text-[#CBD5E1] group-hover:text-[#F8FAFC] uppercase leading-none">
                        {label}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            </main>
          </div>
        ) : (
          <div className="flex-1 min-h-0 relative" aria-hidden="true" />
        )}

        {/* Visual Confirmation Notice */}
        {statusNotice && (
          <div
            className={`pointer-events-none absolute left-4 right-4 z-50 flex justify-center ${
              activeWindow?.type === 'deck'
                ? 'top-[62px]'
                : isWindowOpen
                  ? 'top-[16px]'
                  : 'bottom-[68px]'
            }`}
          >
            <div className="rounded-xl rpg-obsidian-frame px-3.5 py-1.5 border-[#06B6D4]/85 text-[11.5px] font-extrabold text-[#67E8F9] animate-window-enter">
              {statusNotice}
            </div>
          </div>
        )}

        {/* FLOATING SYSTEM WINDOW / SCREEN HOST */}
        {activeWindow && (
          <ActiveSystemWindowHost
            activeWindow={activeWindow}
            player={player}
            setPlayer={setPlayer}
            onOpenWindow={setActiveWindow}
            onClose={() => setActiveWindow(null)}
            onNotice={flashNotice}
          />
        )}

        {/* 4) BOTTOM RUNIC NAV DOCK */}
        <nav
          aria-label="Main navigation"
          className="rpg-contain h-[58px] shrink-0 bg-gradient-to-b from-[#191234] via-[#0E0922] to-[#080516] border-t border-[#8B5CF6]/45 grid grid-cols-4 items-center px-2 z-45"
        >
          {(
            [
              { id: 'base', label: 'Base', Icon: BaseCitadelIcon, win: null },
              { id: 'arena', label: 'Arena', Icon: ArenaShieldSwordsIcon, win: { type: 'arena' } as ActiveWindow },
              { id: 'deck', label: 'Deck', Icon: DeckTarotIcon, win: { type: 'deck' } as ActiveWindow },
              { id: 'profile', label: 'Profile', Icon: ProfileMonarchMaskIcon, win: { type: 'status' } as ActiveWindow },
            ] as const
          ).map(({ id, label, Icon, win }) => {
            const active = activeDock === id;
            return (
              <button
                key={id}
                type="button"
                aria-label={label}
                aria-current={active ? 'page' : undefined}
                onClick={() => setActiveWindow(win)}
                className={`relative h-12 flex items-center justify-center cursor-pointer ${
                  active ? 'text-[#E9D5FF]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="rpg-reliquary-chamfer-sm absolute -top-1.5 w-16 h-2.5 bg-[#120A2A] border-t border-[#67E8F9] border-b border-[#8B5CF6]/85 flex items-center justify-center"
                  >
                    <span className="w-6 h-[2px] rounded-full bg-gradient-to-r from-[#06B6D4] via-[#FFFFFF] to-[#8B5CF6]" />
                  </span>
                )}
                <Icon className={`relative z-10 ${active ? 'w-7 h-7' : 'w-6 h-6'}`} />
              </button>
            );
          })}
        </nav>
      </div>

      {/* Global vignette + top-left key light shaft + bottom-right bounce */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-50 pointer-events-none"
        style={{
          backgroundImage: [
            'radial-gradient(circle at 50% 46%, transparent 54%, rgba(3, 2, 10, 0.68) 100%)',
            'linear-gradient(135deg, rgba(165, 243, 252, 0.08) 0%, rgba(165, 243, 252, 0.02) 28%, transparent 56%)',
            'radial-gradient(ellipse 65% 50% at 92% 90%, rgba(139, 92, 246, 0.09), rgba(220, 38, 38, 0.05) 45%, transparent 72%)',
          ].join(', '),
        }}
      />
    </div>
  );
}
