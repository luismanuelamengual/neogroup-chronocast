'use client'

import './index.scss'
import { useMemo } from 'react'
import toast from 'react-hot-toast'
import { useBattleStore } from '@/app/(protected)/(battle)/stores/battle'
import { buildMatchRecord, describeLog, describePhase } from '@/app/(protected)/(battle)/utils/matchLog'
import GameButton from '@/app/components/GameButton'
import { useCardName } from '@/app/i18n/cards/useCardName'
import { useT } from '@/app/i18n/I18nProvider'
import { appCommit, appVersion } from '@/app/utils/version'

interface BattleLogProps {
  onClose: () => void
}

/**
 * The written log of the match, newest phase first, and the export of the
 * whole match (its start and every timeline) to send it and play it again
 * with `yarn replay <file>`.
 */
export default function BattleLog({ onClose }: BattleLogProps) {
  const t = useT()
  const cardName = useCardName()
  const { log, opening, phases, state, me, online, mode } = useBattleStore()
  const sections = useMemo(
    () => [...log].reverse().map((entry) => ({ phase: entry.phase, lines: describePhase(entry, t, cardName) })),
    [log, t, cardName]
  )
  const partial = !!online
  const record = () =>
    JSON.stringify(
      buildMatchRecord({
        appVersion: `${appVersion}${appCommit ? `+${appCommit}` : ''}`,
        mode: online ? 'online' : 'local',
        matchId: online?.matchId ?? null,
        me,
        state: state!,
        start: opening,
        phases,
        result: mode === 'finished' ? (state?.result ?? null) : null,
        // Online the start can't be rebuilt: what the screen saw of each phase instead.
        ...(online ? { snapshots: log } : {}),
        log: describeLog(log, t, cardName)
      }),
      null,
      1
    )

  const copy = async () => {
    const text = record()

    try {
      await navigator.clipboard.writeText(text)
      toast.success(t('battle.logCopied'))
    } catch {
      // Without clipboard permission (an embedded browser, plain http): the old way.
      if (copyByHand(text)) {
        toast.success(t('battle.logCopied'))
      } else {
        toast.error(t('battle.logCopyFailed'))
      }
    }
  }

  const download = () => {
    const url = URL.createObjectURL(new Blob([record()], { type: 'application/json' }))
    const link = document.createElement('a')
    const stamp = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '')

    link.href = url
    link.download = `chronocast-${online ? `match-${online.matchId}` : 'local'}-${stamp}.json`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="battle-log" onClick={onClose}>
      <aside className="battle-log__panel" onClick={(event) => event.stopPropagation()}>
        <header>
          <h2>{t('battle.log')}</h2>
          <button type="button" className="battle-log__close" onClick={onClose} aria-label={t('common.close')}>
            ✕
          </button>
        </header>
        <div className="battle-log__actions">
          <GameButton size="small" color="secondary" onClick={copy} disabled={!state}>
            📋 {t('battle.logCopy')}
          </GameButton>
          <GameButton size="small" color="secondary" onClick={download} disabled={!state}>
            ⬇️ {t('battle.logDownload')}
          </GameButton>
        </div>
        {partial && <p className="battle-log__note">{t('battle.logPartial')}</p>}
        <div className="battle-log__body">
          {sections.length === 0 && <p className="battle-log__empty">{t('battle.logEmpty')}</p>}
          {sections.map((section) => (
            <section key={section.phase}>
              <h3>{t('battle.phase', { phase: section.phase })}</h3>
              <ol>
                {section.lines.map((line, index) => (
                  <li key={index} className={line.startsWith('·') ? 'step' : undefined}>
                    {line}
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </aside>
    </div>
  )
}

/** Copies with a hidden text area and execCommand (the fallback when the Clipboard API is refused). */
function copyByHand(text: string): boolean {
  const area = document.createElement('textarea')

  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()

  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    area.remove()
  }
}
