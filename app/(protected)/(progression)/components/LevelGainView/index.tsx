'use client'

import './index.scss'
import classNames from 'classnames'
import { useEffect, useState } from 'react'
import { LevelGain } from '@/app/(protected)/(progression)/models/LevelGain'
import { xpForNext } from '@/app/(protected)/(progression)/utils/levels'
import { useI18n } from '@/app/i18n/I18nProvider'

/** Wait before the bar starts filling, so the end screen shows up first. */
const START_DELAY_MS = 450
/** Time to fill the part of a level the gain covers, and extra for each level crossed. */
const BASE_DURATION_MS = 1100
const PER_LEVEL_MS = 700

/**
 * Where the bar stands, as one number: the level minus one plus the fraction
 * of it already filled (level 3 at 40% is 2.4), so every level takes the same
 * time to fill whatever XP it needs.
 */
function position(level: number, xpInLevel: number, xpForNext: number): number {
  return level - 1 + Math.min(1, xpInLevel / xpForNext)
}

/** The XP inside the level before the battle (applyXp only gives the one after). */
function startPosition(gain: LevelGain): number {
  let level = gain.level
  let xpInLevel = gain.xpInLevel - gain.xp

  while (xpInLevel < 0 && level > 1) {
    level--
    xpInLevel += xpForNext(level)
  }

  return position(level, Math.max(0, xpInLevel), xpForNext(level))
}

function easeOut(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

/**
 * The XP a battle paid, shown at its end: "+X XP" and the bar of the level,
 * which fills from where the player was to where the battle left them. Going
 * up a level, it fills, the level changes and it fills again from empty; the
 * new level and its gold show once it ends.
 */
export default function LevelGainView({ gain }: { gain: LevelGain }) {
  const { t, locale } = useI18n()
  const end = position(gain.level, gain.xpInLevel, gain.xpForNext)
  const start = Math.min(end, startPosition(gain))
  const [current, setCurrent] = useState(start)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reduced || end <= start) {
      setCurrent(end)
      setDone(true)

      return
    }

    const duration = BASE_DURATION_MS + PER_LEVEL_MS * Math.floor(end) - PER_LEVEL_MS * Math.floor(start)
    let frame = 0
    let startedAt: number | null = null

    setCurrent(start)
    setDone(false)

    const tick = (now: number) => {
      startedAt ??= now
      const t = Math.min(1, (now - startedAt) / duration)

      setCurrent(start + (end - start) * easeOut(t))

      if (t < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        setDone(true)
      }
    }

    const timer = window.setTimeout(() => {
      frame = requestAnimationFrame(tick)
    }, START_DELAY_MS)

    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [start, end])

  // At the very end of a level the bar shows it full, not the next one empty.
  const finished = done || current >= end
  const shownLevel = finished ? gain.level : Math.floor(current) + 1
  const fraction = finished ? end - (gain.level - 1) : current - Math.floor(current)
  const percent = Math.min(100, fraction * 100)
  const xpShown = Math.round(gain.xp * (end > start ? (current - start) / (end - start) : 1))

  return (
    <div className="level-gain">
      <div className="level-gain__row">
        <span
          key={shownLevel}
          className={classNames('level-gain__level', { 'level-gain__level--up': shownLevel > Math.floor(start) + 1 })}
        >
          {t('progression.levelShort', { level: shownLevel })}
        </span>
        <span className="level-gain__bar" aria-hidden="true">
          <span style={{ width: `${percent}%` }} />
        </span>
        <span className="level-gain__xp">{t('progression.xpGained', { xp: xpShown.toLocaleString(locale) })}</span>
      </div>
      {gain.levelsGained > 0 && (
        // Kept in the layout while the bar fills, so the buttons below don't jump.
        <p className={classNames('level-gain__up', { 'level-gain__up--waiting': !done })}>
          🎉 {t('progression.levelUp', { level: gain.level, gold: gain.gold.toLocaleString(locale) })}
        </p>
      )}
    </div>
  )
}
