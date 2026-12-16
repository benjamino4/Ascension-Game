import {
  getCardDisplayHp,
  type ArenaStance,
  type CardRarity,
  type CardSpecial,
  type PlayerState,
  type ShadowCard,
} from './gameState';

export type RoleSlot = 'WARRIOR' | 'SENTINEL' | 'MAGE';

export const ROLE_SLOTS: RoleSlot[] = ['WARRIOR', 'SENTINEL', 'MAGE'];

export type DuelPhase =
  | 'PLANNING'
  | 'REVEAL'
  | 'CLASH_RESOLVE'
  | 'DUEL_END'
  | 'ARISE_SHATTER'
  | 'ARISE_EXTRACTED';

export interface ArenaCard {
  id: string;
  name: string;
  rarity: CardRarity;
  atk: number;
  def: number;
  maxHp: number;
  currentHp: number;
  special: CardSpecial;
  penaltyTag?: string;
  defeated?: boolean;
}

export type FormationSlots = Record<RoleSlot, ArenaCard | null>;

export interface RoleOutcome {
  role: RoleSlot;
  playerCard: ArenaCard;
  opponentCard: ArenaCard;
  playerPower: number;
  opponentPower: number;
  damageToOpponentCard: number;
  damageToPlayerCard: number;
  opponentCardDefeated: boolean;
  playerCardDefeated: boolean;
  coreDamageToOpponent: number;
  coreDamageToPlayer: number;
  effectLabel: string;
}

export interface ClashSummary {
  turn: number;
  playerFormation: Record<RoleSlot, ArenaCard>;
  opponentFormation: Record<RoleSlot, ArenaCard>;
  roles: Record<RoleSlot, RoleOutcome>;
  clashWinner: 'PLAYER' | 'OPPONENT' | 'DRAW';
  totalCoreDamageToOpponent: number;
  totalCoreDamageToPlayer: number;
  playerHeal: number;
  opponentHeal: number;
  playerShieldGranted: number;
  opponentShieldGranted: number;
  warriorEmpowered: boolean;
  enemyShieldStolen: boolean;
  escalationActive: boolean;
  playerAwakened: boolean;
  opponentAwakened: boolean;
  playerDefeatedIds: string[];
  opponentDefeatedIds: string[];
  logLines: [string, string];
}

export interface ColiseumDuelState {
  turn: number;
  maxTurns: number;
  phase: DuelPhase;
  playerHp: number;
  playerMaxHp: number;
  opponentHp: number;
  opponentMaxHp: number;
  playerShield: number;
  opponentShield: number;
  playerStance: ArenaStance;
  playerHand: ArenaCard[];
  playerReserve: ArenaCard[];
  playerSlots: FormationSlots;
  selectedHandCardId: string | null;
  opponentPool: ArenaCard[];
  pendingPlayerFormation: Record<RoleSlot, ArenaCard> | null;
  pendingOpponentFormation: Record<RoleSlot, ArenaCard> | null;
  lastClash: ClashSummary | null;
  combatLog: [string, string];
  winner: 'PLAYER' | 'OPPONENT' | null;
  coresReward: number;
  xpReward: number;
  upsetBonus: boolean;
  extractionChancePct: number;
  extractedShadow: ShadowCard | null;
  totalDamageDealt: number;
  totalDamageTaken: number;
  bestMatchCard: ArenaCard | null;
  bestMatchDamage: number;
  lostCards: ArenaCard[];
  playedCards: ArenaCard[];
}

const RAW_FALLBACK_CARDS: Omit<ArenaCard, 'maxHp' | 'currentHp'>[] = [
  {
    id: 'h-igris',
    name: 'Igris, Blood-Red',
    rarity: 'SHADOW',
    atk: 6,
    def: 3,
    special: 'Double Attack',
    penaltyTag: 'FROZEN -20%',
  },
  {
    id: 'h-fang',
    name: 'Crimson Fang',
    rarity: 'EPIC',
    atk: 5,
    def: 2,
    special: 'Pierce',
  },
  {
    id: 'h-aegis',
    name: 'Abyssal Aegis',
    rarity: 'RARE',
    atk: 2,
    def: 5,
    special: 'Shield',
  },
  {
    id: 'h-bulwark',
    name: 'Iron Bastion',
    rarity: 'COMMON',
    atk: 2,
    def: 5,
    special: 'Shield',
  },
  {
    id: 'h-siphon',
    name: 'Soul Siphon',
    rarity: 'EPIC',
    atk: 4,
    def: 3,
    special: 'Drain',
  },
  {
    id: 'h-remedy',
    name: 'Astral Pulse',
    rarity: 'LEGENDARY',
    atk: 3,
    def: 4,
    special: 'Heal',
  },
  {
    id: 'h-vanguard',
    name: 'Ashen Cleaver',
    rarity: 'RARE',
    atk: 5,
    def: 3,
    special: 'Pierce',
  },
  {
    id: 'h-ward',
    name: 'Citadel Titan',
    rarity: 'EPIC',
    atk: 3,
    def: 6,
    special: 'Shield',
  },
  {
    id: 'h-eclipse',
    name: 'Void Thief',
    rarity: 'MYTHIC',
    atk: 4,
    def: 3,
    special: 'Steal',
  },
];

