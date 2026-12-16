export type NavTab = 'base' | 'arena' | 'deck' | 'profile';
export type WindowTheme = 'system' | 'scenario' | 'ascended' | 'danger';
export type ArenaStance = 'Aggressive' | 'Defensive' | 'Balanced';
export type CardRarity = 'COMMON' | 'RARE' | 'MYTHIC' | 'EPIC' | 'LEGENDARY' | 'SHADOW';
export type CardRole = 'STRIKE' | 'GUARD' | 'CHANNEL';
export type CardSpecial =
  | 'Heal'
  | 'Shield'
  | 'Double Attack'
  | 'Steal'
  | 'Pierce'
  | 'Drain';
export type CardFoilId = 'none' | 'foil' | 'etched' | 'galaxy' | 'oil-slick';

export const MAX_DECK_SLOTS = 5;

export interface CardFoilOption {
  id: CardFoilId;
  label: string;
  cost: number;
  premium: boolean;
}

export const CARD_FOIL_CATALOG: CardFoilOption[] = [
  { id: 'none', label: 'Standard Glare', cost: 0, premium: false },
  { id: 'foil', label: 'Prism Foil', cost: 60, premium: true },
  { id: 'etched', label: 'Etched Crystal', cost: 90, premium: true },
  { id: 'galaxy', label: 'Galaxy Holo', cost: 120, premium: true },
  { id: 'oil-slick', label: 'Oil-Slick Foil', cost: 150, premium: true },
];

export type ActiveWindow =
  | null
  | { type: 'scenario' }
  | { type: 'arena'; fromScenario?: boolean }
  | { type: 'coliseum'; fromScenario?: boolean }
  | { type: 'deck' }
  | { type: 'status' }
  | { type: 'packs' }
  | { type: 'skills' }
  | { type: 'quests' }
  | { type: 'alert' }
  | { type: 'settings' };

export interface ShadowCard {
  id: string;
  name: string;
  rarity: CardRarity;
  cost: number;
  power: string;
  atk: number;
  def: number;
  hp?: number;
  special: CardSpecial;
  penaltyTag?: string;
  equipped: boolean;
}

export type SkillCategory = 'shadow' | 'insight' | 'combat' | 'utility';

export const MAX_MAIN_SKILL_SLOTS = 2;

export interface PassiveSkillDef {
  id: string;
  name: string;
  category: SkillCategory;
  shortDesc: string;
  effectValue: (level: number) => string;
  baseCost: number;
  maxLevel: number;
}

export const PASSIVE_SKILLS_CATALOG: PassiveSkillDef[] = [
  {
    id: 'shadow-affinity',
    name: 'Shadow Affinity',
    category: 'shadow',
    shortDesc: '+10% Core yield on Coliseum upsets & Gate clears.',
    effectValue: (lv) => `+${10 + (lv - 1) * 5}% Core yield`,
    baseCost: 30,
    maxLevel: 5,
  },
  {
    id: 'prophets-eye',
    name: "Prophet's Eye",
    category: 'insight',
    shortDesc: '+1 daily Insight token; reveals Stage 1 hidden rule on entry.',
    effectValue: (lv) => (lv <= 1 ? '+1 Insight / Day' : `+${lv} Insight & Rule Peek`),
    baseCost: 30,
    maxLevel: 5,
  },
  {
    id: 'blade-resonance',
    name: 'Blade Resonance',
    category: 'combat',
    shortDesc: '+1 ATK when playing Strike on Turn 1.',
    effectValue: (lv) => `+${lv} Turn-1 Strike ATK`,
    baseCost: 30,
    maxLevel: 5,
  },
  {
    id: 'aegis-ward',
    name: 'Aegis Ward',
    category: 'combat',
    shortDesc: '+2 DEF when playing Guard in Awakening (HP <= 3).',
    effectValue: (lv) => `+${2 + (lv - 1)} Awakening DEF`,
    baseCost: 30,
    maxLevel: 5,
  },
  {
    id: 'chain-weaver',
    name: 'Chain Weaver',
    category: 'combat',
    shortDesc: 'Chain x2 bonus increases from +2 to +3.',
    effectValue: (lv) => `+${3 + (lv - 1)} Chain x2`,
    baseCost: 30,
    maxLevel: 5,
  },
  {
    id: 'shadow-monarch',
    name: 'Shadow Monarch',
    category: 'shadow',
    shortDesc: '+5% Shadow Extraction chance; +1 max Shadow slot at Lv.5.',
    effectValue: (lv) => `+${lv * 5}% Extract${lv >= 5 ? ' · 2 Slots' : ''}`,
    baseCost: 30,
    maxLevel: 5,
  },
  {
    id: 'collectors-focus',
    name: "Collector's Focus",
    category: 'utility',
    shortDesc: 'Duplicate card conversion yields +25% extra Cores.',
    effectValue: (lv) => `+${25 + (lv - 1) * 10}% Dup Cores`,
    baseCost: 30,
    maxLevel: 5,
  },
  {
    id: 'gatebreaker',
    name: 'Gatebreaker',
    category: 'utility',
    shortDesc: '+10% XP gained from Scenario stages.',
    effectValue: (lv) => `+${10 + (lv - 1) * 5}% Gate XP`,
    baseCost: 30,
    maxLevel: 5,
  },
];

