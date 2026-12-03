import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { wearWeapon } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'foreman-of-gears',
  type: 'ally',
  name: 'Foreman of Gears',
  text: 'When it enters: the enemy weapon loses 1 durability. Its ability is paid with energy (⚡).',
  flavor: 'The machines work harder when she shouts.',
  faction: 'clockwork',
  restriction: { factions: ['clockwork'], sides: ['dawn'] },
  rarity: 'common',
  price: 70,
  cost: 3,
  tribe: 'inventor',
  attack: 3,
  health: 9,
  onEnter(ctx) {
    wearWeapon(ctx, ctx.opponent, 1)
  },
  ability: {
    name: 'Sabotage',
    text: 'The enemy weapon loses 1 durability.',
    cost: 1,
    resource: 'energy',
    activate(ctx) {
      wearWeapon(ctx, ctx.opponent, 1)
    },
    ai: { tags: ['antiGear'] }
  },
  ai: { value: 5, tags: ['antiGear'] },
  art: {
    subject:
      'Foreman of Gears: a hunched elderly gnome woman with ruddy skin, charcoal grey hair in an undercut and a crooked broken nose, dressed in a brass-buttoned tailcoat with rolled sleeves, holding a small caged light, bracing for impact, with calm focus, violet accents, steampunk steam era style'
  }
})
