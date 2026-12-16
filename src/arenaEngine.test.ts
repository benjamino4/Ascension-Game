import assert from 'node:assert/strict';
import test from 'node:test';
import {
  advanceAfterClash,
  assignCardToRole,
  buildPlayerArenaHand,
  calculateShadowExtractionChance,
  canEndPhase,
  completeAriseExtraction,
  createInitialColiseumState,
  endPlanningPhase,
  resolveFormationClash,
  triggerAriseShatter,
  unassignRoleSlot,
} from './arenaEngine';
import { INITIAL_DECK } from './gameState';

test('buildPlayerArenaHand provides 6 cards with balanced WARRIOR, SENTINEL, and MAGE coverage', () => {
  const hand = buildPlayerArenaHand(INITIAL_DECK);
  assert.equal(hand.length, 6);
  assert.ok(hand.some((c) => c.special === 'Double Attack' || c.special === 'Pierce'));
  assert.ok(hand.some((c) => c.special === 'Shield'));
  assert.ok(
    hand.some((c) => c.special === 'Drain' || c.special === 'Heal' || c.special === 'Steal'),
  );
  for (const card of hand) {
    assert.ok(card.maxHp > 0);
    assert.equal(card.currentHp, card.maxHp);
  }
});

test('hidden 3-slot assignment requires all 3 sockets before END PHASE is enabled and supports unassign', () => {
  let state = createInitialColiseumState('Balanced', INITIAL_DECK, { shadowMonarchLevel: 2 });
  assert.equal(state.playerHp, 12);
  assert.equal(state.opponentHp, 12);
  assert.equal(state.maxTurns, 4);
  assert.equal(state.phase, 'PLANNING');
  assert.equal(canEndPhase(state), false);

  const wCard = state.playerHand.find((c) => c.special === 'Double Attack' || c.special === 'Pierce')!;
  const sCard = state.playerHand.find((c) => c.special === 'Shield')!;
  const mCard = state.playerHand.find(
    (c) => c.special === 'Drain' || c.special === 'Heal' || c.special === 'Steal',
  )!;

  state = assignCardToRole(state, wCard.id, 'WARRIOR');
  assert.equal(state.playerSlots.WARRIOR?.id, wCard.id);
  assert.equal(canEndPhase(state), false);

  // Unassign and re-assign
  state = unassignRoleSlot(state, 'WARRIOR');
  assert.equal(state.playerSlots.WARRIOR, null);
  state = assignCardToRole(state, wCard.id, 'WARRIOR');
  state = assignCardToRole(state, sCard.id, 'SENTINEL');
  assert.equal(canEndPhase(state), false);

  state = assignCardToRole(state, mCard.id, 'MAGE');
  assert.equal(canEndPhase(state), true);

  const locked = endPlanningPhase(state);
  assert.equal(locked.phase, 'REVEAL');
  assert.ok(locked.pendingPlayerFormation);
  assert.ok(locked.pendingOpponentFormation);
});

test('simultaneous 3-role clash resolves Mage, Warrior vs Sentinel, retains winner damage, and advances turn', () => {
  let state = createInitialColiseumState('Aggressive', INITIAL_DECK);
  const timedOut = endPlanningPhase(state, { allowAutoFill: true });
  assert.equal(timedOut.phase, 'REVEAL');

  const clashed = resolveFormationClash(timedOut);
  assert.equal(clashed.phase, 'CLASH_RESOLVE');
  assert.ok(clashed.lastClash);
  assert.ok(clashed.lastClash.roles.WARRIOR.damageToOpponentCard >= 2);
  assert.ok(clashed.lastClash.roles.SENTINEL.playerPower > 0);
  assert.ok(clashed.lastClash.roles.MAGE.effectLabel.length > 0);

  if (clashed.lastClash.clashWinner === 'PLAYER') {
    const keptWar = clashed.lastClash.playerFormation.WARRIOR;
    assert.ok(keptWar.currentHp >= 1);
    assert.ok(keptWar.currentHp < keptWar.maxHp);
  }

  const next = advanceAfterClash(clashed);
  assert.equal(next.turn, 2);
  assert.equal(next.phase, 'PLANNING');
  assert.ok(next.playerHand.length >= 3);
});

test('Turn 3 escalation, Awakening <= 3 Core HP, 4-turn finish, and ARISE extraction work cleanly', () => {
  let state = createInitialColiseumState('Aggressive', INITIAL_DECK, { shadowMonarchLevel: 1 });
  state = { ...state, turn: 3, playerHp: 3, opponentHp: 2 };
  state = endPlanningPhase(state, { allowAutoFill: true });
  const clashed = resolveFormationClash(state);
  assert.equal(clashed.lastClash?.escalationActive, true);
  assert.equal(clashed.lastClash?.playerAwakened, true);
  assert.equal(clashed.lastClash?.opponentAwakened, true);

  // Force clean KO/end
  const ended = advanceAfterClash(
    { ...clashed, opponentHp: 0, playerHp: 5 },
    { shadowMonarchLevel: 2 },
  );
  assert.equal(ended.phase, 'DUEL_END');
  assert.equal(ended.winner, 'PLAYER');
  assert.ok(ended.extractedShadow);
  assert.equal(ended.extractedShadow.rarity, 'SHADOW');
  assert.equal(ended.extractedShadow.penaltyTag, 'FROZEN -20%');

  const shatter = triggerAriseShatter(ended);
  assert.equal(shatter.phase, 'ARISE_SHATTER');
  const extracted = completeAriseExtraction(shatter);
  assert.equal(extracted.phase, 'ARISE_EXTRACTED');
});

test('Shadow extraction chance honors upset multiplier and Shadow Monarch skill bonus', () => {
  const baseRate = calculateShadowExtractionChance({ upsetBonus: false, shadowMonarchLevel: 0, turn: 1 });
  const upsetRate = calculateShadowExtractionChance({ upsetBonus: true, shadowMonarchLevel: 0, turn: 1 });
  const monarchRate = calculateShadowExtractionChance({ upsetBonus: true, shadowMonarchLevel: 3, turn: 1 });
  assert.equal(baseRate, 12);
  assert.equal(upsetRate, 18);
  assert.equal(monarchRate, 33);
});
