import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seekType } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'faithful-cartographer',
  type: 'ally',
  name: 'Faithful Cartographer',
  text: 'When it enters: put the first artifact and the first item of your deck on top of it.',
  flavor: 'He maps the roads that do not exist yet.',
  faction: 'neutral',
  restriction: {},
  rarity: 'uncommon',
  price: 200,
  cost: 4,
  keywords: ['ranged'],
  attack: 6,
  health: 11,
  onEnter(ctx) {
    seekType(ctx, ctx.owner, 'artifact', 'top')
    seekType(ctx, ctx.owner, 'item', 'top')
  },
  ai: { value: 5 },
  art: {
    subject:
      'Faithful Cartographer: a willowy young dwarf man with freckled fair skin, chestnut hair in a tall mohawk, a thin mustache and bushy eyebrows, wearing a turban, dressed in a long ferryman cloak with tide-worn hems, unrolling a living map of shifting lands, with a sly grin, tangerine accents, time rift wanderer style'
  }
})