export interface PlayerState {
  username: string;
  rank: 'E' | 'D' | 'C' | 'B' | 'A' | 'S' | 'ASCENDED';
  ladderRank: string;
  level: number;
  xp: number;
  xpMax: number;
  atk: number;
  def: number;
  cores: number;
  insight: number;
  maxInsight: number;
  streak: number;
  watchers: number;
  scenarioDay: number;
  scenarioTotalDays: number;
  scenarioTitle: string;
  hiddenRuleRevealed: boolean;
  hiddenRuleText: string;
  selectedStance: ArenaStance;
  lastDuelResult: string | null;
  scanlinesEnabled: boolean;
  particlesEnabled: boolean;
  deck: ShadowCard[];
  deckSlots: (string | null)[];
  unlockedFoils: CardFoilId[];
  equippedFoil: CardFoilId;
  equippedSkillIds: string[];
  skillLevels: Record<string, number>;
  packOpenCount: number;
}

export interface TelegramWebApp {
  ready: () => void;
  expand: () => void;
  disableVerticalSwipes?: () => void;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
  initDataUnsafe?: {
    user?: {
      username?: string;
      first_name?: string;
    };
  };
}

export function getCardRole(special: CardSpecial): CardRole {
  if (special === 'Pierce' || special === 'Double Attack') return 'STRIKE';
  if (special === 'Shield') return 'GUARD';
  return 'CHANNEL';
}

export function getCardEffectText(special: CardSpecial): string {
  switch (special) {
    case 'Double Attack':
      return '+2 bonus clash strike';
    case 'Pierce':
      return 'Ignores 60% foe DEF';
    case 'Shield':
      return 'Grants +3 Ward Shield';
    case 'Drain':
      return '+1 ATK & restores 1 HP';
    case 'Heal':
      return 'Restores +2 Hero HP';
    case 'Steal':
      return 'Siphons 1 ATK from foe';
  }
}

export function getCardDisplayHp(card: { atk: number; def: number; hp?: number }): number {
  if (typeof card.hp === 'number') return card.hp;
  return 10 + card.def * 2 + card.atk;
}

export const INITIAL_DECK: ShadowCard[] = [
  {
    id: 'c1',
    name: 'Igris, Blood-Red',
    rarity: 'SHADOW',
    cost: 4,
    power: 'ATK 18',
    atk: 6,
    def: 3,
    hp: 24,
    special: 'Double Attack',
    penaltyTag: 'FROZEN -20%',
    equipped: true,
  },
  {
    id: 'c2',
    name: 'Shadow Extraction',
    rarity: 'EPIC',
    cost: 2,
    power: 'DRAIN',
    atk: 4,
    def: 3,
    hp: 18,
    special: 'Drain',
    equipped: true,
  },
  {
    id: 'c3',
    name: "Ruler's Authority",
    rarity: 'RARE',
    cost: 3,
    power: 'CTRL',
    atk: 3,
    def: 5,
    hp: 27,
    special: 'Shield',
    equipped: true,
  },
  {
    id: 'c4',
    name: 'Steel Fang Wolf',
    rarity: 'COMMON',
    cost: 1,
    power: 'ATK 7',
    atk: 4,
    def: 2,
    hp: 16,
    special: 'Pierce',
    equipped: false,
  },
  {
    id: 'c5',
    name: 'Crimson Elixir',
    rarity: 'RARE',
    cost: 2,
    power: 'HEAL',
    atk: 2,
    def: 4,
    hp: 20,
    special: 'Heal',
    equipped: false,
  },
];

export const INITIAL_PLAYER_STATE: PlayerState = {
  username: '@SungJin',
  rank: 'E',
  ladderRank: '#8,912',
  level: 1,
  xp: 35,
  xpMax: 100,
  atk: 14,
  def: 11,
  cores: 120,
  insight: 2,
  maxInsight: 3,
  streak: 3,
  watchers: 3,
  scenarioDay: 3,
  scenarioTotalDays: 7,
  scenarioTitle: 'THE CRIMSON GATE',
  hiddenRuleRevealed: false,
  hiddenRuleText: 'Shadow & Turn 3 strikes deal +2 escalation damage.',
  selectedStance: 'Balanced',
  lastDuelResult: null,
  scanlinesEnabled: true,
  particlesEnabled: true,
  deck: INITIAL_DECK,
  deckSlots: ['c1', 'c2', 'c3', null, null],
  unlockedFoils: ['none'],
  equippedFoil: 'none',
  equippedSkillIds: ['shadow-affinity', 'prophets-eye'],
  skillLevels: {
    'shadow-affinity': 1,
    'prophets-eye': 1,
    'blade-resonance': 1,
    'aegis-ward': 1,
    'chain-weaver': 1,
    'shadow-monarch': 1,
    'collectors-focus': 1,
    gatebreaker: 1,
  },
  packOpenCount: 0,
};

