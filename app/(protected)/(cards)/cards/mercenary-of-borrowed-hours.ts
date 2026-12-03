import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, gainEnergy } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'mercenary-of-borrowed-hours',
  type: 'ally',
  name: 'Mercenary of Borrowed Hours',
  text: 'When it enters: your hero gains 1 energy. Its ability is paid with energy (⚡).',
  faction: 'neutral',
  restriction: {},
  rarity: 'epic',
  element: 'time',
  price: 1200,
  cost: 5,
  tribe: 'drifter',
  keywords: ['shield'],
  attack: 5,
  health: 9,
  ability: {
    name: 'Strike',
    text: 'Deal 6 time damage to an enemy slot.',
    cost: 2,
    resource: 'energy',
    targets: ['enemySlot'],
    activate(ctx) {
      damage(ctx, ctx.targets[0], 6)
    }
  },
  onEnter(ctx) {
    gainEnergy(ctx, ctx.owner, 1)
  },
  ai: { value: 5, tags: ['ability', 'energy'] },
  art: {
    subject:
      'Mercenary of Borrowed Hours: a broad-shouldered adult halfling woman with pale skin, honey blond hair in a wild mane and round spectacles, wearing a fur hat, dressed in desert robes with an aviator scarf, resting a notched greatsword on the shoulder, with calm focus, teal accents, time rift wanderer style'
  }
})
