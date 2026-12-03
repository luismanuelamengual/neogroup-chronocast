import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAllies, damageEnemyHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'slinger-of-bronze',
  type: 'ally',
  name: 'Slinger of Bronze',
  text: 'When it dies: your other allies gain +1 attack.',
  flavor: 'A bronze stone, a perfect arc.',
  faction: 'bronze',
  restriction: { factions: ['bronze'], sides: ['dawn'] },
  rarity: 'uncommon',
  price: 180,
  cost: 4,
  tribe: 'legionnaire',
  keywords: ['guardian'],
  attack: 3,
  health: 7,
  onDeath(ctx) {
    buffAllies(ctx, ctx.owner, 1, 0, true)
  },
  ability: {
    name: 'Javelin',
    text: 'Deal 3 light damage to the enemy hero.',
    cost: 2,
    activate(ctx) {
      damageEnemyHero(ctx, 3, 'light')
    },
    ai: { tags: [] }
  },
  ai: { value: 4, tags: ['buff'] },
  art: {
    subject:
      'Slinger of Bronze: a plump middle-aged woman with ruddy skin, blue-black hair in a topknot and glowing tattoos on the cheeks, wearing a plumed Greek helmet, dressed in segmented lorica armor with a crested helmet, whirling a leather sling, with a serene smile, lime green accents, ancient bronze-age empire style'
  }
})