export interface ParticleSeed {
  id: number;
  leftPct: number;
  topPct: number;
  durationSec: number;
  delaySec: number;
  sizePx: number;
  tint: 'purple' | 'cyan' | 'amber';
  angleDeg: number;
  radiusPx: number;
}

export const SYSTEM_PARTICLES: ParticleSeed[] = Array.from({ length: 6 }, (_, idx) => ({
  id: idx,
  leftPct: 10 + ((idx * 17) % 80),
  topPct: 18 + ((idx * 23) % 64),
  durationSec: 10 + (idx % 3) * 2.5,
  delaySec: -((idx * 1.8) % 9),
  sizePx: 2 + (idx % 2),
  tint: idx % 3 === 0 ? 'amber' : idx % 2 === 0 ? 'cyan' : 'purple',
  angleDeg: Math.round((idx * 360) / 6 + (idx % 2) * 14),
  radiusPx: 116 + (idx % 3) * 24,
}));

export interface VortexStreamSeed {
  id: number;
  d: string;
  ribbonPath: string;
  palette: 'cyan' | 'violet' | 'crimson';
  strokeWidth: number;
  opacity: number;
  durationSec: number;
  delaySec: number;
}

function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const BLACK_HOLE_VORTEX_STREAMS: VortexStreamSeed[] = Array.from(
  { length: 22 },
  (_, idx) => {
    const cx = 200;
    const cy = 220;
    const r1 = seededUnit(idx * 3 + 1);
    const r2 = seededUnit(idx * 3 + 2);
    const r3 = seededUnit(idx * 3 + 3);
    const angle = (idx / 22) * Math.PI * 2 + (r1 - 0.5) * 0.22;
    const outerRadius = 136 + r2 * 82;
    const startX = cx + Math.cos(angle) * outerRadius;
    const startY = cy + Math.sin(angle) * (outerRadius * 1.06);
    const cp1Angle = angle - (1.3 + r3 * 0.45);
    const cp1Radius = outerRadius * (0.7 + r1 * 0.12);
    const cp1x = cx + Math.cos(cp1Angle) * cp1Radius;
    const cp1y = cy + Math.sin(cp1Angle) * (cp1Radius * 1.03);
    const cp2Angle = angle - (0.52 + r2 * 0.3);
    const cp2Radius = outerRadius * (0.28 + r3 * 0.1);
    const cp2x = cx + Math.cos(cp2Angle) * cp2Radius;
    const cp2y = cy + Math.sin(cp2Angle) * (cp2Radius * 1.02);

    // Tapered filled ribbon polygon that widens on outer rim and narrows into singularity
    const perpX = -Math.sin(angle) * (3.2 + r1 * 2.5);
    const perpY = Math.cos(angle) * (3.2 + r1 * 2.5);
    const sx2 = startX + perpX;
    const sy2 = startY + perpY;

    const palette: VortexStreamSeed['palette'] =
      idx % 4 === 0 ? 'crimson' : idx % 2 === 0 ? 'cyan' : 'violet';

    return {
      id: idx,
      d: `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${cx} ${cy}`,
      ribbonPath: `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${cx} ${cy} C ${(cp2x + perpX * 0.25).toFixed(1)} ${(cp2y + perpY * 0.25).toFixed(1)}, ${(cp1x + perpX * 0.6).toFixed(1)} ${(cp1y + perpY * 0.6).toFixed(1)}, ${sx2.toFixed(1)} ${sy2.toFixed(1)} Z`,
      palette,
      strokeWidth: Number((1.1 + r1 * 0.85).toFixed(2)),
      opacity: Number((0.28 + r2 * 0.36).toFixed(2)),
      durationSec: Number((12 + r3 * 6).toFixed(2)),
      delaySec: Number((-(r1 * 8)).toFixed(2)),
    };
  },
);

export function getCappedDevicePixelRatio(rawDpr = 1, deviceMemoryGb?: number): number {
  if (!Number.isFinite(rawDpr) || rawDpr <= 1) return 1;
  if (typeof deviceMemoryGb === 'number' && deviceMemoryGb <= 4) return 1;
  return Math.min(1, rawDpr);
}