const RAW_VEX_POOL: Omit<ArenaCard, 'maxHp' | 'currentHp'>[] = [
  {
    id: 'vex-w1',
    name: 'Blood-Fang Cerberus',
    rarity: 'EPIC',
    atk: 5,
    def: 2,
    special: 'Pierce',
  },
  {
    id: 'vex-s1',
    name: 'Obsidian Ward',
    rarity: 'RARE',
    atk: 2,
    def: 4,
    special: 'Shield',
  },
  {
    id: 'vex-m1',
    name: 'Crimson Leech',
    rarity: 'EPIC',
    atk: 4,
    def: 3,
    special: 'Steal',
  },
  {
    id: 'vex-w2',
    name: 'Scarlet Reaver',
    rarity: 'RARE',
    atk: 5,
    def: 3,
    special: 'Double Attack',
  },
  {
    id: 'vex-s2',
    name: 'Cinder Bastion',
    rarity: 'COMMON',
    atk: 2,
    def: 5,
    special: 'Shield',
  },
  {
    id: 'vex-m2',
    name: 'Vex Sovereign Edge',
    rarity: 'LEGENDARY',
    atk: 5,
    def: 3,
    special: 'Drain',
  },
  {
    id: 'vex-w3',
    name: 'Hellfire Halberd',
    rarity: 'MYTHIC',
    atk: 6,
    def: 3,
    special: 'Pierce',
  },
  {
    id: 'vex-s3',
    name: 'Abyssal Sentinel',
    rarity: 'EPIC',
    atk: 3,
    def: 5,
    special: 'Shield',
  },
  {
    id: 'vex-m3',
    name: 'Blood Altar',
    rarity: 'RARE',
    atk: 3,
    def: 4,
    special: 'Heal',
  },
];

function hydrateCard(raw: {
  id: string;
  name: string;
  rarity: CardRarity;
  atk: number;
  def: number;
  hp?: number;
  special: CardSpecial;
  penaltyTag?: string;
}): ArenaCard {
  const maxHp = getCardDisplayHp(raw);
  return {
    id: raw.id,
    name: raw.name,
    rarity: raw.rarity,
    atk: raw.atk,
    def: raw.def,
    maxHp,
    currentHp: maxHp,
    special: raw.special,
    penaltyTag: raw.penaltyTag,
    defeated: false,
  };
}

export function getNativeRoleSlot(card: Pick<ArenaCard, 'special' | 'rarity'>): RoleSlot {
  if (card.special === 'Pierce' || card.special === 'Double Attack') return 'WARRIOR';
  if (card.special === 'Shield') return 'SENTINEL';
  return 'MAGE';
}

export function doesCardMatchRole(
  card: Pick<ArenaCard, 'special' | 'rarity'>,
  role: RoleSlot,
): boolean {
  if (getNativeRoleSlot(card) === role) return true;
  // Shadow cards can also channel into MAGE slot cleanly
  if (card.rarity === 'SHADOW' && role === 'MAGE') return true;
  return false;
}

export function getCardRoleLabel(role: RoleSlot): string {
  switch (role) {
    case 'WARRIOR':
      return 'WARRIOR';
    case 'SENTINEL':
      return 'SENTINEL';
    case 'MAGE':
      return 'MAGE';
  }
}

export function buildPlayerArenaHand(deck: ShadowCard[]): ArenaCard[] {
  const { hand } = buildPlayerPool(deck);
  return hand;
}

function buildPlayerPool(deck: ShadowCard[]): {
  hand: ArenaCard[];
  reserve: ArenaCard[];
} {
  const equippedFirst = [
    ...deck.filter((c) => c.equipped),
    ...deck.filter((c) => !c.equipped),
  ];

  const pool: ArenaCard[] = equippedFirst.map((c) => hydrateCard(c));
  for (const raw of RAW_FALLBACK_CARDS) {
    if (pool.length >= 10) break;
    if (!pool.some((c) => c.name === raw.name)) {
      pool.push(hydrateCard({ ...raw, hp: getCardDisplayHp(raw) }));
    }
  }

  // Ensure initial 6-card hand has at least 2 WARRIOR, 2 SENTINEL, 2 MAGE if possible
  const hand: ArenaCard[] = [];
  const usedIds = new Set<string>();
  const quotas: [RoleSlot, number][] = [
    ['WARRIOR', 2],
    ['SENTINEL', 2],
    ['MAGE', 2],
  ];

  for (const [role, count] of quotas) {
    let added = 0;
    for (const card of pool) {
      if (added >= count) break;
      if (!usedIds.has(card.id) && getNativeRoleSlot(card) === role) {
        hand.push(card);
        usedIds.add(card.id);
        added += 1;
      }
    }
  }

  for (const card of pool) {
    if (hand.length >= 6) break;
    if (!usedIds.has(card.id)) {
      hand.push(card);
      usedIds.add(card.id);
    }
  }

  const reserve = pool.filter((c) => !usedIds.has(c.id));
  return { hand: hand.slice(0, 6), reserve };
}

