import { describe, expect, it } from 'vitest'
import { momentSounds } from '@/app/(protected)/(battle)/utils/battleSounds'
import { attackLines, heavyHeroHit, slotEffects } from '@/app/(protected)/(battle)/utils/effects'
import { projectPlan, usedCards } from '@/app/(protected)/(battle)/utils/projection'
import { attackRefs, moveRefs, refsFor, summonRefs, unreachableRefs } from '@/app/(protected)/(battle)/utils/targets'
import { emptyTimeline } from '@/app/(protected)/(engine)/models/PlannedAction'
import { projectTimeline } from '@/app/(protected)/(engine)/utils/projectTimeline'
import { resolvePhase } from '@/app/(protected)/(engine)/utils/resolvePhase'
import { createTranslator } from '@/app/i18n/translate'
import { give, place, testMatch, timeline } from '@/tests/support/testCards'

const t = createTranslator('en')

describe('resolution frames', () => {
  it('snapshots each speed bracket, in order, and the end of the phase', () => {
    const state = testMatch()

    state.players.a.chronos = 5

    const quick = place(state, 'a', 'test-quick', 0)
    const soldier = place(state, 'b', 'test-soldier', 0)
    const { frames, events } = resolvePhase(
      state,
      {
        a: timeline({ kind: 'allyAttack', allyUid: quick.uid, target: { player: 'b', slot: 'hero' } }),
        b: timeline({ kind: 'allyAttack', allyUid: soldier.uid, target: { player: 'a', slot: 'hero' } })
      },
      { frames: true }
    )

    expect(frames.map((frame) => [frame.step, frame.speed])).toEqual([
      [0, 'fast'],
      [0, 'normal'],
      [-1, null]
    ])
    expect(frames[0].state.players.b.hero.health).toBe(40)
    expect(frames[0].state.players.a.hero.health).toBe(50)
    expect(frames[1].state.players.a.hero.health).toBe(40)
    expect(frames.flatMap((frame) => frame.events)).toEqual(events)
  })

  it('are only built when asked for', () => {
    expect(resolvePhase(testMatch(), { a: emptyTimeline(), b: emptyTimeline() }).frames).toEqual([])
  })
})

describe('the projection', () => {
  it('tells the Chronos left after each step and what would fail', () => {
    const state = testMatch()
    const fodder = state.players.a.hand[0]
    const soldier = give(state, 'a', 'test-soldier')
    const other = give(state, 'a', 'test-soldier')
    const plan = [
      { kind: 'sacrifice', cardUid: fodder.uid },
      { kind: 'play', cardUid: soldier.uid, slot: 0 },
      { kind: 'play', cardUid: other.uid, slot: 1 }
    ] as const
    const { steps, board } = projectPlan(state, 'a', [...plan])

    expect(steps.map((step) => step.chronos)).toEqual([1, 0, 0, 0, 0, 0])
    expect(steps.map((step) => step.failure)).toEqual([null, null, 'notEnoughChronos', null, null, null])
    expect(board.players.a.allies[0]?.cardId).toBe('test-soldier')
    expect(usedCards([...plan])).toEqual(new Set([fodder.uid, soldier.uid, other.uid]))
  })

  it("keeps checking the plan after the rival's hero falls in it", () => {
    const state = testMatch()
    const attacker = place(state, 'a', 'test-soldier', 0)
    const fodder = state.players.a.hand[0]
    const soldier = give(state, 'a', 'test-soldier')
    const other = give(state, 'a', 'test-soldier')

    // The first attack would fell the rival's hero, but the rival may prevent it in the real resolution.
    state.players.b.hero.health = 10

    const plan = [
      { kind: 'allyAttack', allyUid: attacker.uid, target: { player: 'b', slot: 'hero' } },
      { kind: 'sacrifice', cardUid: fodder.uid },
      { kind: 'play', cardUid: soldier.uid, slot: 1 },
      { kind: 'play', cardUid: other.uid, slot: 2 }
    ] as const
    const { steps, board } = projectPlan(state, 'a', [...plan])

    expect(board.players.b.hero.fallen).toBe(true)
    expect(steps.map((step) => step.chronos)).toEqual([0, 1, 0, 0, 0, 0])
    expect(steps.map((step) => step.failure)).toEqual([null, null, null, 'notEnoughChronos', null, null])
    expect(board.players.a.allies[1]?.cardId).toBe('test-soldier')
    expect(board.players.a.allies[2]).toBeFalsy()
  })

  it("does not see the rival's face-down traps", () => {
    const state = testMatch()
    const soldier = place(state, 'a', 'test-soldier', 0)

    state.players.b.traps.push({ uid: state.nextUid++, cardId: 'test-snare' })

    const attack = timeline({ kind: 'allyAttack', allyUid: soldier.uid, target: { player: 'b', slot: 'hero' } })

    expect(projectTimeline(state, 'a', attack).failures).toEqual([])
    expect(resolvePhase(state, { a: attack, b: emptyTimeline() }).events.some((e) => e.type === 'fail')).toBe(true)
  })
})

