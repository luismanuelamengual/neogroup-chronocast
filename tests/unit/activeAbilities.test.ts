import { describe, expect, it } from 'vitest'
import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { cardScore } from '@/app/(protected)/(cards)/utils/score/cardScore'
import { planTimeline } from '@/app/(protected)/(engine)/ai/planTimeline'
import { damage } from '@/app/(protected)/(engine)/effects'
import { ActiveAbility, CardDefinition } from '@/app/(protected)/(engine)/models/CardDefinition'
import { MatchEvent } from '@/app/(protected)/(engine)/models/MatchEvent'
import { CardInstance, MatchState } from '@/app/(protected)/(engine)/models/MatchState'
import { emptyTimeline, PlannedAction, Timeline } from '@/app/(protected)/(engine)/models/PlannedAction'
import { PlayerId } from '@/app/(protected)/(engine)/models/PlayerId'
import { SlotRef } from '@/app/(protected)/(engine)/models/SlotRef'
import { registerCards } from '@/app/(protected)/(engine)/utils/registry'
import { resolvePhase } from '@/app/(protected)/(engine)/utils/resolvePhase'
import { place, testMatch, timeline } from '@/tests/support/testCards'

const HERO_B: SlotRef = { player: 'b', slot: 'hero' }
const base = { faction: 'neutral', restriction: {}, rarity: 'common', text: '', art: { subject: 'test' } } as const
const zap = (amount: number, extra: Partial<ActiveAbility> = {}): ActiveAbility => ({
  name: 'Zap',
  text: `Deal ${amount} damage to an enemy slot.`,
  cost: 1,
  targets: ['enemySlot'],
  activate(ctx) {
    damage(ctx, ctx.targets[0], amount)
  },
  ...extra
})
const ally = (id: string, attack: number, ability: ActiveAbility): CardDefinition =>
  defineCard({ ...base, id, type: 'ally', name: id, cost: 1, attack, health: 20, ability })
const CARDS = [
  // Only when its owner has 3 or more Chronos left (it refuses otherwise).
  ally(
    'aa-picky',
    2,
    zap(4, { canActivate: (ctx) => (ctx.engine.player(ctx.owner).chronos >= 3 ? null : 'invalidTarget') })
  ),
  // Only at enemy allies with 5 or less attack.
  ally('aa-filtered', 2, zap(4, { targets: ['enemyAlly'], allyFilter: (unit) => unit.attack <= 5 })),
  ally('aa-nimble', 3, zap(4, { keepsAttack: true })),
  ally('aa-pact', 2, zap(6, { cost: 0, heroCost: 5 })),
  defineCard({ ...base, id: 'aa-brute', type: 'ally', name: 'aa-brute', cost: 1, attack: 8, health: 30 }),
  defineCard({ ...base, id: 'aa-mouse', type: 'ally', name: 'aa-mouse', cost: 1, attack: 2, health: 30 }),
  defineCard({
    ...base,
    id: 'aa-cannon',
    type: 'artifact',
    name: 'aa-cannon',
    cost: 1,
    charges: 2,
    ability: zap(5, { resource: 'energy', spendsUse: true })
  }),
  defineCard({
    ...base,
    id: 'aa-battery',
    type: 'artifact',
    name: 'aa-battery',
    cost: 1,
    ability: zap(5, { resource: 'energy', cost: 2 })
  })
]

registerCards(CARDS)

function run(state: MatchState, a: Timeline = emptyTimeline(), b: Timeline = emptyTimeline()) {
  return resolvePhase(state, { a, b })
}

function fails(events: MatchEvent[]) {
  return events.flatMap((event) => (event.type === 'fail' ? [`${event.player}:${event.step}:${event.reason}`] : []))
}

function rich(): MatchState {
  const state = testMatch()

  state.players.a.chronos = 10
  state.players.b.chronos = 10

  return state
}

function artifact(state: MatchState, player: PlayerId, cardId: string, charges?: number): CardInstance {
  const card: CardInstance = { uid: state.nextUid++, cardId, charges }

  state.players[player].artifacts.push(card)

  return card
}

