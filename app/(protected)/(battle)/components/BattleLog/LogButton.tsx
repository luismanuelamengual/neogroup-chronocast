'use client'

import { useBattleStore } from '@/app/(protected)/(battle)/stores/battle'
import GameButton from '@/app/components/GameButton'
import { useT } from '@/app/i18n/I18nProvider'

/** Opens the log of the match (and its export) from the end of the match. */
export default function LogButton() {
  const t = useT()
  const setLogOpen = useBattleStore((store) => store.setLogOpen)

  return (
    <GameButton color="secondary" onClick={() => setLogOpen(true)}>
      📜 {t('battle.log')}
    </GameButton>
  )
}