export function calculateShadowExtractionChance(opts: {
  upsetBonus: boolean;
  shadowMonarchLevel?: number;
  turn?: number;
}): number {
  // Base 8%–22% scaled across duel turns + upset + Shadow Monarch passive
  const base = Math.min(22, Math.max(8, 12 + ((opts.turn ?? 1) - 1) * 2));
  const upsetMult = opts.upsetBonus ? 1.5 : 1;
  const skillBonus = (opts.shadowMonarchLevel ?? 0) * 5;
  return Math.min(85, Math.round(base * upsetMult + skillBonus));
}

export function createEmptySlots(): FormationSlots {
  return { WARRIOR: null, SENTINEL: null, MAGE: null };
}

export function createInitialColiseumState(
  stance: ArenaStance,
  deck: ShadowCard[],
  opts?: { shadowMonarchLevel?: number },
): ColiseumDuelState {
  const { hand, reserve } = buildPlayerPool(deck);
  const opponentPool = RAW_VEX_POOL.map((raw) => hydrateCard(raw));
  const extractionChancePct = calculateShadowExtractionChance({
    upsetBonus: true,
    shadowMonarchLevel: opts?.shadowMonarchLevel ?? 0,
    turn: 1,
  });

  return {
    turn: 1,
    maxTurns: 4,
    phase: 'PLANNING',
    playerHp: 12,
    playerMaxHp: 12,
    opponentHp: 12,
    opponentMaxHp: 12,
    playerShield: 0,
    opponentShield: 0,
    playerStance: stance,
    playerHand: hand,
    playerReserve: reserve,
    playerSlots: createEmptySlots(),
    selectedHandCardId: null,
    opponentPool,
    pendingPlayerFormation: null,
    pendingOpponentFormation: null,
    lastClash: null,
    combatLog: [
      `Turn 1/4 · Assign 3 cards face-down into WARRIOR, SENTINEL & MAGE.`,
      `@Vex is planning a hidden 3-card formation.`,
    ],
    winner: null,
    coresReward: 0,
    xpReward: 0,
    upsetBonus: true,
    extractionChancePct,
    extractedShadow: null,
    totalDamageDealt: 0,
    totalDamageTaken: 0,
    bestMatchCard: hand[0] ?? null,
    bestMatchDamage: -1,
    lostCards: [],
    playedCards: [],
  };
}

export function isCardAssignedToSlot(slots: FormationSlots, cardId: string): RoleSlot | null {
  for (const role of ROLE_SLOTS) {
    if (slots[role]?.id === cardId) return role;
  }
  return null;
}

export function getUnassignedHandCards(state: ColiseumDuelState): ArenaCard[] {
  return state.playerHand.filter((card) => isCardAssignedToSlot(state.playerSlots, card.id) === null);
}

export function canEndPhase(state: ColiseumDuelState): boolean {
  if (state.phase !== 'PLANNING') return false;
  return ROLE_SLOTS.every((role) => state.playerSlots[role] !== null);
}

export function assignCardToRole(
  state: ColiseumDuelState,
  cardId: string,
  role: RoleSlot,
): ColiseumDuelState {
  if (state.phase !== 'PLANNING') return state;
  const card = state.playerHand.find((c) => c.id === cardId);
  if (!card) return state;

  // Enforce matching role when the unassigned hand still contains a matching card for `role`
  const unassigned = getUnassignedHandCards(state);
  const hasMatchingAvailable = unassigned.some((c) => doesCardMatchRole(c, role));
  if (!doesCardMatchRole(card, role) && hasMatchingAvailable) {
    return {
      ...state,
      selectedHandCardId: card.id,
      combatLog: [
        `${card.name} is ${getNativeRoleSlot(card)}. Tap matching socket or unassign first.`,
        state.combatLog[1],
      ],
    };
  }

  const nextSlots: FormationSlots = { ...state.playerSlots };
  // If card was already in another role slot, clear old slot
  const prevRole = isCardAssignedToSlot(nextSlots, cardId);
  if (prevRole) {
    nextSlots[prevRole] = null;
  }
  nextSlots[role] = card;

  return {
    ...state,
    playerSlots: nextSlots,
    selectedHandCardId: null,
    combatLog: [
      `Placed ${card.name} face-down in ${role}.`,
      ROLE_SLOTS.every((r) => nextSlots[r] !== null)
        ? 'All 3 sockets armed — tap END PHASE to clash!'
        : `Assign remaining ${ROLE_SLOTS.filter((r) => nextSlots[r] === null).join(' & ')}.`,
    ],
  };
}

export function unassignRoleSlot(
  state: ColiseumDuelState,
  role: RoleSlot,
): ColiseumDuelState {
  if (state.phase !== 'PLANNING') return state;
  const existing = state.playerSlots[role];
  if (!existing) return state;

  const nextSlots: FormationSlots = {
    ...state.playerSlots,
    [role]: null,
  };
  return {
    ...state,
    playerSlots: nextSlots,
    selectedHandCardId: existing.id,
    combatLog: [
      `Returned ${existing.name} from ${role} back to hand.`,
      'Select a socket to reassign face-down.',
    ],
  };
}

