import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAt, hasPanoply } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'rally-of-valor',
  type: 'ability',
  subtype: 'tactic',
  name: 'Rally of Valor',
  text: 'An ally of yours gains +1 attack and +1 health, or +2 and +2 with Panoply.',
  flavor: 'Valor is contagious.',
  faction: 'bronze',
  restriction: { factions: ['bronze'] },
  rarity: 'uncommon',
  price: 120,
  cost: 0,
  targets: ['friendlyAlly'],
  onPlay(ctx) {
    const amount = hasPanoply(ctx) ? 2 : 1

    buffAt(ctx, ctx.targets[0], amount, amount)
  },
  ai: { value: 1, tags: ['buff'] },
  art: {
    subject:
      'Rally of Valor: a tattered war banner planted in the ground, glowing with rallying light, against a starry sky, close-up filling the frame, cobalt blue accents, warrior style'
  }
})