describe('active abilities: engine', () => {
  it("checks an ally ability's canActivate before paying", () => {
    const state = rich()
    const picky = place(state, 'a', 'aa-picky', 0)

    state.players.a.chronos = 2

    const { state: next, events } = run(state, timeline({ kind: 'allyAbility', allyUid: picky.uid, targets: [HERO_B] }))

    expect(fails(events)).toEqual(['a:0:invalidTarget'])
    expect(next.players.b.hero.health).toBe(50)
  })

  it("refuses an ally ability's target that its allyFilter leaves out", () => {
    const state = rich()
    const filtered = place(state, 'a', 'aa-filtered', 0)

    place(state, 'b', 'aa-brute', 0)
    place(state, 'b', 'aa-mouse', 1)

    const brute = run(
      state,
      timeline({ kind: 'allyAbility', allyUid: filtered.uid, targets: [{ player: 'b', slot: 0 }] })
    )
    const mouse = run(
      state,
      timeline({ kind: 'allyAbility', allyUid: filtered.uid, targets: [{ player: 'b', slot: 1 }] })
    )

    expect(fails(brute.events)).toEqual(['a:0:invalidTarget'])
    expect(fails(mouse.events)).toEqual([])
    expect(mouse.state.players.b.allies[1]!.health).toBe(26)
  })

  it('an ability with keepsAttack lets the ally attack in the same phase, in any order', () => {
    for (const abilityFirst of [true, false]) {
      const state = rich()
      const nimble = place(state, 'a', 'aa-nimble', 0)
      const ability: PlannedAction = { kind: 'allyAbility', allyUid: nimble.uid, targets: [HERO_B] }
      const attack: PlannedAction = { kind: 'allyAttack', allyUid: nimble.uid, target: HERO_B }
      const { state: next, events } = run(state, abilityFirst ? timeline(ability, attack) : timeline(attack, ability))

      expect(fails(events)).toEqual([])
      expect(next.players.b.hero.health).toBe(50 - 4 - 3)
    }
  })

  it('an ability without keepsAttack still spends the attack', () => {
    const state = rich()
    const picky = place(state, 'a', 'aa-picky', 0)
    const { events } = run(
      state,
      timeline(
        { kind: 'allyAbility', allyUid: picky.uid, targets: [HERO_B] },
        { kind: 'allyAttack', allyUid: picky.uid, target: HERO_B }
      )
    )

    expect(fails(events)).toEqual(['a:1:exhausted'])
  })

  it('heroCost hurts its own hero, and it is refused when it would kill it', () => {
    const state = rich()
    const pact = place(state, 'a', 'aa-pact', 0)
    const action: PlannedAction = { kind: 'allyAbility', allyUid: pact.uid, targets: [HERO_B] }
    const { state: next, events } = run(state, timeline(action))

    expect(fails(events)).toEqual([])
    expect(next.players.a.hero.health).toBe(45)
    expect(next.players.b.hero.health).toBe(44)

    const weak = rich()
    const weakPact = place(weak, 'a', 'aa-pact', 0)

    weak.players.a.hero.health = 5

    const refused = run(weak, timeline({ kind: 'allyAbility', allyUid: weakPact.uid, targets: [HERO_B] }))

    expect(fails(refused.events)).toEqual(['a:0:notEnoughHealth'])
    expect(refused.state.players.a.hero.health).toBe(5)
  })

  it('spendsUse spends a use of the artifact each time, and it is discarded at 0', () => {
    let state = rich()
    const cannon = artifact(state, 'a', 'aa-cannon', 2)
    const use = timeline({ kind: 'artifactAbility', artifactUid: cannon.uid, targets: [HERO_B] })

    state.players.a.energy = 5
    state = run(state, use).state

    expect(state.players.a.artifacts.find((card) => card.uid === cannon.uid)?.charges).toBe(1)

    state = run(state, use).state

    expect(state.players.a.artifacts.some((card) => card.uid === cannon.uid)).toBe(false)
    expect(state.players.a.discard.some((card) => card.uid === cannon.uid)).toBe(true)
    expect(state.players.b.hero.health).toBe(40)
  })
})

