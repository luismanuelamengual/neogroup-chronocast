import { ALLY_SLOTS } from '@/app/(protected)/(engine)/data/rules'
import { ActiveAbility, CardDefinition } from '@/app/(protected)/(engine)/models/CardDefinition'
import { MatchState, Unit } from '@/app/(protected)/(engine)/models/MatchState'
import { opponentOf, PlayerId } from '@/app/(protected)/(engine)/models/PlayerId'
import { SlotRef } from '@/app/(protected)/(engine)/models/SlotRef'
import { isRangedWeapon } from '@/app/(protected)/(engine)/models/Subtype'
import { TargetKind } from '@/app/(protected)/(engine)/models/TargetKind'
import { attachedOptions } from '@/app/(protected)/(engine)/utils/attachedTargets'
import { MatchEngine } from '@/app/(protected)/(engine)/utils/engine'
import { getCard } from '@/app/(protected)/(engine)/utils/registry'

const SLOTS = Array.from({ length: ALLY_SLOTS }, (_, slot) => slot)

function hidden(unit: Unit | null): boolean {
  return !!unit && unit.keywords.includes('stealth')
}

/** A hero hidden by its ability: the rival can't attack it nor target it. */
function heroHidden(state: MatchState, player: PlayerId): boolean {
  const veil = state.players[player].hero.veil

  return !!veil && veil.untilPhase >= state.phase
}

/** The same place of the board (whatever attached card each one points to). */
export function sameRef(a: SlotRef, b: SlotRef): boolean {
  return a.player === b.player && a.slot === b.slot
}

/**
 * The slots that fit a target kind of a card (the engine checks them again
 * when the action resolves). For the kinds that aim at an attached card there
 * is one ref per card (with its `attached`), so a slot can show up more than once.
 */
export function refsFor(state: MatchState, player: PlayerId, kind: TargetKind): SlotRef[] {
  const enemy = opponentOf(player)
  const enemyAllies = state.players[enemy].allies
  const ownAllies = state.players[player].allies

  switch (kind) {
    case 'enemySlot':
      return [
        ...(heroHidden(state, enemy) ? [] : [{ player: enemy, slot: 'hero' } as SlotRef]),
        ...SLOTS.filter((slot) => !hidden(enemyAllies[slot])).map((slot) => ({ player: enemy, slot }))
      ]
    case 'enemyAlly':
      return SLOTS.filter((slot) => enemyAllies[slot] && !hidden(enemyAllies[slot])).map((slot) => ({
        player: enemy,
        slot
      }))
    case 'friendlyAlly':
      return SLOTS.filter((slot) => ownAllies[slot]).map((slot) => ({ player, slot }))
    case 'anyAlly':
      return [...refsFor(state, player, 'enemyAlly'), ...refsFor(state, player, 'friendlyAlly')]
    case 'friendlySlot':
      return SLOTS.map((slot) => ({ player, slot }))
    case 'enemyGear':
    case 'enemyAttachment':
    case 'enemyArtifact':
    case 'friendlyArtifact':
      return attachedOptions(state, player, kind).map((option) => option.ref)
  }
}

/** The targets of an ability for a target kind: `refsFor`, keeping only the allies its `allyFilter` takes. */
export function abilityRefs(state: MatchState, player: PlayerId, ability: ActiveAbility, kind: TargetKind): SlotRef[] {
  const refs = refsFor(state, player, kind)
  const filter = ability.allyFilter

  if (!filter) {
    return refs
  }

  return refs.filter((ref) => {
    const unit = typeof ref.slot === 'number' ? state.players[ref.player].allies[ref.slot] : null

    return !unit || filter(unit)
  })
}

/**
 * Whether the attacks of an ally of `player` (`uid`; null: its hero, with its
 * weapon) reach flying allies: as the engine checks when they land, only a
 * striker that flies too or that is ranged (a bow...) can hit one.
 */
export function reachesFlyers(state: MatchState, player: PlayerId, uid: number | null): boolean {
  if (uid == null) {
    const weapon = state.players[player].hero.weapon

    if (!weapon) {
      return false
    }

    const definition = getCard(weapon.card.cardId)
    const keywords = definition.keywords ?? []

    return keywords.includes('ranged') || keywords.includes('flying') || isRangedWeapon(definition)
  }

  const unit = state.players[player].allies.find((candidate) => candidate?.uid === uid)

  if (!unit) {
    return true
  }

  const engine = new MatchEngine(state)

  return engine.hasKeyword(unit, 'ranged') || engine.hasKeyword(unit, 'flying')
}

/** The enemy slots whose ally flies out of reach of an attack of `uid` (null: the hero): the attack would miss it. */
export function unreachableRefs(state: MatchState, player: PlayerId, uid: number | null): SlotRef[] {
  if (reachesFlyers(state, player, uid)) {
    return []
  }

  const enemy = opponentOf(player)
  const engine = new MatchEngine(state)

  return SLOTS.filter((slot) => {
    const unit = state.players[enemy].allies[slot]

    return !!unit && !hidden(unit) && engine.hasKeyword(unit, 'flying')
  }).map((slot) => ({ player: enemy, slot }))
}

/**
 * Where an attack can be aimed: the enemy hero or any enemy slot (an empty one
 * too: its ally may move there; a flier's too, though the attack would miss it
 * unless it moves away: see `unreachableRefs`).
 */
export function attackRefs(state: MatchState, player: PlayerId): SlotRef[] {
  return refsFor(state, player, 'enemySlot')
}

/** Where an ally can move: an empty slot, or the slot of a neighbor (of anyone with `agile`) to swap places. */
export function moveRefs(state: MatchState, player: PlayerId, uid: number): SlotRef[] {
  const allies = state.players[player].allies
  const from = allies.findIndex((unit) => unit?.uid === uid)

  if (from < 0) {
    return []
  }

  const agile = allies[from]!.keywords.includes('agile')

  return SLOTS.filter((slot) => slot !== from && (!allies[slot] || agile || Math.abs(slot - from) === 1)).map(
    (slot) => ({ player, slot })
  )
}

/** The free slots where an ally card can be summoned. */
export function summonRefs(state: MatchState, player: PlayerId): SlotRef[] {
  return SLOTS.filter((slot) => !state.players[player].allies[slot]).map((slot) => ({ player, slot }))
}

/** What a card needs to be programmed: a slot (allies), targets (some abilities and items) or nothing. */
export function cardNeeds(card: CardDefinition): 'slot' | 'targets' | 'nothing' {
  if (card.type === 'ally') {
    return 'slot'
  }

  return (card.targets?.length ?? 0) > 0 ? 'targets' : 'nothing'
}

/** The definition of the hero of a side. */
export function heroCard(state: MatchState, player: PlayerId): CardDefinition {
  return getCard(state.players[player].hero.cardId)
}

/** The ability of one of the player's artifacts in play (or of its hero's weapon or armor), if it has one. */
export function artifactAbility(state: MatchState, player: PlayerId, uid: number): ActiveAbility | undefined {
  const { artifacts, hero } = state.players[player]
  const artifact =
    (artifacts ?? []).find((candidate) => candidate.uid === uid) ??
    [hero.weapon?.card, hero.armor?.card].find((candidate) => candidate?.uid === uid)

  return artifact ? getCard(artifact.cardId).ability : undefined
}

/** The ability of one of the player's allies on the board, if it has one. */
export function allyAbility(state: MatchState, player: PlayerId, uid: number): ActiveAbility | undefined {
  const unit = state.players[player].allies.find((candidate) => candidate?.uid === uid)

  return unit ? getCard(unit.cardId).ability : undefined
}
