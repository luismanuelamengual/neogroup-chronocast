import {
  ACTIONS_PER_PHASE,
  ALLY_SLOTS,
  MAX_SACRIFICES_PER_PHASE,
  PHASE_LIMIT,
  PREY_DAMAGE
} from '@/app/(protected)/(engine)/data/rules'
import { ActiveAbility, CardDefinition } from '@/app/(protected)/(engine)/models/CardDefinition'
import { Element } from '@/app/(protected)/(engine)/models/Element'
import { FailReason, MatchEvent } from '@/app/(protected)/(engine)/models/MatchEvent'
import { CardInstance, MatchState, Unit } from '@/app/(protected)/(engine)/models/MatchState'
import { PlannedAction, Timeline, WAIT } from '@/app/(protected)/(engine)/models/PlannedAction'
import { opponentOf, PLAYER_IDS, PlayerId } from '@/app/(protected)/(engine)/models/PlayerId'
import { SlotRef } from '@/app/(protected)/(engine)/models/SlotRef'
import { Speed, SPEEDS } from '@/app/(protected)/(engine)/models/Speed'
import { isQuickWeapon, isRangedWeapon } from '@/app/(protected)/(engine)/models/Subtype'
import { TargetKind } from '@/app/(protected)/(engine)/models/TargetKind'
import { cardCost } from '@/app/(protected)/(engine)/utils/boons'
import { MatchEngine } from '@/app/(protected)/(engine)/utils/engine'
import { startPhase } from '@/app/(protected)/(engine)/utils/phases'
import { getCard } from '@/app/(protected)/(engine)/utils/registry'

/** One moment of the resolution, for the battle screen to animate: what happened and how the board ended up. */
export interface ResolutionFrame {
  /** The step (0 to 5), or -1 for the end of the phase and the start of the next one. */
  step: number
  speed: Speed | null
  events: MatchEvent[]
  state: MatchState
}

export interface ResolveOptions {
  /** Also return a snapshot after each speed bracket (and after the end of the phase). */
  frames?: boolean
  /**
   * Keep resolving the remaining steps after a hero falls instead of ending the
   * match there. The projection uses it: a hero that falls in the plan may well
   * survive the real resolution (the rival can heal, block or kill first), so
   * the actions after it must still be checked (Chronos, targets...).
   */
  playThrough?: boolean
}

/**
 * Resolves a phase (docs/PLAN.md, section 2): the 6 steps in order and, within
 * each step, the actions of both players from the fastest to the slowest.
 * Actions of the same speed are simultaneous (their damage lands together).
 * After each step a fallen hero ends the match (a draw if both fell). When
 * nobody fell, the next phase starts. Pure: returns a new state.
 */