export function initTelegramMiniApp(tg?: TelegramWebApp): string | null {
  if (!tg) return null;
  tg.ready();
  tg.expand();
  if (tg.disableVerticalSwipes) {
    tg.disableVerticalSwipes();
  }
  tg.setHeaderColor?.('#080516');
  tg.setBackgroundColor?.('#080516');
  const user = tg.initDataUnsafe?.user;
  if (user?.username) return `@${user.username}`;
  if (user?.first_name) return user.first_name;
  return null;
}

export function revealHiddenRule(state: PlayerState): PlayerState {
  if (state.hiddenRuleRevealed || state.insight <= 0) {
    return state;
  }
  return {
    ...state,
    insight: state.insight - 1,
    hiddenRuleRevealed: true,
  };
}

export function advanceScenarioDay(state: PlayerState): PlayerState {
  const nextDay =
    state.scenarioDay >= state.scenarioTotalDays ? 1 : state.scenarioDay + 1;
  const rawXp = state.xp + 30;
  const leveledUp = rawXp >= state.xpMax;
  return {
    ...state,
    scenarioDay: nextDay,
    cores: state.cores + 15,
    streak: state.streak + 1,
    level: leveledUp ? state.level + 1 : state.level,
    xp: leveledUp ? rawXp - state.xpMax : rawXp,
  };
}

export function openQuickPack(state: PlayerState, cost = 40): PlayerState {
  if (state.cores < cost) return state;
  return {
    ...state,
    cores: state.cores - cost,
    insight: Math.min(state.maxInsight, state.insight + 1),
  };
}

export function lockArenaStance(state: PlayerState, stance: ArenaStance): PlayerState {
  const reward = stance === 'Defensive' ? 35 : stance === 'Balanced' ? 25 : 40;
  const rawXp = state.xp + 20;
  const leveledUp = rawXp >= state.xpMax;
  return {
    ...state,
    selectedStance: stance,
    cores: state.cores + reward,
    streak: state.streak + 1,
    level: leveledUp ? state.level + 1 : state.level,
    xp: leveledUp ? rawXp - state.xpMax : rawXp,
    lastDuelResult: `${stance} Stance locked vs @Vex (Aggro).`,
  };
}

export function applyColiseumOutcome(
  state: PlayerState,
  opts: {
    won: boolean;
    coresDelta: number;
    xpDelta: number;
    fromScenario?: boolean;
  },
): PlayerState {
  const rawXp = state.xp + opts.xpDelta;
  const leveledUp = rawXp >= state.xpMax;
  const nextDay =
    opts.won && opts.fromScenario
      ? state.scenarioDay >= state.scenarioTotalDays
        ? 1
        : state.scenarioDay + 1
      : state.scenarioDay;

  return {
    ...state,
    cores: Math.max(0, state.cores + opts.coresDelta),
    xp: leveledUp ? rawXp - state.xpMax : rawXp,
    level: leveledUp ? state.level + 1 : state.level,
    streak: opts.won ? state.streak + 1 : 0,
    scenarioDay: nextDay,
    lastDuelResult: opts.won
      ? `Victory vs @Vex! +${opts.coresDelta} Cores · +${opts.xpDelta} XP`
      : `Defeated by @Vex. +${opts.xpDelta} XP`,
  };
}

function syncDeckEquippedFlags(
  deck: ShadowCard[],
  slots: (string | null)[],
): ShadowCard[] {
  const equippedSet = new Set(slots.filter((id): id is string => id !== null));
  return deck.map((c) => ({ ...c, equipped: equippedSet.has(c.id) }));
}

export function getNormalizedDeckSlots(state: PlayerState): (string | null)[] {
  const deckIds = new Set(state.deck.map((c) => c.id));
  const raw = Array.from({ length: MAX_DECK_SLOTS }, (_, i) => {
    const id = state.deckSlots?.[i] ?? null;
    return id && deckIds.has(id) ? id : null;
  });
  return raw;
}

export function getShadowSlotOccupied(state: PlayerState, candidateCardId: string): boolean {
  const candidate = state.deck.find((c) => c.id === candidateCardId);
  if (!candidate) return false;
  const slots = getNormalizedDeckSlots(state);
  if (candidate.rarity === 'SHADOW') {
    const existingShadowInDeck = state.deck.find(
      (c) => c.id !== candidate.id && c.rarity === 'SHADOW' && slots.includes(c.id),
    );
    if (existingShadowInDeck) return true;
  }
  return slots.every((id) => id !== null);
}