export function autoFillFormation(state: ColiseumDuelState): ColiseumDuelState {
  if (state.phase !== 'PLANNING') return state;
  let working = state;
  for (const role of ROLE_SLOTS) {
    if (working.playerSlots[role]) continue;
    const available = getUnassignedHandCards(working);
    const match = available.find((c) => doesCardMatchRole(c, role)) ?? available[0];
    if (match) {
      working = assignCardToRole(working, match.id, role);
    }
  }
  return working;
}

export function chooseOpponentFormation(
  state: ColiseumDuelState,
): Record<RoleSlot, ArenaCard> {
  const alivePool = state.opponentPool.filter((c) => !c.defeated && c.currentHp > 0);
  const sourcePool = alivePool.length >= 3 ? alivePool : state.opponentPool;
  const offset = (state.turn - 1) % sourcePool.length;
  const rotated = [...sourcePool.slice(offset), ...sourcePool.slice(0, offset)];

  const used = new Set<string>();
  const pickForRole = (role: RoleSlot): ArenaCard => {
    const exact = rotated.find((c) => !used.has(c.id) && doesCardMatchRole(c, role));
    const fallback = rotated.find((c) => !used.has(c.id)) ?? sourcePool[0]!;
    const picked = exact ?? fallback;
    used.add(picked.id);
    return picked;
  };

  return {
    WARRIOR: pickForRole('WARRIOR'),
    SENTINEL: pickForRole('SENTINEL'),
    MAGE: pickForRole('MAGE'),
  };
}

export function endPlanningPhase(
  state: ColiseumDuelState,
  opts?: { allowAutoFill?: boolean },
): ColiseumDuelState {
  if (state.phase !== 'PLANNING') return state;
  const filledState = opts?.allowAutoFill ? autoFillFormation(state) : state;
  if (!canEndPhase(filledState)) return filledState;

  const playerFormation: Record<RoleSlot, ArenaCard> = {
    WARRIOR: filledState.playerSlots.WARRIOR!,
    SENTINEL: filledState.playerSlots.SENTINEL!,
    MAGE: filledState.playerSlots.MAGE!,
  };
  const opponentFormation = chooseOpponentFormation(filledState);

  return {
    ...filledState,
    phase: 'REVEAL',
    pendingPlayerFormation: playerFormation,
    pendingOpponentFormation: opponentFormation,
    combatLog: [
      `Both commanders lock formations — REVEALING...`,
      `WARRIOR · SENTINEL · MAGE prepare simultaneous clash!`,
    ],
  };
}

function getEffectiveCardAtk(card: ArenaCard): number {
  return card.penaltyTag ? Math.max(1, Math.floor(card.atk * 0.8)) : card.atk;
}

function getEffectiveCardDef(card: ArenaCard): number {
  return card.penaltyTag ? Math.max(1, Math.floor(card.def * 0.8)) : card.def;
}