export function resolvePhase(
  state: MatchState,
  timelines: Record<PlayerId, Timeline>,
  options: ResolveOptions = {}
): { state: MatchState; events: MatchEvent[]; frames: ResolutionFrame[] } {
  if (state.status !== 'planning') {
    throw new Error('The match is not waiting for timelines')
  }

  const next = structuredClone(state)
  const engine = new MatchEngine(next)
  const frames: ResolutionFrame[] = []
  let framed = 0

  const frame = (step: number, speed: Speed | null) => {
    if (options.frames && engine.events.length > framed) {
      frames.push({ step, speed, events: engine.events.slice(framed), state: structuredClone(next) })
      framed = engine.events.length
    }
  }

  for (const id of PLAYER_IDS) {
    const idle = (timelines[id] ?? []).every((action) => action.kind === 'wait')

    next.players[id].idlePhases = idle ? next.players[id].idlePhases + 1 : 0
  }

  for (let step = 0; step < ACTIONS_PER_PHASE; step++) {
    next.step = step
    engine.emit({ type: 'step', step })

    const entries = PLAYER_IDS.map((player) => ({ player, action: timelines[player]?.[step] ?? WAIT }))
      .filter(({ action }) => action.kind !== 'wait')
      .map((entry) => ({ ...entry, speed: actionSpeed(engine, entry.player, entry.action) }))

    for (const speed of SPEEDS) {
      const group = entries.filter((entry) => entry.speed === speed)

      if (group.length === 0) {
        continue
      }

      engine.takeSnapshot()

      for (const { player, action } of group) {
        engine.emit({ type: 'action', player, step, action, speed })

        if (engine.player(player).hero.fallen) {
          engine.emit({ type: 'fail', player, step, reason: 'heroFallen' })
          continue
        }

        const reason = performAction(engine, player, action)

        if (reason) {
          engine.emit({ type: 'fail', player, step, reason })
        }
      }

      engine.flush()
      engine.clearSnapshot()
      frame(step, speed)
    }

    if (!options.playThrough && engine.checkVictory()) {
      break
    }
  }

  if (next.status !== 'finished') {
    engine.discardScheduled()

    for (const id of PLAYER_IDS) {
      engine.dispatch(id, 'onPhaseEnd')
    }

    // The allies doomed this phase die now.
    for (const id of PLAYER_IDS) {
      for (const unit of engine.allies(id)) {
        if (unit.doomed) {
          engine.destroy(unit.uid)
        }
      }
    }

    engine.flush()
    engine.checkVictory()
  }

  if (next.status !== 'finished') {
    if (next.phase >= PHASE_LIMIT) {
      const a = next.players.a.hero.health
      const b = next.players.b.hero.health

      engine.finish(a === b ? null : a > b ? 'a' : 'b', 'phaseLimit')
    } else {
      startPhase(engine)
    }
  }

  next.step = -1
  frame(-1, null)

  return { state: next, events: engine.events, frames }
}

/** The speed an action resolves at. */
export function actionSpeed(engine: MatchEngine, player: PlayerId, action: PlannedAction): Speed {
  switch (action.kind) {
    case 'sacrifice':
    case 'move':
      return 'instant'

    case 'play': {
      const card = findPlayable(engine, player, action.cardUid)

      if (!card) {
        return 'normal'
      }

      const definition = getCard(card.cardId)

      return definition.speed ?? (definition.type === 'trap' ? 'instant' : 'normal')
    }

    case 'allyAttack': {
      const found = engine.findUnit(action.allyUid)

      return found && engine.hasKeyword(found.unit, 'quick') ? 'fast' : 'normal'
    }

    case 'heroAttack': {
      const weapon = engine.player(player).hero.weapon
      const definition = weapon && getCard(weapon.card.cardId)

      return definition?.speed || (definition && isQuickWeapon(definition) ? 'fast' : 'normal')
    }

    case 'heroAbility':
      return getCard(engine.player(player).hero.cardId).ability?.speed ?? 'normal'

    case 'allyAbility': {
      const found = engine.findUnit(action.allyUid)

      return (found && getCard(found.unit.cardId).ability?.speed) || 'normal'
    }

    case 'artifactAbility': {
      const artifact = abilityCard(engine, player, action.artifactUid)

      return (artifact && getCard(artifact.cardId).ability?.speed) || 'normal'
    }

    default:
      return 'normal'
  }
}

/** A card the player can play: in the hand, or in the discard pile with `resurge`. */
function findPlayable(engine: MatchEngine, player: PlayerId, uid: number): CardInstance | null {
  const side = engine.player(player)
  const inHand = side.hand.find((card) => card.uid === uid)

  if (inHand) {
    return inHand
  }

  const inDiscard = side.discard.find((card) => card.uid === uid)

  return inDiscard && getCard(inDiscard.cardId).keywords?.includes('resurge') ? inDiscard : null
}

function removeCard(engine: MatchEngine, player: PlayerId, uid: number): void {
  const side = engine.player(player)

  side.hand = side.hand.filter((card) => card.uid !== uid)
  side.discard = side.discard.filter((card) => card.uid !== uid)
}

