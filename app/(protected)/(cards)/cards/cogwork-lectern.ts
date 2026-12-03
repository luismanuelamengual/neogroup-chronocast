import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { draw } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'cogwork-lectern',
  type: 'artifact',
  name: 'Cogwork Lectern',
  text: 'Its ability is paid with energy (⚡).',
  flavor: 'Every turn of the crank, a new page.',
  faction: 'clockwork',
  restriction: { factions: ['clockwork'] },
  rarity: 'common',
  price: 50,
  cost: 3,
  ability: {
    name: 'Turn the Page',
    text: 'Draw a card.',
    cost: 1,
    resource: 'energy',
    activate(ctx) {
      draw(ctx, ctx.owner, 1)
    },
    ai: { tags: ['draw'] }
  },
  ai: { value: 3, tags: ['draw', 'energy'] },
  art: {
    subject:
      'Cogwork Lectern: a brass reading lectern built of turning gears and a hand crank, an open book on top whose pages flip by themselves in a puff of steam, close-up filling the frame, copper accents, steampunk steam era style'
  }
})