describe('targets', () => {
  it('offers the slots each choice can use', () => {
    const state = testMatch()

    place(state, 'a', 'test-soldier', 0)
    place(state, 'a', 'test-soldier', 1)

    const agile = place(state, 'a', 'test-agile', 4)
    const runner = state.players.a.allies[0]!

    place(state, 'b', 'test-sneak', 2)
    place(state, 'b', 'test-soldier', 3)

    expect(summonRefs(state, 'a').map((ref) => ref.slot)).toEqual([2, 3])
    expect(attackRefs(state, 'a').map((ref) => ref.slot)).toEqual(['hero', 0, 1, 3, 4]) // the stealthy one is hidden
    expect(refsFor(state, 'a', 'enemyAlly').map((ref) => ref.slot)).toEqual([3])
    expect(refsFor(state, 'a', 'friendlyAlly').map((ref) => ref.slot)).toEqual([0, 1, 4])
    expect(refsFor(state, 'a', 'anyAlly').map((ref) => `${ref.player}${ref.slot}`)).toEqual(['b3', 'a0', 'a1', 'a4'])
    expect(moveRefs(state, 'a', runner.uid)).toEqual([]) // its only neighbor is taken: no swaps
    expect(moveRefs(state, 'a', state.players.a.allies[1]!.uid).map((ref) => ref.slot)).toEqual([2])
    expect(moveRefs(state, 'a', agile.uid).map((ref) => ref.slot)).toEqual([2, 3]) // agile: any empty slot
  })
})

describe('flying allies out of reach', () => {
  it('marks them for grounded allies and the hero, but not for fliers or ranged ones', () => {
    const state = testMatch()
    const soldier = place(state, 'a', 'test-soldier', 0)
    const archer = place(state, 'a', 'test-archer', 1)
    const bird = place(state, 'a', 'test-bird', 2)

    place(state, 'b', 'test-bird', 1)
    place(state, 'b', 'test-soldier', 3)

    expect(unreachableRefs(state, 'a', soldier.uid).map((ref) => ref.slot)).toEqual([1])
    expect(attackRefs(state, 'a').map((ref) => ref.slot)).toEqual(['hero', 0, 1, 2, 3, 4]) // still a slot to aim at
    expect(unreachableRefs(state, 'a', archer.uid)).toEqual([])
    expect(unreachableRefs(state, 'a', bird.uid)).toEqual([])
    // Nor can the hero (with no bow).
    expect(unreachableRefs(state, 'a', null).map((ref) => ref.slot)).toEqual([1])
  })
})

describe('the battle animations', () => {
  it('turns events into floating numbers and moves on the slots', () => {
    const effects = slotEffects(
      [
        { type: 'attack', attacker: { player: 'a', slot: 0 }, target: { player: 'b', slot: 'hero' } },
        { type: 'damage', target: { player: 'b', slot: 'hero' }, amount: 6, absorbed: 4 }
      ],
      t
    )

    expect(effects.get('a:0')?.attacking).toBe(true)
    expect(effects.get('b:hero')?.floats.map((float) => float.text)).toEqual(['-4 🛡️', '-6'])
  })

  it('marks deaths, slides and the arrows of the attacks', () => {
    const events = [
      { type: 'attack', attacker: { player: 'a', slot: 0 }, target: { player: 'b', slot: 2 } },
      { type: 'miss', attacker: { player: 'b', slot: 1 }, target: { player: 'a', slot: 'hero' } },
      { type: 'death', player: 'b', cardId: 'test-soldier', slot: 2 },
      { type: 'move', player: 'a', uid: 7, from: 3, to: 1 }
    ] as const
    const effects = slotEffects([...events], t)

    expect(effects.get('b:2')?.dying).toBe(true)
    expect(effects.get('a:1')?.shift).toBe(2)
    expect(attackLines([...events])).toEqual([
      { from: { player: 'a', slot: 0 }, to: { player: 'b', slot: 2 }, missed: false },
      { from: { player: 'b', slot: 1 }, to: { player: 'a', slot: 'hero' }, missed: true }
    ])
  })

  it('shakes the board only for a heavy blow on a hero', () => {
    expect(heavyHeroHit([{ type: 'damage', target: { player: 'a', slot: 'hero' }, amount: 12, absorbed: 0 }])).toBe(
      true
    )
    expect(heavyHeroHit([{ type: 'damage', target: { player: 'a', slot: 'hero' }, amount: 4, absorbed: 0 }])).toBe(
      false
    )
    expect(heavyHeroHit([{ type: 'damage', target: { player: 'a', slot: 0 }, amount: 30, absorbed: 0 }])).toBe(false)
  })
})

describe('battle sounds', () => {
  it('plays each kind of effect once per moment, at most four, without the tick when more happens', () => {
    expect(
      momentSounds([
        { type: 'step', step: 0 },
        { type: 'attack', attacker: { player: 'a', slot: 0 }, target: { player: 'b', slot: 'hero' } },
        { type: 'damage', target: { player: 'b', slot: 'hero' }, amount: 6, absorbed: 0 },
        { type: 'attack', attacker: { player: 'a', slot: 1 }, target: { player: 'b', slot: 0 } },
        { type: 'damage', target: { player: 'b', slot: 0 }, amount: 3, absorbed: 0 },
        { type: 'heal', target: { player: 'a', slot: 0 }, amount: 2 },
        { type: 'stun', target: { player: 'b', slot: 0 } }
      ])
    ).toEqual(['attack', 'hero-hit', 'hit', 'heal'])
    expect(momentSounds([{ type: 'step', step: 1 }])).toEqual(['step'])
    expect(momentSounds([{ type: 'damage', target: { player: 'a', slot: 0 }, amount: 0, absorbed: 3 }])).toEqual([
      'armor'
    ])
  })
})