/** Whether the chosen targets fit what the card asks for (checked when it resolves). */
function validTargets(engine: MatchEngine, player: PlayerId, kinds: TargetKind[], targets: SlotRef[]): boolean {
  return kinds.every((kind, index) => {
    const target = targets[index]

    if (!target || (target.slot !== 'hero' && (target.slot < 0 || target.slot >= ALLY_SLOTS))) {
      return false
    }

    const enemy = target.player !== player
    const unit = engine.targetUnit(target)
    const hidden = unit
      ? engine.hasKeyword(unit, 'stealth')
      : target.slot === 'hero' && enemy && engine.isHeroHidden(target.player)

    switch (kind) {
      case 'enemySlot':
        return enemy && !hidden
      case 'enemyAlly':
        return enemy && !!unit && !hidden
      case 'friendlyAlly':
        return !enemy && !!unit
      case 'anyAlly':
        return !!unit && !(enemy && hidden)
      case 'friendlySlot':
        return !enemy
      case 'enemyGear':
        return enemy && target.slot === 'hero' && !!engine.attachedAt(target)
      case 'enemyAttachment':
        return enemy && !hidden && !!engine.attachedAt(target)
      case 'enemyArtifact':
        return enemy && target.slot === 'hero' && !!engine.supportCard(target.player, target.attached)
      case 'friendlyArtifact':
        return (
          !enemy && target.slot === 'hero' && engine.supportCard(target.player, target.attached)?.kind === 'artifact'
        )
    }
  })
}

/** Runs one action. Returns why it failed, or null. */
function performAction(engine: MatchEngine, player: PlayerId, action: PlannedAction): FailReason | null {
  switch (action.kind) {
    case 'wait':
      return null
    case 'sacrifice':
      return sacrifice(engine, player, action.cardUid)
    case 'play':
      return play(engine, player, action.cardUid, action.slot, action.targets ?? [])
    case 'allyAttack':
      return allyAttack(engine, player, action.allyUid, action.target)
    case 'heroAttack':
      return heroAttack(engine, player, action.target)
    case 'heroAbility':
      return heroAbility(engine, player, action.targets ?? [], action.cardId)
    case 'allyAbility':
      return allyAbility(engine, player, action.allyUid, action.targets ?? [])
    case 'artifactAbility':
      return artifactAbility(engine, player, action.artifactUid, action.targets ?? [])
    case 'move':
      return move(engine, player, action.allyUid, action.toSlot)
  }
}

function sacrifice(engine: MatchEngine, player: PlayerId, uid: number): FailReason | null {
  const side = engine.player(player)

  if (side.sacrificesThisPhase >= MAX_SACRIFICES_PER_PHASE) {
    return 'sacrificeLimit'
  }

  const card = side.hand.find((candidate) => candidate.uid === uid)

  if (!card) {
    return 'noCard'
  }

  // The card turned into Chronos leaves the match: it doesn't go to the discard pile.
  side.hand = side.hand.filter((candidate) => candidate.uid !== uid)
  side.sacrificesThisPhase++
  side.chronosCapacity++
  side.chronos++
  engine.emit({ type: 'sacrifice', player, cardId: card.cardId, capacity: side.chronosCapacity })

  return null
}

/** Plays a card of the hand (or the discard pile, with `resurge`); then the cards in play of its side react to it. */
function play(
  engine: MatchEngine,
  player: PlayerId,
  uid: number,
  slot: number | undefined,
  targets: SlotRef[]
): FailReason | null {
  const card = findPlayable(engine, player, uid)
  const reason = playCard(engine, player, uid, slot, targets)

  if (!reason && card) {
    engine.ownerPlayed(player, card)
  }

  return reason
}