export function extractAndEquipShadow(
  state: PlayerState,
  extracted: ShadowCard,
): PlayerState {
  const withoutDup = state.deck.filter((c) => c.id !== extracted.id);
  const currentSlots = getNormalizedDeckSlots(state).map((id) =>
    id === extracted.id ? null : id,
  );

  const existingShadowIdx = currentSlots.findIndex((id) => {
    if (!id) return false;
    const card = withoutDup.find((c) => c.id === id);
    return card?.rarity === 'SHADOW';
  });

  const targetSlot =
    existingShadowIdx >= 0
      ? existingShadowIdx
      : currentSlots.findIndex((id) => id === null) >= 0
        ? currentSlots.findIndex((id) => id === null)
        : 0;

  const nextSlots = [...currentSlots];
  nextSlots[targetSlot] = extracted.id;
  const nextDeck = syncDeckEquippedFlags(
    [{ ...extracted, equipped: true }, ...withoutDup],
    nextSlots,
  );

  return {
    ...state,
    deck: nextDeck,
    deckSlots: nextSlots,
  };
}

export function toggleDeckCardSlot(
  state: PlayerState,
  cardId: string,
  preferredSlotIdx?: number,
): {
  nextState: PlayerState;
  action: 'equipped' | 'unequipped' | 'replaced' | 'blocked';
  slotIndex: number;
  message: string;
} {
  const card = state.deck.find((c) => c.id === cardId);
  if (!card) {
    return { nextState: state, action: 'blocked', slotIndex: -1, message: 'Card not found.' };
  }

  const slots = getNormalizedDeckSlots(state);
  const currentSlotIdx = slots.indexOf(cardId);

  if (currentSlotIdx >= 0) {
    const filledCount = slots.filter((s) => s !== null).length;
    if (filledCount <= 1) {
      return {
        nextState: state,
        action: 'blocked',
        slotIndex: currentSlotIdx,
        message: 'At least 1 vessel must remain equipped.',
      };
    }
    const nextSlots = [...slots];
    nextSlots[currentSlotIdx] = null;
    return {
      nextState: {
        ...state,
        deckSlots: nextSlots,
        deck: syncDeckEquippedFlags(state.deck, nextSlots),
      },
      action: 'unequipped',
      slotIndex: currentSlotIdx,
      message: `Unequipped ${card.name}`,
    };
  }

  if (card.rarity === 'SHADOW') {
    const occupiedShadowIdx = slots.findIndex((id) => {
      if (!id) return false;
      const c = state.deck.find((d) => d.id === id);
      return c?.rarity === 'SHADOW';
    });
    if (occupiedShadowIdx >= 0) {
      const nextSlots = [...slots];
      nextSlots[occupiedShadowIdx] = cardId;
      return {
        nextState: {
          ...state,
          deckSlots: nextSlots,
          deck: syncDeckEquippedFlags(state.deck, nextSlots),
        },
        action: 'replaced',
        slotIndex: occupiedShadowIdx,
        message: `Shadow Slot replaced with ${card.name}`,
      };
    }
  }

  if (
    typeof preferredSlotIdx === 'number' &&
    preferredSlotIdx >= 0 &&
    preferredSlotIdx < MAX_DECK_SLOTS &&
    slots[preferredSlotIdx] === null
  ) {
    const nextSlots = [...slots];
    nextSlots[preferredSlotIdx] = cardId;
    return {
      nextState: {
        ...state,
        deckSlots: nextSlots,
        deck: syncDeckEquippedFlags(state.deck, nextSlots),
      },
      action: 'equipped',
      slotIndex: preferredSlotIdx,
      message: `Equipped ${card.name} in Slot ${preferredSlotIdx + 1}`,
    };
  }

  const firstEmptyIdx = slots.findIndex((id) => id === null);
  if (firstEmptyIdx >= 0) {
    const nextSlots = [...slots];
    nextSlots[firstEmptyIdx] = cardId;
    return {
      nextState: {
        ...state,
        deckSlots: nextSlots,
        deck: syncDeckEquippedFlags(state.deck, nextSlots),
      },
      action: 'equipped',
      slotIndex: firstEmptyIdx,
      message: `Equipped ${card.name} in Slot ${firstEmptyIdx + 1}`,
    };
  }

  const replaceIdx =
    typeof preferredSlotIdx === 'number' &&
    preferredSlotIdx >= 0 &&
    preferredSlotIdx < MAX_DECK_SLOTS
      ? preferredSlotIdx
      : 0;
  const nextSlots = [...slots];
  nextSlots[replaceIdx] = cardId;
  return {
    nextState: {
      ...state,
      deckSlots: nextSlots,
      deck: syncDeckEquippedFlags(state.deck, nextSlots),
    },
    action: 'replaced',
    slotIndex: replaceIdx,
    message: `Replaced Slot ${replaceIdx + 1} with ${card.name}`,
  };
}

export function toggleDeckCard(state: PlayerState, cardId: string): PlayerState {
  return toggleDeckCardSlot(state, cardId).nextState;
}

