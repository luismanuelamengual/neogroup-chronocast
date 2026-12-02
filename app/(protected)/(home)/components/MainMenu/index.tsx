'use client'

import './index.scss'
import HelpOutlineIcon from '@mui/icons-material/HelpOutlineOutlined'
import IconButton from '@mui/material/IconButton'
import Link from 'next/link'
import { signOut } from 'next-auth/react'
import { useEffect, useState } from 'react'
import SoundButton from '@/app/(protected)/(art)/components/SoundButton'
import { useMusic } from '@/app/(protected)/(art)/hooks/useMusic'
import MenuSection from '@/app/(protected)/(home)/components/MenuSection'
import LevelBadge from '@/app/(protected)/(progression)/components/LevelBadge'
import { LevelProgress } from '@/app/(protected)/(progression)/models/LevelGain'
import { useUserStore } from '@/app/(protected)/stores/users'
import InstallAppBanner from '@/app/(pwa)/components/InstallAppBanner'
import { clearCachedPages } from '@/app/(pwa)/utils/offlinePages'
import Backdrop from '@/app/components/Backdrop'
import GameButton from '@/app/components/GameButton'
import Logo from '@/app/components/Logo'
import { useI18n } from '@/app/i18n/I18nProvider'
import { formatBuiltAt, versionLabel } from '@/app/utils/version'

/** The sections of the game: they open as each phase of the roadmap lands (see docs/PLAN.md). */
/** Each one is illustrated with the art of a card of the game that fits it. */
const SECTIONS = [
  { key: 'play', icon: '⚔️', color: 'magenta', href: '/play', art: 'timeworn-champion' },
  { key: 'decks', icon: '🃏', color: 'violet', href: '/decks', art: 'archive-guardian' },
  { key: 'shop', icon: '🛒', color: 'gold', href: '/shop', art: 'drifting-merchant' },
  { key: 'ranking', icon: '🏆', color: 'cyan', href: '/ranking', art: 'murmillo-champion' }
] as const

/**
 * Main menu (/menu): the logo, the player's level, gold and Prestige, the sections of
 * the game, the profile and sign out. The version of the running build sits at
 * the bottom, to tell whether a new deploy has been picked up.
 */
interface MainMenuProps {
  gold: number
  rating: number
  progress: LevelProgress
}

export default function MainMenu({ gold, rating, progress }: MainMenuProps) {
  const { t, locale } = useI18n()
  const user = useUserStore((state) => state.user)
  // Formatted after mount: the build time renders in the device's time zone,
  // which the server doesn't know.
  const [builtAt, setBuiltAt] = useState('')

  useMusic('menu')

  useEffect(() => {
    setBuiltAt(formatBuiltAt(locale))
  }, [locale])

  const logout = async () => {
    // The pages kept for offline play show this account: forget them.
    await clearCachedPages()
    await signOut({ redirectTo: '/login' })
  }

  return (
    <div className="main-menu">
      <Backdrop />
      <div className="install">
        <InstallAppBanner />
      </div>
      <header className="top-bar">
        <Logo size="small" />
        <div className="stats">
          <IconButton className="help" size="small" component={Link} href="/help" aria-label={t('help.open')}>
            <HelpOutlineIcon fontSize="small" />
          </IconButton>
          <SoundButton className="sound" />
          <LevelBadge progress={progress} />
          <span className="stat gold" title={t('home.gold')}>
            <span className="icon" aria-hidden="true">
              🪙
            </span>
            {gold.toLocaleString(locale)}
          </span>
          <span className="stat rating" title={t('home.rating')}>
            <span className="icon" aria-hidden="true">
              ⭐
            </span>
            {rating.toLocaleString(locale)}
          </span>
        </div>
      </header>
      <main className="center">
        <section className="hero">
          <Logo size="large" />
          <p className="tagline">{t('home.tagline')}</p>
        </section>
        <nav className="sections" aria-label={t('metadata.mainMenu')}>
          {SECTIONS.map((section) => (
            <MenuSection
              key={section.key}
              href={section.href}
              label={t(`home.${section.key}`)}
              art={section.art}
              icon={section.icon}
              color={section.color}
              className={`section-${section.key}`}
            />
          ))}
        </nav>
        <div className="secondary">
          <GameButton color="secondary" size="small" href="/account">
            {t('nav.myProfile')}
          </GameButton>
          <GameButton color="secondary" size="small" onClick={logout}>
            {t('nav.logout')}
          </GameButton>
        </div>
        {user && <p className="player">{user.displayName}</p>}
      </main>
      <p className="version">
        {versionLabel}
        {builtAt && <span className="built-at"> · {builtAt}</span>}
      </p>
    </div>
  )
}
