import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { destroyArtifact, draw } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'clever-merchant',
  type: 'ally',
  name: 'Clever Merchant',
  text: 'When it enters: destroy the priciest enemy artifact. Its ability is paid with energy (⚡).',
  flavor: 'Everything has a price. Even time.',
  faction: 'neutral',
  restriction: {},
  rarity: 'uncommon',
  price: 140,
  cost: 4,
  tribe: 'drifter',
  attack: 2,
  health: 4,
  onEnter(ctx) {
    destroyArtifact(ctx, ctx.opponent)
  },
  ability: {
    name: 'Barter',
    text: 'Draw a card.',
    cost: 2,
    resource: 'energy',
    activate(ctx) {
      draw(ctx, ctx.owner, 1)
    },
    ai: { tags: ['draw'] }
  },
  ai: { value: 3, tags: ['antiGear'] },
  art: {
    subject:
      'Clever Merchant: a plump adult elf woman with ruddy skin, charcoal grey hair in an afro and war paint stripes, wearing a straw hat, dressed in a wool shawl hung with tiny bells, balancing a scale heaped with glowing trinkets, with calm focus, cobalt blue accents, time rift wanderer style'
  }
})