describe('active abilities: AI', () => {
  it('uses an ability that keeps the attack, and attacks too', () => {
    const state = rich()
    const nimble = place(state, 'a', 'aa-nimble', 0)

    state.players.a.hand = [] // no cards to take the actions
    const plan = planTimeline(state, 'a')

    expect(plan.some((a) => a.kind === 'allyAbility' && a.allyUid === nimble.uid)).toBe(true)
    expect(plan.some((a) => a.kind === 'allyAttack' && a.allyUid === nimble.uid)).toBe(true)
  })

  it("only aims an ally's ability at the allies its allyFilter allows", () => {
    const state = rich()
    const filtered = place(state, 'a', 'aa-filtered', 0)

    place(state, 'b', 'aa-brute', 0)
    place(state, 'b', 'aa-mouse', 1)

    const action = planTimeline(state, 'a').find((a) => a.kind === 'allyAbility' && a.allyUid === filtered.uid)

    expect(action && action.kind === 'allyAbility' ? action.targets : null).toEqual([{ player: 'b', slot: 1 }])
  })

  it("doesn't pay with its hero's health when the hero is low", () => {
    const state = rich()

    place(state, 'a', 'aa-pact', 0)
    state.players.a.hero.health = 12

    expect(planTimeline(state, 'a').some((a) => a.kind === 'allyAbility')).toBe(false)
  })

  it("keeps energy for its hero's ability", () => {
    const state = rich()

    artifact(state, 'a', 'aa-battery')
    state.players.a.hero.cardId = 'test-shaman' // ability: 3 energy
    state.players.a.energy = 2

    // Spending 2 would leave 0: the hero's ability would wait 3 phases.
    expect(planTimeline(state, 'a').some((a) => a.kind === 'artifactAbility')).toBe(false)

    // Without a hero ability to wait for, it spends it.
    state.players.a.hero.cardId = 'test-hero'
    expect(planTimeline(state, 'a').some((a) => a.kind === 'artifactAbility')).toBe(true)
  })
})

describe('active abilities: score', () => {
  const abilityPoints = (card: CardDefinition) =>
    cardScore(card).parts.find((part) => part.label.startsWith('Ability'))?.points ?? 0
  const withAbility = (type: 'ally' | 'artifact', attack: number, ability: ActiveAbility, charges?: number) =>
    defineCard({
      ...base,
      id: 'aa-score',
      type,
      name: 'aa-score',
      cost: 3,
      ...(type === 'ally' ? { attack, health: 10 } : { charges }),
      ability
    })

  it('values the same ability more on an artifact than on an ally', () => {
    expect(abilityPoints(withAbility('artifact', 0, zap(4)))).toBeGreaterThan(
      abilityPoints(withAbility('ally', 0, zap(4)))
    )
  })

  it('discounts the attack the ally gives up, unless it keeps it', () => {
    const weak = abilityPoints(withAbility('ally', 1, zap(4)))
    const strong = abilityPoints(withAbility('ally', 8, zap(4)))
    const keeps = abilityPoints(withAbility('ally', 8, zap(4, { keepsAttack: true })))

    expect(strong).toBeLessThan(weak)
    expect(keeps).toBeGreaterThan(strong)
  })

  it('an energy ability that costs more than 2 is used less often', () => {
    const two = abilityPoints(withAbility('artifact', 0, zap(6, { resource: 'energy', cost: 2 })))
    const three = abilityPoints(withAbility('artifact', 0, zap(6, { resource: 'energy', cost: 3 })))

    // Besides the usual cost share, a third fewer uses.
    expect(three).toBeLessThan((two * (1 - 0.15)) / (1 - 0.3))
  })

  it('heroCost and spendsUse make it worth less', () => {
    const plain = abilityPoints(withAbility('artifact', 0, zap(6), 2))

    expect(abilityPoints(withAbility('artifact', 0, zap(6, { heroCost: 4 }), 2))).toBeLessThan(plain)
    expect(abilityPoints(withAbility('artifact', 0, zap(6, { spendsUse: true }), 2))).toBeLessThan(plain)
  })
})