export function sacrificeDeckCard(
  state: PlayerState,
  cardId: string,
): { nextState: PlayerState; sacrificed: ShadowCard | null; coresGained: number } {
  if (state.deck.length <= 1) {
    return { nextState: state, sacrificed: null, coresGained: 0 };
  }
  const target = state.deck.find((c) => c.id === cardId);
  if (!target) {
    return { nextState: state, sacrificed: null, coresGained: 0 };
  }
  const coresGained = target.rarity === 'SHADOW' ? 35 : 25;
  const remaining = state.deck.filter((c) => c.id !== cardId);
  const clearedSlots: (string | null)[] = getNormalizedDeckSlots(state).map((id) =>
    id === cardId ? null : id,
  );
  const nextSlots: (string | null)[] =
    clearedSlots.every((id) => id === null) && remaining[0]
      ? [remaining[0].id, ...clearedSlots.slice(1)]
      : clearedSlots;
  const normalized = syncDeckEquippedFlags(remaining, nextSlots);

  return {
    nextState: {
      ...state,
      cores: state.cores + coresGained,
      deck: normalized,
      deckSlots: nextSlots,
    },
    sacrificed: target,
    coresGained,
  };
}

export function unlockOrEquipFoil(
  state: PlayerState,
  foilId: CardFoilId,
): { nextState: PlayerState; unlockedNow: boolean; error?: string } {
  const catalogEntry = CARD_FOIL_CATALOG.find((f) => f.id === foilId);
  if (!catalogEntry) {
    return { nextState: state, unlockedNow: false, error: 'Unknown foil.' };
  }
  const unlockedList = state.unlockedFoils ?? ['none'];
  if (unlockedList.includes(foilId)) {
    return {
      nextState: { ...state, equippedFoil: foilId },
      unlockedNow: false,
    };
  }
  if (state.cores < catalogEntry.cost) {
    return {
      nextState: state,
      unlockedNow: false,
      error: `Need ${catalogEntry.cost} Cores to unlock ${catalogEntry.label}.`,
    };
  }
  return {
    nextState: {
      ...state,
      cores: state.cores - catalogEntry.cost,
      unlockedFoils: [...unlockedList, foilId],
      equippedFoil: foilId,
    },
    unlockedNow: true,
  };
}

export const PACK_CARD_POOL: Omit<ShadowCard, 'equipped'>[] = [
  {
    id: 'c4',
    name: 'Steel Fang Wolf',
    rarity: 'COMMON',
    cost: 1,
    power: 'ATK 7',
    atk: 4,
    def: 2,
    hp: 16,
    special: 'Pierce',
  },
  {
    id: 'pack-common-sentinel',
    name: 'Ironclad Sentry',
    rarity: 'COMMON',
    cost: 1,
    power: 'DEF 6',
    atk: 2,
    def: 4,
    hp: 18,
    special: 'Shield',
  },
  {
    id: 'pack-rare-lancer',
    name: 'Stormblade Lancer',
    rarity: 'RARE',
    cost: 2,
    power: 'ATK 12',
    atk: 5,
    def: 3,
    hp: 20,
    special: 'Pierce',
  },
  {
    id: 'pack-rare-oracle',
    name: 'Azure Ward Aegis',
    rarity: 'RARE',
    cost: 2,
    power: 'CTRL',
    atk: 3,
    def: 5,
    hp: 22,
    special: 'Shield',
  },
  {
    id: 'pack-mythic-blade',
    name: 'Arcane Phantom Blade',
    rarity: 'MYTHIC',
    cost: 3,
    power: 'ATK 17',
    atk: 6,
    def: 4,
    hp: 24,
    special: 'Double Attack',
  },
  {
    id: 'pack-mythic-syphon',
    name: 'Astral Crown Reaver',
    rarity: 'MYTHIC',
    cost: 3,
    power: 'DRAIN',
    atk: 5,
    def: 4,
    hp: 23,
    special: 'Drain',
  },
  {
    id: 'pack-shadow-tank',
    name: 'Shadow Tank, Iron Wall',
    rarity: 'SHADOW',
    cost: 4,
    power: 'DEF 18',
    atk: 5,
    def: 6,
    hp: 28,
    special: 'Shield',
    penaltyTag: 'FROZEN -20%',
  },
  {
    id: 'pack-legendary-monarch',
    name: 'Sovereign of Ash',
    rarity: 'LEGENDARY',
    cost: 4,
    power: 'ATK 20',
    atk: 7,
    def: 5,
    hp: 28,
    special: 'Double Attack',
  },
];

export interface PackDropResult {
  card: ShadowCard;
  isDuplicate: boolean;
  duplicateCores: number;
}

export interface OpenedPackResult {
  cards: [PackDropResult, PackDropResult];
  totalDuplicateCores: number;
  unlockedFoil: CardFoilOption | null;
  packCost: number;
}

function getDuplicateBaseCores(rarity: CardRarity): number {
  switch (rarity) {
    case 'COMMON':
      return 15;
    case 'RARE':
      return 20;
    case 'MYTHIC':
    case 'EPIC':
      return 25;
    case 'SHADOW':
    case 'LEGENDARY':
      return 30;
  }
}

