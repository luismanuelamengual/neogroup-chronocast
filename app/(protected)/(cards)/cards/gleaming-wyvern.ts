import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf, damageRandomAlly, tribeAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'gleaming-wyvern',
  type: 'ally',
  name: 'Gleaming Wyvern',
  text: 'When it enters: it gains +1 attack and +1 health for each other Drake of yours. When it dies: deal 4 arcane damage to a random enemy ally.',
  faction: 'arcane',
  restriction: { factions: ['arcane'], sides: ['eclipse'] },
  rarity: 'epic',
  element: 'arcane',
  resist: ['fire'],
  weak: ['ice'],
  price: 1100,
  cost: 5,
  tribe: 'drake',
  keywords: ['flying', 'ranged', 'shield', 'unique'],
  attack: 4,
  health: 5,
  onEnter(ctx) {
    const count = tribeAllies(ctx, ctx.owner, 'drake', true).length

    buffSelf(ctx, 1 * count, 1 * count)
  },
  onDeath(ctx) {
    damageRandomAlly(ctx, ctx.opponent, 4)
  },
  ai: { value: 5, tags: ['buff', 'removal', 'tribe'] },
  art: {
    subject:
      'Gleaming Wyvern: a wyvern with frost-blue scales and a frilled neck, leaping forward, magenta accents, medieval magic order style'
  }
})
