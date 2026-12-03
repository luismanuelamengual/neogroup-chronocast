import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { draw } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'dawn-almanac',
  type: 'artifact',
  name: 'Dawn Almanac',
  text: '',
  flavor: 'Every sunrise adds a page.',
  faction: 'arcane',
  restriction: { factions: ['arcane'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  ability: {
    name: 'Study',
    text: 'Draw a card.',
    cost: 2,
    ai: { tags: ['draw'] },
    activate(ctx) {
      draw(ctx, ctx.owner, 1)
    }
  },
  ai: { value: 2, tags: ['draw'] },
  art: {
    subject:
      'Dawn Almanac: a thick star-bound grimoire floating open above a crystal reading stand in a wizard tower, a tiny golden sun rising out of its pages, glowing silver runes and clock numerals circling it, close-up filling the frame, gold accents, medieval magic order style'
  }
})