export function resolveFormationClash(state: ColiseumDuelState): ColiseumDuelState {
  if (
    state.phase !== 'REVEAL' ||
    !state.pendingPlayerFormation ||
    !state.pendingOpponentFormation
  ) {
    return state;
  }

  const pForm = state.pendingPlayerFormation;
  const oForm = state.pendingOpponentFormation;

  const escalationActive = state.turn >= 3;
  const playerAwakened = state.playerHp <= 3;
  const opponentAwakened = state.opponentHp <= 3;

  // 1) MAGE PHASE (triggers first to apply buffs/debuffs)
  const pMage = pForm.MAGE;
  const oMage = oForm.MAGE;
  const pMageMatch = doesCardMatchRole(pMage, 'MAGE');
  const oMageMatch = doesCardMatchRole(oMage, 'MAGE');

  let pHeal = 0;
  let oHeal = 0;
  let pShieldGrant = 0;
  let oShieldGrant = 0;
  let pWarriorBuff = 0;
  let oWarriorBuff = 0;
  let pSentinelBuff = 0;
  let oSentinelBuff = 0;
  let enemyGuardStolen = false;
  let playerGuardStolen = false;
  let pWarriorEmpowered = false;
  let oWarriorEmpowered = false;

  const mageEscBonus = escalationActive ? 1 : 0;

  if (pMage.special === 'Heal') {
    pHeal += 2 + mageEscBonus;
  } else if (pMage.special === 'Shield') {
    pSentinelBuff += 2 + mageEscBonus;
    pShieldGrant += 2;
  } else if (pMage.special === 'Drain') {
    pWarriorBuff += 1 + mageEscBonus;
    oWarriorBuff -= 1;
    pHeal += 1;
  } else if (pMage.special === 'Steal') {
    enemyGuardStolen = true;
    pWarriorBuff += 1 + mageEscBonus;
  } else {
    // Double Attack / Pierce / Shadow Empower in Mage slot
    pWarriorEmpowered = true;
    pWarriorBuff += 2 + mageEscBonus;
  }

  if (oMage.special === 'Heal') {
    oHeal += 2 + mageEscBonus;
  } else if (oMage.special === 'Shield') {
    oSentinelBuff += 2 + mageEscBonus;
    oShieldGrant += 2;
  } else if (oMage.special === 'Drain') {
    oWarriorBuff += 1 + mageEscBonus;
    pWarriorBuff -= 1;
    oHeal += 1;
  } else if (oMage.special === 'Steal') {
    playerGuardStolen = true;
    oWarriorBuff += 1 + mageEscBonus;
  } else {
    oWarriorEmpowered = true;
    oWarriorBuff += 2 + mageEscBonus;
  }

  // Apply stance modifiers
  const pStanceAtk = state.playerStance === 'Aggressive' ? 1 : state.playerStance === 'Balanced' ? 1 : 0;
  const pStanceDef = state.playerStance === 'Defensive' ? 1 : 0;

  // 2) WARRIOR vs SENTINEL CLASH
  const pWar = pForm.WARRIOR;
  const oWar = oForm.WARRIOR;
  const pSen = pForm.SENTINEL;
  const oSen = oForm.SENTINEL;

  let pWarAtk =
    getEffectiveCardAtk(pWar) +
    (doesCardMatchRole(pWar, 'WARRIOR') ? 2 : 0) +
    (escalationActive ? 2 : 0) +
    (playerAwakened ? 2 : 0) +
    pStanceAtk +
    pWarriorBuff;
  if (pWarriorEmpowered) pWarAtk += 2;
  if (pWar.special === 'Double Attack') pWarAtk += 2;
  pWarAtk = Math.max(1, pWarAtk);

  let oWarAtk =
    getEffectiveCardAtk(oWar) +
    (doesCardMatchRole(oWar, 'WARRIOR') ? 2 : 0) +
    (escalationActive ? 2 : 0) +
    (opponentAwakened ? 2 : 0) +
    oWarriorBuff;
  if (oWarriorEmpowered) oWarAtk += 2;
  if (oWar.special === 'Double Attack') oWarAtk += 2;
  oWarAtk = Math.max(1, oWarAtk);

  const pSenGuardBonus = !playerGuardStolen && doesCardMatchRole(pSen, 'SENTINEL') ? 2 : 0;
  const oSenGuardBonus = !enemyGuardStolen && doesCardMatchRole(oSen, 'SENTINEL') ? 2 : 0;

  const pSenDef =
    getEffectiveCardDef(pSen) +
    pSenGuardBonus +
    (escalationActive ? 2 : 0) +
    (playerAwakened ? 2 : 0) +
    pStanceDef +
    pSentinelBuff +
    state.playerShield;

  const oSenDef =
    getEffectiveCardDef(oSen) +
    oSenGuardBonus +
    (escalationActive ? 2 : 0) +
    (opponentAwakened ? 2 : 0) +
    oSentinelBuff +
    state.opponentShield;

  const effectiveOSenDef = pWar.special === 'Pierce' ? Math.floor(oSenDef * 0.4) : oSenDef;
  const effectivePSenDef = oWar.special === 'Pierce' ? Math.floor(pSenDef * 0.4) : pSenDef;

  // Damage dealt to Sentinel card HP = max(2, warriorAtk * 2 - effectiveSentinelDef)
  // so tanky cards absorb multiple hits while high-ATK strikes can fell a Sentinel
  const dmgToOppSentinelCard = Math.max(2, pWarAtk * 2 - effectiveOSenDef);
  const dmgToPlayerSentinelCard = Math.max(2, oWarAtk * 2 - effectivePSenDef);

  const oSenAfterHp = Math.max(0, oSen.currentHp - dmgToOppSentinelCard);
  const pSenAfterHp = Math.max(0, pSen.currentHp - dmgToPlayerSentinelCard);

  const oSenFell = oSenAfterHp <= 0;
  const pSenFell = pSenAfterHp <= 0;

  // Core damage from Warrior clash:
  // If Sentinel breaks OR Warrior ATK exceeds Sentinel DEF, deals breakthrough / direct Core hit.
  // Even on clean defense, fierce clash chips 1 Core if Pierce or empowered, else 0.
  const pCoreBreakthrough = oSenFell
    ? Math.max(2, Math.floor(pWarAtk / 2) + 1)
    : pWarAtk > effectiveOSenDef
      ? Math.max(1, Math.min(4, pWarAtk - effectiveOSenDef))
      : pWar.special === 'Pierce' || pWarriorEmpowered
        ? 1
        : 0;

  const oCoreBreakthrough = pSenFell
    ? Math.max(2, Math.floor(oWarAtk / 2) + 1)
    : oWarAtk > effectivePSenDef
      ? Math.max(1, Math.min(4, oWarAtk - effectivePSenDef))
      : oWar.special === 'Pierce' || oWarriorEmpowered
        ? 1
        : 0;

  // Warrior duel bonus clash against enemy Warrior HP
  const pWarTakesDmg = Math.max(2, Math.round(oWarAtk * 1.1) - getEffectiveCardDef(pWar));
  const oWarTakesDmg = Math.max(2, Math.round(pWarAtk * 1.1) - getEffectiveCardDef(oWar));

  const pWarAfterHp = Math.max(0, pWar.currentHp - pWarTakesDmg);
  const oWarAfterHp = Math.max(0, oWar.currentHp - oWarTakesDmg);

  // Mage vs Mage backline pressure & card attrition
  const pMagePower = getEffectiveCardAtk(pMage) + getEffectiveCardDef(pMage) + (pMageMatch ? 2 : 0) + mageEscBonus;
  const oMagePower = getEffectiveCardAtk(oMage) + getEffectiveCardDef(oMage) + (oMageMatch ? 2 : 0) + mageEscBonus;

  const dmgToOppMageCard = Math.max(2, Math.round(pMagePower * 0.7));
  const dmgToPlayerMageCard = Math.max(2, Math.round(oMagePower * 0.7));

  const oMageAfterHp = Math.max(0, oMage.currentHp - dmgToOppMageCard);
  const pMageAfterHp = Math.max(0, pMage.currentHp - dmgToPlayerMageCard);

  const pMageCoreDmg = pMagePower > oMagePower ? 1 : 0;
  const oMageCoreDmg = oMagePower > pMagePower ? 1 : 0;

  const totalCoreDamageToOpponent = pCoreBreakthrough + pMageCoreDmg;
  const totalCoreDamageToPlayer = oCoreBreakthrough + oMageCoreDmg;

  // Overall Clash Score to crown clash winner
  const playerRemainingScore =
    pWarAfterHp + pSenAfterHp + pMageAfterHp + totalCoreDamageToOpponent * 4;
  const opponentRemainingScore =
    oWarAfterHp + oSenAfterHp + oMageAfterHp + totalCoreDamageToPlayer * 4;

  const clashWinner: 'PLAYER' | 'OPPONENT' | 'DRAW' =
    playerRemainingScore > opponentRemainingScore
      ? 'PLAYER'
      : opponentRemainingScore > playerRemainingScore
        ? 'OPPONENT'
        : 'DRAW';

  // Rule: Winner keeps their deployed cards and retains damage taken;
  // loser loses the deployed cards that were defeated.
  const applySurvival = (
    card: ArenaCard,
    rawRemainingHp: number,
    healBonus: number,
    sideWon: boolean,
  ): { updated: ArenaCard; defeated: boolean } => {
    const healedHp = Math.min(card.maxHp, rawRemainingHp + healBonus);
    if (sideWon) {
      // Winner keeps deployed cards with damage retained (clamped >= 1 so winner retains surviving formation)
      const keptHp = Math.max(1, healedHp);
      return {
        updated: { ...card, currentHp: keptHp, defeated: false },
        defeated: false,
      };
    }
    const isDefeated = healedHp <= 0;
    return {
      updated: { ...card, currentHp: Math.max(0, healedHp), defeated: isDefeated },
      defeated: isDefeated,
    };
  };

  const pHealCardBonus = pMage.special === 'Heal' ? 2 : 0;
  const oHealCardBonus = oMage.special === 'Heal' ? 2 : 0;

  const pWarRes = applySurvival(pWar, pWarAfterHp, pHealCardBonus, clashWinner === 'PLAYER');
  const pSenRes = applySurvival(pSen, pSenAfterHp, pHealCardBonus, clashWinner === 'PLAYER');
  const pMageRes = applySurvival(pMage, pMageAfterHp, pHealCardBonus, clashWinner === 'PLAYER');

  const oWarRes = applySurvival(oWar, oWarAfterHp, oHealCardBonus, clashWinner === 'OPPONENT');
  const oSenRes = applySurvival(oSen, oSenAfterHp, oHealCardBonus, clashWinner === 'OPPONENT');
  const oMageRes = applySurvival(oMage, oMageAfterHp, oHealCardBonus, clashWinner === 'OPPONENT');

  const updatedPlayerCards: Record<RoleSlot, ArenaCard> = {
    WARRIOR: pWarRes.updated,
    SENTINEL: pSenRes.updated,
    MAGE: pMageRes.updated,
  };
  const updatedOpponentCards: Record<RoleSlot, ArenaCard> = {
    WARRIOR: oWarRes.updated,
    SENTINEL: oSenRes.updated,
    MAGE: oMageRes.updated,
  };

  const playerDefeatedIds = ROLE_SLOTS.filter((r) => updatedPlayerCards[r].defeated).map(
    (r) => updatedPlayerCards[r].id,
  );
  const opponentDefeatedIds = ROLE_SLOTS.filter((r) => updatedOpponentCards[r].defeated).map(
    (r) => updatedOpponentCards[r].id,
  );

  // Sync card HP & defeated flags back to playerHand & opponentPool
  const nextHand = state.playerHand
    .map((c) => {
      const slotMatch = ROLE_SLOTS.find((r) => updatedPlayerCards[r].id === c.id);
      return slotMatch ? updatedPlayerCards[slotMatch] : c;
    })
    .filter((c) => !c.defeated);

  const nextOppPool = state.opponentPool.map((c) => {
    const slotMatch = ROLE_SLOTS.find((r) => updatedOpponentCards[r].id === c.id);
    return slotMatch ? updatedOpponentCards[slotMatch] : c;
  });

  const nextPlayerHp = Math.min(
    state.playerMaxHp,
    Math.max(0, state.playerHp - totalCoreDamageToPlayer + pHeal),
  );
  const nextOpponentHp = Math.min(
    state.opponentMaxHp,
    Math.max(0, state.opponentHp - totalCoreDamageToOpponent + oHeal),
  );

  const roles: Record<RoleSlot, RoleOutcome> = {
    WARRIOR: {
      role: 'WARRIOR',
      playerCard: updatedPlayerCards.WARRIOR,
      opponentCard: updatedOpponentCards.WARRIOR,
      playerPower: pWarAtk,
      opponentPower: oWarAtk,
      damageToOpponentCard: dmgToOppSentinelCard,
      damageToPlayerCard: dmgToPlayerSentinelCard,
      opponentCardDefeated: oWarRes.defeated,
      playerCardDefeated: pWarRes.defeated,
      coreDamageToOpponent: pCoreBreakthrough,
      coreDamageToPlayer: oCoreBreakthrough,
      effectLabel: pWar.special === 'Pierce' ? 'PIERCE STRIKE' : `${pWarAtk} ATK CLASH`,
    },
    SENTINEL: {
      role: 'SENTINEL',
      playerCard: updatedPlayerCards.SENTINEL,
      opponentCard: updatedOpponentCards.SENTINEL,
      playerPower: pSenDef,
      opponentPower: oSenDef,
      damageToOpponentCard: dmgToOppSentinelCard,
      damageToPlayerCard: dmgToPlayerSentinelCard,
      opponentCardDefeated: oSenRes.defeated,
      playerCardDefeated: pSenRes.defeated,
      coreDamageToOpponent: 0,
      coreDamageToPlayer: 0,
      effectLabel: enemyGuardStolen
        ? 'GUARD SIPHONED'
        : pSenFell
          ? 'WARD SHATTERED'
          : `${pSenDef} GUARD`,
    },
    MAGE: {
      role: 'MAGE',
      playerCard: updatedPlayerCards.MAGE,
      opponentCard: updatedOpponentCards.MAGE,
      playerPower: pMagePower,
      opponentPower: oMagePower,
      damageToOpponentCard: dmgToOppMageCard,
      damageToPlayerCard: dmgToPlayerMageCard,
      opponentCardDefeated: oMageRes.defeated,
      playerCardDefeated: pMageRes.defeated,
      coreDamageToOpponent: pMageCoreDmg,
      coreDamageToPlayer: oMageCoreDmg,
      effectLabel:
        pMage.special === 'Heal'
          ? `+${pHeal} HEAL`
          : pMage.special === 'Steal'
            ? 'STEAL GUARD'
            : pWarriorEmpowered
              ? '2x EMPOWER'
              : `${pMage.special.toUpperCase()}`,
    },
  };

  const newlyLost = ROLE_SLOTS.filter((r) => updatedPlayerCards[r].defeated).map(
    (r) => updatedPlayerCards[r],
  );
  const deployedList = [
    updatedPlayerCards.WARRIOR,
    updatedPlayerCards.SENTINEL,
    updatedPlayerCards.MAGE,
  ];
  const mergedPlayed = [...state.playedCards];
  for (const card of deployedList) {
    if (!mergedPlayed.some((p) => p.id === card.id)) {
      mergedPlayed.push(card);
    }
  }

  const nextBestDmg =
    totalCoreDamageToOpponent >= state.bestMatchDamage
      ? totalCoreDamageToOpponent
      : state.bestMatchDamage;
  const nextBestCard =
    totalCoreDamageToOpponent >= state.bestMatchDamage
      ? updatedPlayerCards.WARRIOR
      : state.bestMatchCard;

  const line1 = `${pWar.name} (${pWarAtk} ATK) vs ${oSen.name} (${effectiveOSenDef} DEF) -> -${totalCoreDamageToOpponent} CORE HP`;
  const line2 =
    clashWinner === 'PLAYER'
      ? `Formation WON! Cards preserved with damage · @Vex dealt -${totalCoreDamageToPlayer} Core.`
      : clashWinner === 'OPPONENT'
        ? `Formation LOST${playerDefeatedIds.length > 0 ? ` (${playerDefeatedIds.length} lost)` : ''}! @Vex deals -${totalCoreDamageToPlayer} Core.`
        : `Deadlocked Clash! Both Core HPs clash evenly.`;

  const summary: ClashSummary = {
    turn: state.turn,
    playerFormation: updatedPlayerCards,
    opponentFormation: updatedOpponentCards,
    roles,
    clashWinner,
    totalCoreDamageToOpponent,
    totalCoreDamageToPlayer,
    playerHeal: pHeal,
    opponentHeal: oHeal,
    playerShieldGranted: pShieldGrant,
    opponentShieldGranted: oShieldGrant,
    warriorEmpowered: pWarriorEmpowered,
    enemyShieldStolen: enemyGuardStolen,
    escalationActive,
    playerAwakened,
    opponentAwakened,
    playerDefeatedIds,
    opponentDefeatedIds,
    logLines: [line1, line2],
  };

  return {
    ...state,
    phase: 'CLASH_RESOLVE',
    playerHp: nextPlayerHp,
    opponentHp: nextOpponentHp,
    playerShield: pShieldGrant,
    opponentShield: oShieldGrant,
    playerHand: nextHand,
    opponentPool: nextOppPool.filter((c) => !c.defeated),
    playerSlots: createEmptySlots(),
    lastClash: summary,
    combatLog: [line1, line2],
    totalDamageDealt: state.totalDamageDealt + totalCoreDamageToOpponent,
    totalDamageTaken: state.totalDamageTaken + totalCoreDamageToPlayer,
    bestMatchCard: nextBestCard,
    bestMatchDamage: nextBestDmg,
    lostCards: [...state.lostCards, ...newlyLost],
    playedCards: mergedPlayed,
  };
}

