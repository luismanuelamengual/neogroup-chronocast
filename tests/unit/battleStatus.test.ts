import { describe, expect, it } from 'vitest'
import { slotEffects } from '@/app/(protected)/(battle)/utils/effects'
import { heroStatus, phasesLeft, unitStatus, visibleChips } from '@/app/(protected)/(battle)/utils/status'
import { MatchEngine } from '@/app/(protected)/(engine)/utils/engine'
import { createTranslator } from '@/app/i18n/translate'
import { place, testMatch } from '@/tests/support/testCards'

const t = createTranslator('en')

describe('the states drawn over a card', () => {
  it('tints the card with the most serious state only and lists every state with what is left', () => {
    const state = testMatch()
    const unit = place(state, 'a', 'test-soldier', 0)

    state.phase = 3
    unit.poison = 3
    unit.burn = 2
    unit.burnPhases = 2
    unit.frozenUntilPhase = 4

    const status = unitStatus(unit, new MatchEngine(state))

    expect(status.overlay).toBe('freeze')
    expect(status.chips).toEqual([
      { mark: 'freeze', count: 2 },
      { mark: 'burn', count: 2, extra: '×2' },
      { mark: 'poison', count: 3 }
    ])
  })

  it('counts the phases a state still lasts, the current one included', () => {
    expect(phasesLeft(3, 3)).toBe(1)
    expect(phasesLeft(5, 3)).toBe(3)
    expect(phasesLeft(2, 3)).toBe(0)
  })

  it('shows at most three chips: the last one says how many more there are', () => {
    const chips = [{ mark: 'poison' }, { mark: 'burn' }, { mark: 'prey' }, { mark: 'doom' }] as const
    const visible = visibleChips([...chips])

    expect(visible.chips.map((chip) => chip.mark)).toEqual(['poison', 'burn'])
    expect(visible.more).toBe(2)
  })

  it('shows the states that had no mark: doomed, disarmed by an effect and switched-off keywords', () => {
    const state = testMatch()
    const unit = place(state, 'a', 'test-bird', 0)

    state.phase = 2
    unit.doomed = true
    unit.disarmedUntilPhase = 3
    unit.suppressed = { keywords: ['flying'], untilPhase: 2 }

    const status = unitStatus(unit, new MatchEngine(state))

    expect(status.chips.map((chip) => chip.mark)).toEqual(['doom', 'disarm'])
    expect(status.chips[1].count).toBe(2)
    expect(status.disarmed).toBe(true)
    expect(status.keywords).toEqual([{ keyword: 'flying', off: true }])
    // A switched-off flier doesn't float.
    expect(status.frames).not.toContain('flying')
  })

  it('frames the keywords that change who can attack it, and drops a shield once it blocked', () => {
    const state = testMatch()
    const shield = place(state, 'a', 'test-shield', 0)
    const thorns = place(state, 'a', 'test-thorns', 1)
    const engine = new MatchEngine(state)

    expect(unitStatus(shield, engine).frames).toEqual(['shield'])
    expect(unitStatus(thorns, engine).keywords).toEqual([{ keyword: 'thorns', off: false, count: 5 }])
    expect(unitStatus(thorns, engine).frames).toEqual(['thorns'])

    shield.shield = false

    expect(unitStatus(shield, engine).frames).toEqual([])
    expect(unitStatus(shield, engine).keywords).toEqual([])
  })

  it("draws a hero's stealth and the lasting effects of its side", () => {
    const state = testMatch()
    const side = state.players.a

    state.phase = 2
    side.hero.veil = { untilPhase: 2 }
    side.boons = [
      { kind: 'guard', amount: 2, untilPhase: 2 },
      { kind: 'empower', amount: 1, untilPhase: 1 }
    ]

    const status = heroStatus(side.hero, side, state.phase)

    expect(status.frames).toEqual(['stealth'])
    expect(status.chips).toEqual([
      { mark: 'veil', count: 1 },
      { mark: 'guard', count: 2 }
    ])
  })
})

describe('the animations of the states', () => {
  it('pulses poison and burns in their color when they hurt, instead of a blow', () => {
    const effects = slotEffects(
      [
        { type: 'damage', target: { player: 'a', slot: 0 }, amount: 2, absorbed: 0, status: 'poison' },
        { type: 'damage', target: { player: 'a', slot: 1 }, amount: 3, absorbed: 0 }
      ],
      t
    )

    expect(effects.get('a:0')?.floats).toEqual([{ text: '-2', tone: 'poison' }])
    expect(effects.get('a:0')?.bursts).toEqual(['poison'])
    expect(effects.get('a:0')?.hit).toBe(false)
    expect(effects.get('a:1')?.hit).toBe(true)
  })

  it('animates a state that starts, a shield that breaks and a cleanse', () => {
    const effects = slotEffects(
      [
        { type: 'status', target: { player: 'b', slot: 2 }, status: 'freeze', amount: 0 },
        { type: 'shieldBlock', target: { player: 'b', slot: 3 } },
        { type: 'cleanse', target: { player: 'a', slot: 'hero' } }
      ],
      t
    )

    expect(effects.get('b:2')?.bursts).toEqual(['freeze'])
    expect(effects.get('b:3')?.bursts).toEqual(['shieldBreak'])
    expect(effects.get('a:hero')?.bursts).toEqual(['cleanse'])
  })

  it("flashes an element's color and says when it hit harder or softer", () => {
    const effects = slotEffects(
      [
        { type: 'damage', target: { player: 'b', slot: 0 }, amount: 8, absorbed: 0, element: 'ice', scale: 2 },
        { type: 'damage', target: { player: 'b', slot: 1 }, amount: 3, absorbed: 0, element: 'fire', scale: 0.5 }
      ],
      t
    )

    expect(effects.get('b:0')?.flash).toBe('ice')
    expect(effects.get('b:0')?.floats[0].text).toBe('-8 ❄️ ×2')
    expect(effects.get('b:1')?.floats[0].text).toBe('-3 🔥 ½')
  })

  it('reaches every ally of the side with a veil', () => {
    const state = testMatch()

    place(state, 'a', 'test-soldier', 1)
    place(state, 'a', 'test-soldier', 3)

    const effects = slotEffects([{ type: 'veil', player: 'a', attack: 1, untilPhase: 2 }], t, state)

    expect([...effects.keys()]).toEqual(['a:1', 'a:3'])
  })
})

describe('the scale of an elemental hit', () => {
  it('tells the damage event when a weakness doubled it or a resistance halved it', () => {
    const state = testMatch()

    place(state, 'b', 'test-drake', 0)

    const engine = new MatchEngine(state)

    engine.damage({ player: 'b', slot: 0 }, 4, { player: 'a', element: 'ice' })
    engine.flush()
    engine.damage({ player: 'b', slot: 0 }, 4, { player: 'a', element: 'fire' })
    engine.flush()
    engine.damage({ player: 'b', slot: 0 }, 1, { player: 'a' })
    engine.flush()

    const scales = engine.events.flatMap((event) => (event.type === 'damage' ? [event.scale] : []))

    expect(scales).toEqual([2, 0.5, undefined])
  })
})