function playCard(
  engine: MatchEngine,
  player: PlayerId,
  uid: number,
  slot: number | undefined,
  targets: SlotRef[]
): FailReason | null {
  const side = engine.player(player)
  const card = findPlayable(engine, player, uid)

  if (!card) {
    return 'noCard'
  }

  const definition: CardDefinition = getCard(card.cardId)
  const cost = cardCost(engine.state, player, definition)

  if (side.chronos < cost) {
    return 'notEnoughChronos'
  }

  // Consume X: the discard pile must have them (the card itself is not there yet).
  if ((definition.consume ?? 0) > side.discard.filter((candidate) => candidate.uid !== uid).length) {
    return 'notEnoughDiscard'
  }

  const pay = () => {
    removeCard(engine, player, uid)
    side.chronos -= cost
    engine.emit({ type: 'play', player, cardId: definition.id })
    engine.consume(player, definition.consume ?? 0)
  }

  switch (definition.type) {
    case 'ally': {
      if (engine.freeSlots(player).length === 0) {
        return 'slotsFull'
      }

      pay()
      engine.summon(player, card, slot)

      return null
    }

    case 'ability':

    case 'item': {
      if (!validTargets(engine, player, definition.targets ?? [], targets)) {
        return 'invalidTarget'
      }

      pay()

      if (definition.type === 'ability' && engine.triggerTrap(opponentOf(player), 'enemyAbility')) {
        side.discard.push(card)

        return 'cancelled'
      }

      definition.onPlay?.(engine.context(player, card, targets, undefined, { spell: definition.subtype === 'spell' }))
      side.discard.push(card)

      return null
    }

    case 'weapon': {
      pay()

      if (side.hero.weapon) {
        side.discard.push(side.hero.weapon.card)
      }

      side.hero.weapon = { card, attack: definition.attack ?? 0, durability: definition.durability ?? 1 }
      engine.emit({ type: 'attach', player, cardId: definition.id })
      definition.onPlay?.(engine.context(player, card, targets))

      return null
    }

    case 'armor': {
      pay()

      if (side.hero.armor) {
        side.discard.push(side.hero.armor.card)
      }

      side.hero.armor = { card, reduction: definition.armor ?? 0, durability: definition.durability ?? 1 }
      engine.emit({ type: 'attach', player, cardId: definition.id })
      definition.onPlay?.(engine.context(player, card, targets))

      return null
    }

    case 'location': {
      pay()

      if (side.location) {
        side.discard.push(side.location)
      }

      side.location = card
      engine.emit({ type: 'location', player, cardId: definition.id })
      definition.onPlay?.(engine.context(player, card, targets))

      return null
    }

    case 'attachment': {
      // On the hero: no target, it just goes behind it.
      if (definition.onHero) {
        const hero = engine.player(player).hero

        pay()
        hero.attachments = [...(hero.attachments ?? []), { uid: card.uid, cardId: card.cardId, owner: player }]
        engine.emit({ type: 'attach', player, cardId: definition.id, target: { player, slot: 'hero' } })
        definition.onPlay?.(engine.context(player, card, targets))

        return null
      }

      const target = targets[0]
      const host = target ? engine.targetUnit(target) : null

      if (!host || !validTargets(engine, player, definition.targets ?? ['friendlyAlly'], targets)) {
        return 'invalidTarget'
      }

      // A ward on the ally keeps the rival's attachments away.
      if (
        target.player !== player &&
        (host.attachments ?? []).some((attachment) => getCard(attachment.cardId).wardsAttachments)
      ) {
        return 'invalidTarget'
      }

      pay()
      host.attachments = [...(host.attachments ?? []), { uid: card.uid, cardId: card.cardId, owner: player }]

      if (definition.attack || definition.health) {
        engine.buff(host.uid, definition.attack ?? 0, definition.health ?? 0)
      }

      for (const keyword of definition.keywords ?? []) {
        if (!host.keywords.includes(keyword)) {
          host.keywords.push(keyword)
        }

        host.shield ||= keyword === 'shield'
      }

      host.thorns += definition.thorns ?? 0
      engine.emit({ type: 'attach', player, cardId: definition.id, target })
      definition.onPlay?.(engine.context(player, card, targets))
      engine.ownerAttached(player, card, host)

      return null
    }

    case 'artifact': {
      if (engine.freeSupport(player) <= 0) {
        return 'supportFull'
      }

      pay()
      side.artifacts.push({ uid: card.uid, cardId: card.cardId, charges: definition.charges })
      engine.emit({ type: 'artifact', player, cardId: definition.id })
      definition.onPlay?.(engine.context(player, card, targets))

      return null
    }

    case 'trap': {
      if (engine.freeSupport(player) <= 0) {
        return 'supportFull'
      }

      pay()
      side.traps.push(card)
      engine.emit({ type: 'trapSet', player })

      return null
    }

    default:
      return 'noCard'
  }
}

