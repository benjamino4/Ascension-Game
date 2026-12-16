import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BLACK_HOLE_VORTEX_STREAMS,
  CARD_FOIL_CATALOG,
  INITIAL_PLAYER_STATE,
  MAX_DECK_SLOTS,
  MAX_MAIN_SKILL_SLOTS,
  PASSIVE_SKILLS_CATALOG,
  SYSTEM_PARTICLES,
  advanceScenarioDay,
  applyColiseumOutcome,
  equipPassiveSkill,
  extractAndEquipShadow,
  getActiveDockTab,
  getCappedDevicePixelRatio,
  getNormalizedDeckSlots,
  getShadowSlotOccupied,
  getSkillUpgradeCost,
  initTelegramMiniApp,
  lockArenaStance,
  openQuickPack,
  revealHiddenRule,
  sacrificeDeckCard,
  toggleDeckCardSlot,
  unequipPassiveSkill,
  unlockOrEquipFoil,
  unsealObsidianPack,
  upgradePassiveSkill,
  type TelegramWebApp,
} from './gameState';

test('INITIAL_PLAYER_STATE starts as E-Rank mortal with 5 deck slots and frozen shadow card', () => {
  assert.equal(INITIAL_PLAYER_STATE.rank, 'E');
  assert.equal(INITIAL_PLAYER_STATE.level, 1);
  assert.equal(INITIAL_PLAYER_STATE.atk, 14);
  assert.equal(INITIAL_PLAYER_STATE.def, 11);
  assert.equal(MAX_DECK_SLOTS, 5);
  assert.deepEqual(INITIAL_PLAYER_STATE.deckSlots, ['c1', 'c2', 'c3', null, null]);
  assert.equal(INITIAL_PLAYER_STATE.deck[0]?.penaltyTag, 'FROZEN -20%');
  assert.equal(SYSTEM_PARTICLES.length, 6);
  assert.equal(BLACK_HOLE_VORTEX_STREAMS.length, 22);
  assert.match(BLACK_HOLE_VORTEX_STREAMS[0]!.d, /^M [\d.]+ [\d.]+ C .*, 200 220$/);
  assert.match(BLACK_HOLE_VORTEX_STREAMS[0]!.ribbonPath, /^M .* Z$/);
  assert.equal(getCappedDevicePixelRatio(3, 2), 1);
  assert.equal(getCappedDevicePixelRatio(2), 1);
});

test('initTelegramMiniApp invokes Telegram WebApp lock methods', () => {
  const calls: string[] = [];
  const mockTg: TelegramWebApp = {
    ready: () => calls.push('ready'),
    expand: () => calls.push('expand'),
    disableVerticalSwipes: () => calls.push('disableVerticalSwipes'),
    setHeaderColor: (c) => calls.push(`header:${c}`),
    setBackgroundColor: (c) => calls.push(`bg:${c}`),
    initDataUnsafe: { user: { username: 'Dokja' } },
  };
  const name = initTelegramMiniApp(mockTg);
  assert.equal(name, '@Dokja');
  assert.deepEqual(calls, [
    'ready',
    'expand',
    'disableVerticalSwipes',
    'header:#080516',
    'bg:#080516',
  ]);
});

test('revealHiddenRule spends 1 insight once and reveals rule', () => {
  const revealed = revealHiddenRule(INITIAL_PLAYER_STATE);
  assert.equal(revealed.insight, 1);
  assert.equal(revealed.hiddenRuleRevealed, true);
  assert.equal(revealHiddenRule(revealed).insight, 1);
});

test('advanceScenarioDay & lockArenaStance update cores, streak, and XP', () => {
  const day4 = advanceScenarioDay(INITIAL_PLAYER_STATE);
  assert.equal(day4.scenarioDay, 4);
  assert.equal(day4.cores, 135);
  assert.equal(day4.streak, 4);

  const afterStance = lockArenaStance({ ...INITIAL_PLAYER_STATE, xp: 90 }, 'Defensive');
  assert.equal(afterStance.selectedStance, 'Defensive');
  assert.equal(afterStance.cores, 155);
  assert.equal(afterStance.level, 2);
  assert.equal(afterStance.xp, 10);
  assert.match(afterStance.lastDuelResult ?? '', /Defensive Stance/);
});

