import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { isSpell, seek } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'open-grimoire',
  type: 'ability',
  subtype: 'spell',
  name: 'Open Grimoire',
  text: 'Draw the first spell of your deck.',
  faction: 'arcane',
  restriction: { factions: ['arcane', 'void'] },
  rarity: 'common',
  price: 50,
  cost: 2,
  onPlay(ctx) {
    seek(ctx, ctx.owner, isSpell)
  },
  ai: { value: 2 },
  art: {
    subject:
      'Open Grimoire: an ancient spellbook floating open on a lectern, pages turning by themselves, glowing glyphs rising off the parchment, close-up, cobalt blue accents, medieval magic order style'
  }
})