interface Striker {
  ref: SlotRef
  amount: number
  /** The attacking ally (null: the hero). */
  unitUid: number | null
  ranged: boolean
  flying: boolean
  poison: boolean
  lifesteal: boolean
  cleave: boolean
  /** Of the attacking ally or the hero's weapon (none: physical). */
  element?: Element
}

/**
 * An attack against a slot of the rival. Aimed at the hero, a guardian takes
 * it (not a ranged attack, which flies over it). An empty slot (the ally moved away or died) is a miss. Allies don't
 * strike back, except those with `retaliate` against a melee attack; thorns
 * hurt the attacker either way. A hero with a weapon equipped always has retaliate.
 */
function strike(engine: MatchEngine, striker: Striker, target: SlotRef): void {
  const enemy = target.player

  // A hidden hero can't be attacked (not even through its guardian).
  if (target.slot === 'hero' && engine.isHeroHidden(enemy)) {
    engine.emit({ type: 'miss', attacker: striker.ref, target })

    return
  }

  const guardian = target.slot === 'hero' && !striker.ranged ? engine.guardianOf(enemy) : null
  const aimed: SlotRef = guardian == null ? target : { player: enemy, slot: guardian }
  const source = {
    player: striker.ref.player,
    poison: striker.poison,
    lifesteal: striker.lifesteal,
    element: striker.element,
    attack: true,
    attackerUid: striker.unitUid
  }
  const hitAttacker = (amount: number, defenderUid: number | null, element?: Element) =>
    striker.unitUid == null
      ? engine.damageHero(striker.ref.player, amount, {
          player: enemy,
          element,
          attack: true,
          attackerUid: defenderUid
        })
      : engine.damageUnit(striker.unitUid, amount, { player: enemy, element, attack: true, attackerUid: defenderUid })
  const bonus = engine.attackBonus(striker.ref, aimed)

  if (aimed.slot === 'hero') {
    engine.emit({ type: 'attack', attacker: striker.ref, target: aimed })
    engine.damageHero(enemy, striker.amount + bonus, source)

    // A hero with a weapon has retaliate: it strikes back at melee attackers with its weapon's attack,
    // which wears the weapon down by 1 (as an attack does), unless the weapon says otherwise.
    const weapon = engine.player(enemy).hero.weapon

    if (!striker.ranged && weapon) {
      const definition = getCard(weapon.card.cardId)

      hitAttacker(weapon.attack, null, definition.element)

      if (!definition.effortlessRetaliate) {
        engine.wearWeapon(enemy, 1)
      }
    }

    return
  }

  const unit = engine.targetUnit(aimed)

  if (
    !unit ||
    engine.hasKeyword(unit, 'stealth') ||
    (engine.hasKeyword(unit, 'flying') && !striker.flying && !striker.ranged)
  ) {
    engine.emit({ type: 'miss', attacker: striker.ref, target: aimed })

    return
  }

  // A Prey takes more from the ranged attacks of the one who marked it, and from its hunting cards.
  const prey = engine.isPreyOf(unit, striker.ref.player)
    ? (striker.ranged ? PREY_DAMAGE : 0) + engine.preyBonus(striker.ref.player)
    : 0

  engine.emit({ type: 'attack', attacker: striker.ref, target: aimed })
  engine.damageUnit(unit.uid, striker.amount + bonus + prey, source)

  if (!striker.ranged && engine.hasKeyword(unit, 'retaliate')) {
    hitAttacker(engine.attackOf(unit), unit.uid, getCard(unit.cardId).element)
  }

  if (unit.thorns > 0 && engine.hasKeyword(unit, 'thorns')) {
    hitAttacker(unit.thorns, unit.uid, getCard(unit.cardId).thornsElement)
  }

  if (striker.cleave) {
    for (const slot of [aimed.slot - 1, aimed.slot + 1]) {
      engine.damage({ player: enemy, slot }, striker.amount, source)
    }
  }
}