function pickCardFromPoolByRarity(rarity: CardRarity, pickSeed: number): Omit<ShadowCard, 'equipped'> {
  const candidates = PACK_CARD_POOL.filter((c) => c.rarity === rarity);
  if (candidates.length === 0) return PACK_CARD_POOL[0]!;
  return candidates[Math.abs(pickSeed) % candidates.length]!;
}

export function unsealObsidianPack(
  state: PlayerState,
  opts?: { cost?: number; seed?: number },
): { nextState: PlayerState; opened: OpenedPackResult | null; error?: string } {
  const cost = opts?.cost ?? 40;
  if (state.cores < cost) {
    return { nextState: state, opened: null, error: `Need ${cost} Cores to unseal pack.` };
  }

  const packIdx = state.packOpenCount ?? 0;
  const hasSeed = typeof opts?.seed === 'number';

  let rawDrops: [Omit<ShadowCard, 'equipped'>, Omit<ShadowCard, 'equipped'>];

  if (!hasSeed && packIdx === 0) {
    // First Pack Showcase: Radiant Mythic + Special Shadow
    rawDrops = [
      PACK_CARD_POOL.find((c) => c.id === 'pack-mythic-blade')!,
      PACK_CARD_POOL.find((c) => c.id === 'pack-shadow-tank')!,
    ];
  } else if (!hasSeed && packIdx === 1) {
    // Second Pack Showcase: Electric Rare + Common Duplicate conversion
    rawDrops = [
      PACK_CARD_POOL.find((c) => c.id === 'pack-rare-lancer')!,
      PACK_CARD_POOL.find((c) => c.id === 'c4')!,
    ];
  } else {
    const baseSeed = hasSeed ? Math.abs(Math.floor(opts!.seed!)) : packIdx * 37 + state.deck.length * 13;
    const rollRarity = (offset: number): CardRarity => {
      const n = Math.abs(Math.floor(seededUnit(baseSeed + offset) * 100));
      if (n < 38) return 'COMMON';
      if (n < 68) return 'RARE';
      if (n < 87) return 'MYTHIC';
      if (n < 96) return 'SHADOW';
      return 'LEGENDARY';
    };
    const first = pickCardFromPoolByRarity(rollRarity(1), baseSeed + 3);
    let second = pickCardFromPoolByRarity(rollRarity(2), baseSeed + 11);
    if (second.id === first.id) {
      const fallbackIdx = (PACK_CARD_POOL.findIndex((c) => c.id === first.id) + 1) % PACK_CARD_POOL.length;
      second = PACK_CARD_POOL[fallbackIdx]!;
    }
    rawDrops = [first, second];
  }

  const equippedSkills = state.equippedSkillIds ?? [];
  const collectorEquipped = equippedSkills.includes('collectors-focus');
  const collectorLv = state.skillLevels?.['collectors-focus'] ?? 1;
  const dupMultiplier = collectorEquipped ? 1 + (25 + (collectorLv - 1) * 10) / 100 : 1;

  let workingDeck = [...state.deck];
  let totalDuplicateCores = 0;

  const dropResults: PackDropResult[] = rawDrops.map((template, idx) => {
    const existing = workingDeck.find(
      (c) => c.id === template.id || c.name.toLowerCase() === template.name.toLowerCase(),
    );
    if (existing) {
      const baseDup = getDuplicateBaseCores(template.rarity);
      const dupCores = Math.round(baseDup * dupMultiplier);
      totalDuplicateCores += dupCores;
      return {
        card: { ...existing },
        isDuplicate: true,
        duplicateCores: dupCores,
      };
    }
    const newCard: ShadowCard = {
      ...template,
      id: `${template.id}-${packIdx + 1}-${idx + 1}`,
      equipped: false,
    };
    workingDeck = [...workingDeck, newCard];
    return {
      card: newCard,
      isDuplicate: false,
      duplicateCores: 0,
    };
  });

  // Unlock a locked premium Holo Foil on Pack #0 or rare trigger
  const currentUnlocked = state.unlockedFoils ?? ['none'];
  const lockedPremium = CARD_FOIL_CATALOG.filter(
    (f) => f.premium && !currentUnlocked.includes(f.id),
  );
  let unlockedFoil: CardFoilOption | null = null;
  if (lockedPremium.length > 0 && (!hasSeed ? packIdx === 0 || packIdx % 3 === 2 : (opts!.seed! % 4) === 0)) {
    unlockedFoil = lockedPremium[0]!;
  }

  const nextUnlockedFoils = unlockedFoil
    ? [...currentUnlocked, unlockedFoil.id]
    : currentUnlocked;

  const nextState: PlayerState = {
    ...state,
    cores: state.cores - cost + totalDuplicateCores,
    insight: Math.min(state.maxInsight, state.insight + 1),
    deck: workingDeck,
    unlockedFoils: nextUnlockedFoils,
    packOpenCount: packIdx + 1,
  };

  return {
    nextState,
    opened: {
      cards: [dropResults[0]!, dropResults[1]!],
      totalDuplicateCores,
      unlockedFoil,
      packCost: cost,
    },
  };
}

