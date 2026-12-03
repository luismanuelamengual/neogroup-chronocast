import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { summonCard } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'rotting-hierophant',
  type: 'ally',
  name: 'Rotting Hierophant',
  text: 'When it dies: summon a Risen Skeleton.',
  flavor: 'He preaches the gospel of decay.',
  faction: 'void',
  restriction: { factions: ['void'], sides: ['dawn'] },
  rarity: 'common',
  price: 60,
  cost: 3,
  tribe: 'cultist',
  keywords: ['poison'],
  attack: 3,
  health: 3,
  onDeath(ctx) {
    summonCard(ctx, ctx.owner, 'risen-skeleton')
  },
  ability: {
    name: 'Ritual',
    text: 'Your hero takes 3 shadow damage. Summon a Risen Skeleton.',
    cost: 3,
    heroCost: 3,
    activate(ctx) {
      summonCard(ctx, ctx.owner, 'risen-skeleton')
    },
    ai: { tags: ['summon'] }
  },
  ai: { value: 4, tags: ['summon'] },
  art: {
    subject:
      'Rotting Hierophant: a willowy elderly pale ghoul-like man with salt-and-pepper hair in short curls, a forked beard and a golden nose ring, dressed in a violet cowl with eye embroidery, raising a rotted staff, with a serene smile, crimson accents, dark end-of-time void style'
  }
})
