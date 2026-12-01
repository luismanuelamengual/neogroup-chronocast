import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { stunAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'binding-of-lightning',
  type: 'ability',
  subtype: 'program',
  name: 'Binding of Lightning',
  text: 'Stun an enemy ally for two phases. Fast.',
  flavor: 'Chains that spark and sting.',
  faction: 'neon',
  restriction: { factions: ['neon', 'arcane'] },
  rarity: 'uncommon',
  price: 160,
  cost: 3,
  speed: 'fast',
  targets: ['enemyAlly'],
  onPlay(ctx) {
    stunAt(ctx, ctx.targets[0], 1)
  },
  ai: { value: 4, tags: ['removal'] },
  art: {
    subject:
      'Binding of Lightning: glowing chains coiling tightly around nothing, locking shut, in a dark forest clearing, centered and seen from slightly below, crimson accents, mage style'
  }
})
