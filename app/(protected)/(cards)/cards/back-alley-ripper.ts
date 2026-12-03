import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { destroyAttachedAt, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'back-alley-ripper',
  type: 'ally',
  name: 'Back-Alley Ripper',
  text: 'When it attacks an ally that has an attachment: destroy that attachment.',
  faction: 'neon',
  restriction: { sides: ['eclipse'] },
  rarity: 'rare',
  price: 350,
  cost: 4,
  tribe: 'cyborg',
  attack: 3,
  health: 6,
  onAttack(ctx, target) {
    if (unitAt(ctx, target)?.attachments?.length) {
      destroyAttachedAt(ctx, target)
    }
  },
  ai: { value: 4, tags: ['control'] },
  art: {
    subject:
      'Back-Alley Ripper: a shady cyborg scavenger pulling implants out of a scrap heap, full body, acid green accents, neon cyberpunk future style'
  }
})
