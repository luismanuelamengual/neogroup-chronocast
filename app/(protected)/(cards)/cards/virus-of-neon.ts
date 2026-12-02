import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { enhancedAllies, gainEnergy } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'virus-of-neon',
  type: 'ally',
  name: 'Virus of Neon',
  text: 'When it enters: your hero gains 1 energy for each Enhanced ally of yours.',
  faction: 'neon',
  restriction: { factions: ['neon'], sides: ['dawn'] },
  rarity: 'uncommon',
  element: 'acid',
  price: 160,
  cost: 3,
  tribe: 'netrunner',
  keywords: ['stealth'],
  attack: 2,
  health: 4,
  onEnter(ctx) {
    gainEnergy(ctx, ctx.owner, enhancedAllies(ctx, ctx.owner).length)
  },
  ai: { value: 3, tags: ['energy'] },
  art: {
    subject:
      'Virus of Neon: a willowy elderly android man with a smooth metal scalp and round spectacles, wearing a glowing hood, dressed in a tracksuit with a neural crown, spreading glitching green code, with grim determination, amber accents, neon cyberpunk future style'
  }
})