test('applyColiseumOutcome & extractAndEquipShadow update deck slots and progression', () => {
  const won = applyColiseumOutcome(INITIAL_PLAYER_STATE, {
    won: true,
    coresDelta: 60,
    xpDelta: 45,
    fromScenario: true,
  });
  assert.equal(won.cores, 180);
  assert.equal(won.scenarioDay, 4);
  assert.equal(won.streak, 4);

  const extracted = extractAndEquipShadow(won, {
    id: 'shadow-vex-1',
    name: 'Shadow Blood-Fang Cerberus',
    rarity: 'SHADOW',
    cost: 3,
    power: 'ATK 15',
    atk: 7,
    def: 3,
    special: 'Pierce',
    penaltyTag: 'FROZEN -20%',
    equipped: false,
  });
  assert.equal(extracted.deck[0]?.id, 'shadow-vex-1');
  assert.equal(extracted.deck[0]?.equipped, true);
  assert.equal(extracted.deckSlots[0], 'shadow-vex-1');
  assert.equal(extracted.deck.filter((c) => c.equipped).length, 3);
});

test('5-slot Deck Arsenal equip, unequip, shadow replacement, and last-card guard', () => {
  const packState = openQuickPack(INITIAL_PLAYER_STATE, 40);
  assert.equal(packState.cores, 80);
  assert.equal(packState.insight, 3);

  // Equip c4 into open slot 4 (index 3)
  const eq4 = toggleDeckCardSlot(INITIAL_PLAYER_STATE, 'c4');
  assert.equal(eq4.action, 'equipped');
  assert.equal(eq4.slotIndex, 3);
  assert.equal(eq4.nextState.deckSlots[3], 'c4');
  assert.equal(eq4.nextState.deck.find((c) => c.id === 'c4')?.equipped, true);

  // Unequip c4
  const unEq4 = toggleDeckCardSlot(eq4.nextState, 'c4');
  assert.equal(unEq4.action, 'unequipped');
  assert.equal(unEq4.slotIndex, 3);
  assert.equal(unEq4.nextState.deckSlots[3], null);
  assert.equal(unEq4.nextState.deck.find((c) => c.id === 'c4')?.equipped, false);

  // Shadow replacement detection & swap
  const withReserveShadow = {
    ...INITIAL_PLAYER_STATE,
    deck: [
      ...INITIAL_PLAYER_STATE.deck,
      {
        id: 'c6-shadow',
        name: 'Shadow Tank',
        rarity: 'SHADOW' as const,
        cost: 4,
        power: 'DEF 14',
        atk: 5,
        def: 6,
        special: 'Shield' as const,
        penaltyTag: 'FROZEN -20%',
        equipped: false,
      },
    ],
  };
  assert.equal(getShadowSlotOccupied(withReserveShadow, 'c6-shadow'), true);
  const replacedShadow = toggleDeckCardSlot(withReserveShadow, 'c6-shadow');
  assert.equal(replacedShadow.action, 'replaced');
  assert.equal(replacedShadow.slotIndex, 0);
  assert.equal(replacedShadow.nextState.deckSlots[0], 'c6-shadow');

  // Cannot unequip final remaining card
  const singleSlotState = {
    ...INITIAL_PLAYER_STATE,
    deckSlots: ['c1', null, null, null, null],
  };
  const blocked = toggleDeckCardSlot(singleSlotState, 'c1');
  assert.equal(blocked.action, 'blocked');
  assert.deepEqual(getNormalizedDeckSlots(blocked.nextState), ['c1', null, null, null, null]);
});

test('getActiveDockTab maps floating windows to bottom dock tabs', () => {
  assert.equal(getActiveDockTab(null), 'base');
  assert.equal(getActiveDockTab({ type: 'arena' }), 'arena');
  assert.equal(getActiveDockTab({ type: 'coliseum' }), 'arena');
  assert.equal(getActiveDockTab({ type: 'deck' }), 'deck');
  assert.equal(getActiveDockTab({ type: 'status' }), 'profile');
  assert.equal(getActiveDockTab({ type: 'scenario' }), 'base');
});

test('sacrificeDeckCard consumes card into Cores and updates deckSlots', () => {
  const { nextState, sacrificed, coresGained } = sacrificeDeckCard(
    INITIAL_PLAYER_STATE,
    INITIAL_PLAYER_STATE.deck[0]!.id,
  );
  assert.equal(sacrificed?.rarity, 'SHADOW');
  assert.equal(coresGained, 35);
  assert.equal(nextState.cores, INITIAL_PLAYER_STATE.cores + 35);
  assert.equal(nextState.deck.length, INITIAL_PLAYER_STATE.deck.length - 1);
  assert.equal(nextState.deckSlots.includes('c1'), false);
  assert.ok(nextState.deck.some((c) => c.equipped));
});