/** Whether an ally can act: from the phase after it entered (with `charge`, from the next step). */
function isReady(engine: MatchEngine, unit: Unit): boolean {
  const state = engine.state

  return (
    unit.enteredPhase < state.phase ||
    (engine.hasKeyword(unit, 'charge') && unit.enteredPhase === state.phase && unit.enteredStep < state.step)
  )
}

function allyAttack(engine: MatchEngine, player: PlayerId, uid: number, target: SlotRef): FailReason | null {
  const found = engine.findUnit(uid)

  if (!found || found.player !== player) {
    return 'noUnit'
  }

  const { unit, slot } = found

  if (engine.isStunned(unit)) {
    return engine.isFrozen(unit) ? 'frozen' : 'stunned'
  }

  if (!isReady(engine, unit)) {
    return 'notReady'
  }

  if (engine.isRestrained(unit, 'disarms')) {
    return 'cantAttack'
  }

  if (unit.abilityUsedThisPhase && !getCard(unit.cardId).ability?.keepsAttack) {
    return 'exhausted'
  }

  if (unit.attacksThisPhase >= (engine.hasKeyword(unit, 'frenzy') ? 2 : 1)) {
    return 'alreadyAttacked'
  }

  if (target.player === player) {
    return 'invalidTarget'
  }

  unit.attacksThisPhase++

  if (engine.triggerTrap(target.player, 'enemyAttack', { player, slot })) {
    return 'cancelled'
  }

  // The trap may have killed or stunned it.
  if (unit.health <= 0 || engine.isStunned(unit) || !engine.findUnit(uid)) {
    return 'cancelled'
  }

  // Attacking reveals it, unless its stealth comes from a veil that still lasts (Vex's Ghost Protocol).
  if (!engine.isVeiled(unit) && !getCard(unit.cardId).persistentStealth) {
    unit.keywords = unit.keywords.filter((keyword) => keyword !== 'stealth')
  }

  unit.hasAttacked = true

  for (const attachment of unit.attachments ?? []) {
    getCard(attachment.cardId).onHostAttack?.(engine.context(attachment.owner ?? player, attachment), unit)
  }

  getCard(unit.cardId).onAttack?.(engine.context(player, unit), target)
  strike(
    engine,
    {
      ref: { player, slot },
      amount: engine.attackOf(unit),
      unitUid: unit.uid,
      ranged: engine.hasKeyword(unit, 'ranged'),
      flying: engine.hasKeyword(unit, 'flying'),
      poison: engine.hasKeyword(unit, 'poison'),
      lifesteal: engine.hasKeyword(unit, 'lifesteal'),
      cleave: engine.hasKeyword(unit, 'cleave'),
      // An attachment can change the element of its ally's attacks.
      element:
        (unit.attachments ?? []).map((attachment) => getCard(attachment.cardId).attackElement).find(Boolean) ??
        getCard(unit.cardId).element
    },
    target
  )

  return null
}

function heroAttack(engine: MatchEngine, player: PlayerId, target: SlotRef): FailReason | null {
  const hero = engine.player(player).hero

  if (!hero.weapon) {
    return 'noWeapon'
  }

  if (engine.isFrozen(hero)) {
    return 'frozen'
  }

  if (hero.attackedThisPhase) {
    return 'alreadyAttacked'
  }

  if (target.player === player) {
    return 'invalidTarget'
  }

  const weapon = hero.weapon
  const definition = getCard(weapon.card.cardId)
  const keywords = definition.keywords ?? []

  hero.attackedThisPhase = true
  definition.onAttack?.(engine.context(player, weapon.card), target)
  strike(
    engine,
    {
      ref: { player, slot: 'hero' },
      amount: weapon.attack,
      unitUid: null,
      ranged: keywords.includes('ranged') || isRangedWeapon(definition),
      flying: keywords.includes('flying'),
      poison: keywords.includes('poison'),
      lifesteal: keywords.includes('lifesteal'),
      cleave: keywords.includes('cleave'),
      element: definition.element
    },
    target
  )

  weapon.durability--

  if (weapon.durability <= 0) {
    engine.player(player).discard.push(weapon.card)
    hero.weapon = null
  }

  return null
}