export function getSkillUpgradeCost(skillId: string, level: number): number {
  const def = PASSIVE_SKILLS_CATALOG.find((s) => s.id === skillId);
  const base = def?.baseCost ?? 30;
  return base + Math.max(0, level - 1) * 20;
}

export function equipPassiveSkill(
  state: PlayerState,
  skillId: string,
  replaceSlotIdx?: number,
): {
  nextState: PlayerState;
  action: 'equipped' | 'swapped' | 'already_equipped' | 'slots_full' | 'invalid';
  slotIndex: number;
  message: string;
} {
  const def = PASSIVE_SKILLS_CATALOG.find((s) => s.id === skillId);
  if (!def) {
    return { nextState: state, action: 'invalid', slotIndex: -1, message: 'Skill not found.' };
  }
  const current = [...(state.equippedSkillIds ?? [])].slice(0, MAX_MAIN_SKILL_SLOTS);
  const existingIdx = current.indexOf(skillId);
  if (existingIdx >= 0) {
    return {
      nextState: state,
      action: 'already_equipped',
      slotIndex: existingIdx,
      message: `${def.name} active in Main Slot ${existingIdx + 1}`,
    };
  }
  if (current.length < MAX_MAIN_SKILL_SLOTS) {
    const nextEquipped = [...current, skillId];
    return {
      nextState: { ...state, equippedSkillIds: nextEquipped },
      action: 'equipped',
      slotIndex: nextEquipped.length - 1,
      message: `Equipped ${def.name} in Main Slot ${nextEquipped.length}`,
    };
  }
  if (
    typeof replaceSlotIdx === 'number' &&
    replaceSlotIdx >= 0 &&
    replaceSlotIdx < MAX_MAIN_SKILL_SLOTS
  ) {
    const nextEquipped = [...current];
    nextEquipped[replaceSlotIdx] = skillId;
    return {
      nextState: { ...state, equippedSkillIds: nextEquipped },
      action: 'swapped',
      slotIndex: replaceSlotIdx,
      message: `Swapped Main Slot ${replaceSlotIdx + 1} to ${def.name}`,
    };
  }
  return {
    nextState: state,
    action: 'slots_full',
    slotIndex: -1,
    message: 'Main slots full (2/2). Choose a slot to swap.',
  };
}

export function unequipPassiveSkill(
  state: PlayerState,
  skillId: string,
): { nextState: PlayerState; removed: boolean; message: string } {
  const current = state.equippedSkillIds ?? [];
  if (!current.includes(skillId)) {
    return { nextState: state, removed: false, message: 'Skill not equipped.' };
  }
  const def = PASSIVE_SKILLS_CATALOG.find((s) => s.id === skillId);
  return {
    nextState: {
      ...state,
      equippedSkillIds: current.filter((id) => id !== skillId),
    },
    removed: true,
    message: `Removed ${def?.name ?? skillId} from Main Loadout`,
  };
}

export function upgradePassiveSkill(
  state: PlayerState,
  skillId: string,
): { nextState: PlayerState; upgraded: boolean; newLevel: number; cost: number; error?: string } {
  const def = PASSIVE_SKILLS_CATALOG.find((s) => s.id === skillId);
  if (!def) {
    return { nextState: state, upgraded: false, newLevel: 1, cost: 0, error: 'Skill not found.' };
  }
  const currentLevel = state.skillLevels?.[skillId] ?? 1;
  if (currentLevel >= def.maxLevel) {
    return {
      nextState: state,
      upgraded: false,
      newLevel: currentLevel,
      cost: 0,
      error: `${def.name} is already Max Level.`,
    };
  }
  const cost = getSkillUpgradeCost(skillId, currentLevel);
  if (state.cores < cost) {
    return {
      nextState: state,
      upgraded: false,
      newLevel: currentLevel,
      cost,
      error: `Need ${cost} Cores to upgrade ${def.name}.`,
    };
  }
  const nextLevel = currentLevel + 1;
  return {
    nextState: {
      ...state,
      cores: state.cores - cost,
      skillLevels: {
        ...(state.skillLevels ?? {}),
        [skillId]: nextLevel,
      },
    },
    upgraded: true,
    newLevel: nextLevel,
    cost,
  };
}

export function getActiveDockTab(win: ActiveWindow): NavTab {
  if (!win) return 'base';
  if (win.type === 'arena' || win.type === 'coliseum') return 'arena';
  if (win.type === 'deck') return 'deck';
  if (win.type === 'status') return 'profile';
  return 'base';
}