test('premium holo foils start locked and unlockOrEquipFoil enforces Core cost', () => {
  assert.deepEqual(INITIAL_PLAYER_STATE.unlockedFoils, ['none']);
  assert.equal(INITIAL_PLAYER_STATE.equippedFoil, 'none');
  assert.equal(CARD_FOIL_CATALOG.filter((f) => f.premium).length, 4);

  const blocked = unlockOrEquipFoil(INITIAL_PLAYER_STATE, 'oil-slick');
  assert.equal(blocked.unlockedNow, false);
  assert.equal(blocked.nextState.equippedFoil, 'none');

  const unlocked = unlockOrEquipFoil(INITIAL_PLAYER_STATE, 'foil');
  assert.equal(unlocked.unlockedNow, true);
  assert.equal(unlocked.nextState.cores, INITIAL_PLAYER_STATE.cores - 60);
  assert.equal(unlocked.nextState.equippedFoil, 'foil');
  assert.ok(unlocked.nextState.unlockedFoils.includes('foil'));
});

test('unsealObsidianPack drops 2 cards, unlocks foil, converts duplicates, and respects Collector Focus', () => {
  const poor = unsealObsidianPack({ ...INITIAL_PLAYER_STATE, cores: 20 });
  assert.equal(poor.opened, null);
  assert.ok(poor.error);

  // Pack #1 drops Mythic + Shadow + unlocks Prism Foil
  const p1 = unsealObsidianPack(INITIAL_PLAYER_STATE);
  assert.ok(p1.opened);
  assert.equal(p1.opened.cards.length, 2);
  assert.equal(p1.opened.cards[0].card.rarity, 'MYTHIC');
  assert.equal(p1.opened.cards[1].card.rarity, 'SHADOW');
  assert.equal(p1.opened.unlockedFoil?.id, 'foil');
  assert.equal(p1.nextState.cores, 80);
  assert.equal(p1.nextState.insight, 3);
  assert.equal(p1.nextState.deck.length, INITIAL_PLAYER_STATE.deck.length + 2);
  assert.ok(p1.nextState.unlockedFoils.includes('foil'));

  // Pack #2 drops Rare + duplicate Common (Steel Fang Wolf -> +15 Cores base)
  const p2 = unsealObsidianPack(p1.nextState);
  assert.ok(p2.opened);
  assert.equal(p2.opened.cards[0].card.rarity, 'RARE');
  assert.equal(p2.opened.cards[1].card.rarity, 'COMMON');
  assert.equal(p2.opened.cards[1].isDuplicate, true);
  assert.equal(p2.opened.cards[1].duplicateCores, 15);
  assert.equal(p2.nextState.cores, 80 - 40 + 15);

  // Collector's Focus boosts duplicate conversion by +25% (15 -> 19)
  const withCollector = {
    ...p1.nextState,
    equippedSkillIds: ['collectors-focus', 'prophets-eye'],
  };
  const p2Boosted = unsealObsidianPack(withCollector);
  assert.equal(p2Boosted.opened?.cards[1].duplicateCores, 19);
});

test('Passive Skills Hub enforces 2 main slots, swap picker, unequip, and Core upgrade scaling', () => {
  assert.equal(PASSIVE_SKILLS_CATALOG.length, 8);
  assert.equal(MAX_MAIN_SKILL_SLOTS, 2);
  assert.deepEqual(INITIAL_PLAYER_STATE.equippedSkillIds, ['shadow-affinity', 'prophets-eye']);

  // Slots full triggers slots_full until replaceSlotIdx supplied
  const fullAttempt = equipPassiveSkill(INITIAL_PLAYER_STATE, 'blade-resonance');
  assert.equal(fullAttempt.action, 'slots_full');

  const swapped = equipPassiveSkill(INITIAL_PLAYER_STATE, 'blade-resonance', 1);
  assert.equal(swapped.action, 'swapped');
  assert.deepEqual(swapped.nextState.equippedSkillIds, ['shadow-affinity', 'blade-resonance']);

  // Unequip & re-equip into open slot
  const unequipped = unequipPassiveSkill(swapped.nextState, 'blade-resonance');
  assert.equal(unequipped.removed, true);
  assert.deepEqual(unequipped.nextState.equippedSkillIds, ['shadow-affinity']);

  const equippedOpen = equipPassiveSkill(unequipped.nextState, 'aegis-ward');
  assert.equal(equippedOpen.action, 'equipped');
  assert.deepEqual(equippedOpen.nextState.equippedSkillIds, ['shadow-affinity', 'aegis-ward']);

  // Upgrade cost scales 30 -> 50 -> ...
  assert.equal(getSkillUpgradeCost('shadow-affinity', 1), 30);
  assert.equal(getSkillUpgradeCost('shadow-affinity', 2), 50);

  const upg1 = upgradePassiveSkill(INITIAL_PLAYER_STATE, 'shadow-affinity');
  assert.equal(upg1.upgraded, true);
  assert.equal(upg1.newLevel, 2);
  assert.equal(upg1.cost, 30);
  assert.equal(upg1.nextState.cores, INITIAL_PLAYER_STATE.cores - 30);
  assert.equal(upg1.nextState.skillLevels['shadow-affinity'], 2);
});