export function advanceAfterClash(
  state: ColiseumDuelState,
  opts?: { shadowMonarchLevel?: number },
): ColiseumDuelState {
  if (state.phase !== 'CLASH_RESOLVE') return state;

  const koReached = state.playerHp <= 0 || state.opponentHp <= 0;
  const maxTurnsReached = state.turn >= state.maxTurns;
  const insufficientCards = state.playerHand.length + state.playerReserve.length < 3;

  if (koReached || maxTurnsReached || insufficientCards) {
    const playerWon =
      state.opponentHp <= 0 ||
      (state.playerHp > 0 && !insufficientCards && state.playerHp >= state.opponentHp);

    const coresReward = playerWon ? 60 : 12;
    const xpReward = playerWon ? 45 : 15;
    const defeatedFoe =
      state.lastClash?.opponentFormation.WARRIOR ?? state.opponentPool[0]!;
    const extractionChancePct = calculateShadowExtractionChance({
      upsetBonus: true,
      shadowMonarchLevel: opts?.shadowMonarchLevel ?? 0,
      turn: state.turn,
    });

    const extractedShadow: ShadowCard | null = playerWon
      ? {
          id: `shadow-${defeatedFoe.id}-${state.turn}`,
          name: `Shadow ${defeatedFoe.name}`,
          rarity: 'SHADOW',
          cost: 3,
          power: `ATK ${defeatedFoe.atk + 10}`,
          atk: defeatedFoe.atk + 2,
          def: defeatedFoe.def + 1,
          hp: defeatedFoe.maxHp + 4,
          special: defeatedFoe.special,
          penaltyTag: 'FROZEN -20%',
          equipped: false,
        }
      : null;

    return {
      ...state,
      phase: 'DUEL_END',
      winner: playerWon ? 'PLAYER' : 'OPPONENT',
      coresReward,
      xpReward,
      extractionChancePct,
      extractedShadow,
      combatLog: [
        playerWon
          ? `VICTORY · @SungJin defeated B-Rank @Vex! +${coresReward} Cores`
          : `DEFEAT · @Vex broke the formation. +${xpReward} XP`,
        playerWon
          ? `Shadow Extraction (${extractionChancePct}% rate) ready: ${defeatedFoe.name}`
          : 'Retreat & reinforce your Shadow Arsenal.',
      ],
    };
  }

  // Replenish surviving player hand back up to 6 cards from reserve pool
  const needed = Math.max(0, 6 - state.playerHand.length);
  const drawn = state.playerReserve.slice(0, needed);
  const nextReserve = state.playerReserve.slice(needed);
  const nextHand = [...state.playerHand, ...drawn];
  const nextTurn = state.turn + 1;

  return {
    ...state,
    turn: nextTurn,
    phase: 'PLANNING',
    playerHand: nextHand,
    playerReserve: nextReserve,
    playerSlots: createEmptySlots(),
    selectedHandCardId: null,
    pendingPlayerFormation: null,
    pendingOpponentFormation: null,
    combatLog: [
      nextTurn === 3
        ? `TURN 3 ESCALATION · WARRIOR +2 ATK · MAGE +1 BUFF · SENTINEL +2 DEF`
        : `Turn ${nextTurn}/${state.maxTurns} — Assign 3 cards into WARRIOR, SENTINEL & MAGE.`,
      state.playerHp <= 3
        ? `AWAKENING ACTIVE! +2 ATK / +2 DEF surge on @SungJin.`
        : state.lastClash?.logLines[0] ?? 'Choose your hidden formation.',
    ],
  };
}

export function triggerAriseShatter(state: ColiseumDuelState): ColiseumDuelState {
  if (state.phase !== 'DUEL_END' || state.winner !== 'PLAYER') return state;
  return {
    ...state,
    phase: 'ARISE_SHATTER',
    combatLog: [
      `ARISE (${state.extractionChancePct}%) · The Astral Coliseum fractures into void shards...`,
      `Binding defeated essence into a Shadow Vessel...`,
    ],
  };
}

export function completeAriseExtraction(state: ColiseumDuelState): ColiseumDuelState {
  if (state.phase !== 'ARISE_SHATTER') return state;
  return {
    ...state,
    phase: 'ARISE_EXTRACTED',
    combatLog: [
      `SHADOW EXTRACTED · ${state.extractedShadow?.name ?? 'Shadow Vassal'} bound!`,
      `System Penalty Applied: FROZEN -20%`,
    ],
  };
}

export function getPlayerSkillMonarchLevel(player: Pick<PlayerState, 'equippedSkillIds' | 'skillLevels'>): number {
  const isEquipped = (player.equippedSkillIds ?? []).includes('shadow-monarch');
  return isEquipped ? player.skillLevels?.['shadow-monarch'] ?? 1 : 0;
}
