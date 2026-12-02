import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'null-edge',
  type: 'weapon',
  subtype: 'energy',
  name: 'Null Edge',
  text: "When your hero hits an ally with it and doesn't kill it: that ally loses all its attack.",
  flavor: 'It does not cut flesh. It cuts the will to fight.',
  faction: 'neon',
  restriction: { factions: ['neon'] },
  rarity: 'epic',
  price: 1200,
  cost: 4,
  attack: 4,
  durability: 4,
  onAttack(ctx, target) {
    const victim = unitAt(ctx, target)

    if (victim) {
      ctx.engine.afterDamage(() => {
        const found = ctx.engine.findUnit(victim.uid)

        if (found && found.unit.attack > 0) {
          ctx.engine.buff(victim.uid, -found.unit.attack, 0)
        }
      })
    }
  },
  ai: { value: 5, tags: ['control'] },
  art: {
    subject:
      'Null Edge: a single sleek energy blade whose edge is a flickering line of black static outlined in cyan light, glitching pixels falling from it, on a wet neon-lit street, diagonal dynamic composition, cyan accents, neon cyberpunk future style'
  }
})