function heroAbility(engine: MatchEngine, player: PlayerId, targets: SlotRef[], choice?: string): FailReason | null {
  const side = engine.player(player)
  const ability = getCard(side.hero.cardId).ability

  if (!ability) {
    return 'noAbility'
  }

  if (side.hero.abilityUsedThisPhase) {
    return 'abilityUsed'
  }

  if (engine.isFrozen(side.hero)) {
    return 'frozen'
  }

  // A hero's ability is paid with energy.
  if ((side.energy ?? 0) < ability.cost) {
    return 'notEnoughEnergy'
  }

  if (!validTargets(engine, player, ability.targets ?? [], targets)) {
    return 'invalidTarget'
  }

  const ctx = engine.context(player, side.hero, targets, choice, { spell: ability.spell })
  const blocked =
    (ability.choice && choice == null ? 'noChoice' : null) ??
    consumeShort(engine, player, ability) ??
    ability.canActivate?.(ctx) ??
    null

  if (blocked) {
    return blocked
  }

  engine.gainEnergy(player, -ability.cost, false)
  engine.consume(player, ability.consume ?? 0)
  side.hero.abilityUsedThisPhase = true

  if (engine.triggerTrap(opponentOf(player), 'enemyAbility')) {
    return 'cancelled'
  }

  ability.activate(ctx)

  return null
}

function allyAbility(engine: MatchEngine, player: PlayerId, uid: number, targets: SlotRef[]): FailReason | null {
  const found = engine.findUnit(uid)

  if (!found || found.player !== player) {
    return 'noUnit'
  }

  const { unit } = found
  const ability = getCard(unit.cardId).ability
  const side = engine.player(player)

  if (!ability) {
    return 'noAbility'
  }

  if (engine.isStunned(unit)) {
    return engine.isFrozen(unit) ? 'frozen' : 'stunned'
  }

  if (!isReady(engine, unit)) {
    return 'notReady'
  }

  if (engine.isRestrained(unit, 'silences')) {
    return 'silenced'
  }

  if (unit.abilityUsedThisPhase) {
    return 'abilityUsed'
  }

  if (unit.attacksThisPhase > 0 && !ability.keepsAttack) {
    return 'exhausted'
  }

  const energy = ability.resource === 'energy'

  if (energy ? (side.energy ?? 0) < ability.cost : side.chronos < ability.cost) {
    return energy ? 'notEnoughEnergy' : 'notEnoughChronos'
  }

  if (!validTargets(engine, player, ability.targets ?? [], targets) || !filterAllows(engine, ability, targets)) {
    return 'invalidTarget'
  }

  const ctx = engine.context(player, unit, targets)
  const blocked =
    consumeShort(engine, player, ability) ??
    heroCostShort(engine, player, ability) ??
    ability.canActivate?.(ctx) ??
    null

  if (blocked) {
    return blocked
  }

  payAbility(engine, player, ability)
  unit.abilityUsedThisPhase = true

  if (engine.triggerTrap(opponentOf(player), 'enemyAbility')) {
    return 'cancelled'
  }

  ability.activate(ctx)

  return null
}

/** A card in play whose ability the player can use like an artifact's: an artifact, or the hero's weapon or armor. */
function abilityCard(engine: MatchEngine, player: PlayerId, uid: number): CardInstance | undefined {
  const side = engine.player(player)

  return (
    side.artifacts.find((card) => card.uid === uid) ??
    [side.hero.weapon?.card, side.hero.armor?.card].find((card) => card?.uid === uid)
  )
}

/**
 * The ability of an artifact in play: once per phase, paid with Chronos (or
 * energy with `resource: 'energy'`). Artifacts can't be stunned or silenced,
 * and an enemy trap can cancel it like any other ability.
 */
