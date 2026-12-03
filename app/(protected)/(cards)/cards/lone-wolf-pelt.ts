import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, healHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'lone-wolf-pelt',
  type: 'attachment',
  subtype: 'charm',
  name: 'Lone Wolf Pelt',
  text: 'Attach to your hero: at the start of each phase, if you have no allies, your hero heals 3.',
  flavor: 'The pack is gone. The wolf is not.',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['eclipse'] },
  rarity: 'rare',
  price: 350,
  cost: 2,
  targets: [],
  onHero: true,
  onPhaseStart(ctx) {
    if (alliesOf(ctx, ctx.owner).length === 0) {
      healHero(ctx, 3)
    }
  },
  ai: { value: 3, tags: ['heal'] },
  art: {
    subject:
      'Lone Wolf Pelt: a grey wolf pelt cloak with a bone clasp, draped over a lone rock on a misty hilltop under the moon, close-up filling the frame, silver accents, prehistoric jungle era style'
  }
})
