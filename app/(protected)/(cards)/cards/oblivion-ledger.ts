import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { banishFromDeck, draw } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'oblivion-ledger',
  type: 'artifact',
  name: 'Oblivion Ledger',
  text: '',
  flavor: 'Every page it reads, the world forgets.',
  faction: 'void',
  restriction: { factions: ['void'] },
  rarity: 'uncommon',
  price: 140,
  cost: 3,
  ability: {
    name: 'Erase',
    text: 'Banish the top card of your deck, then draw a card.',
    cost: 0,
    ai: { tags: ['draw'] },
    activate(ctx) {
      banishFromDeck(ctx, ctx.owner, 1)
      draw(ctx, ctx.owner, 1)
    }
  },
  ai: { value: 3, tags: ['draw'] },
  art: {
    subject:
      'Oblivion Ledger: a heavy black ledger chained to a cracked obsidian pedestal, lying open, its top page dissolving into violet ash and drifting into a swirling void rift above it, faded clock numerals crumbling off the pages, close-up filling the frame, violet accents, dark end-of-time void style'
  }
})