function artifactAbility(engine: MatchEngine, player: PlayerId, uid: number, targets: SlotRef[]): FailReason | null {
  const side = engine.player(player)
  const artifact = abilityCard(engine, player, uid)

  if (!artifact) {
    return 'noCard'
  }

  const ability = getCard(artifact.cardId).ability

  if (!ability) {
    return 'noAbility'
  }

  if (artifact.abilityUsedThisPhase) {
    return 'abilityUsed'
  }

  if (engine.isDisabled(artifact)) {
    return 'disabled'
  }

  const energy = ability.resource === 'energy'

  if (energy ? (side.energy ?? 0) < ability.cost : side.chronos < ability.cost) {
    return energy ? 'notEnoughEnergy' : 'notEnoughChronos'
  }

  if (!validTargets(engine, player, ability.targets ?? [], targets) || !filterAllows(engine, ability, targets)) {
    return 'invalidTarget'
  }

  const ctx = engine.context(player, artifact, targets)
  const blocked =
    consumeShort(engine, player, ability) ??
    heroCostShort(engine, player, ability) ??
    ability.canActivate?.(ctx) ??
    null

  if (blocked) {
    return blocked
  }

  payAbility(engine, player, ability)
  artifact.abilityUsedThisPhase = true

  // Spend Use: the use goes even when an enemy trap cancels it (it is part of the cost).
  const spendUse = () => {
    if (ability.spendsUse) {
      engine.spendCharge(player, artifact.uid)
    }
  }

  if (engine.triggerTrap(opponentOf(player), 'enemyAbility')) {
    spendUse()

    return 'cancelled'
  }

  ability.activate(ctx)
  spendUse()

  return null
}

/**
 * Pays the cost of an ally's or an artifact's ability (already checked): its Chronos or energy, the cards it
 * banishes (Consume X) and the damage to its owner's hero (`heroCost`).
 */
function payAbility(engine: MatchEngine, player: PlayerId, ability: ActiveAbility): void {
  if (ability.resource === 'energy') {
    engine.gainEnergy(player, -ability.cost, false)
  } else {
    engine.player(player).chronos -= ability.cost
  }

  engine.consume(player, ability.consume ?? 0)

  if (ability.heroCost) {
    engine.damageHero(player, ability.heroCost, { player, element: 'shadow' })
  }
}

/** 'notEnoughHealth' when the damage an ability asks of its owner's hero (`heroCost`) would kill it. */
function heroCostShort(engine: MatchEngine, player: PlayerId, ability: ActiveAbility): FailReason | null {
  return (ability.heroCost ?? 0) > 0 && engine.player(player).hero.health <= (ability.heroCost ?? 0)
    ? 'notEnoughHealth'
    : null
}

/** The allies an ability aims at pass its `allyFilter` (targets that are not allies don't care). */
function filterAllows(engine: MatchEngine, ability: ActiveAbility, targets: SlotRef[]): boolean {
  if (!ability.allyFilter) {
    return true
  }

  return targets.every((target) => {
    const unit = target.slot === 'hero' ? null : engine.targetUnit(target)

    return !unit || ability.allyFilter!(unit)
  })
}

/** 'notEnoughDiscard' when an ability with Consume X finds fewer than X cards in the discard pile. */
function consumeShort(engine: MatchEngine, player: PlayerId, ability: ActiveAbility): FailReason | null {
  return (ability.consume ?? 0) > engine.player(player).discard.length ? 'notEnoughDiscard' : null
}

function move(engine: MatchEngine, player: PlayerId, uid: number, toSlot: number): FailReason | null {
  const found = engine.findUnit(uid)

  if (!found || found.player !== player) {
    return 'noUnit'
  }

  if (engine.isStunned(found.unit)) {
    return 'stunned'
  }

  if (engine.isPrey(found.unit)) {
    return 'prey'
  }

  if (engine.moveSlots(uid).length === 0) {
    return 'noMoveSlot'
  }

  return engine.moveAlly(uid, toSlot) ? null : 'invalidTarget'
}
