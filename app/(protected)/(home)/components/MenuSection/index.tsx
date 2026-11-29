'use client'

import './index.scss'
import ButtonBase from '@mui/material/ButtonBase'
import classNames from 'classnames'
import Link from 'next/link'
import { useRef } from 'react'
import { useCardArt, useCardArtStore } from '@/app/(protected)/(cards)/stores/cardArt'
import { useImageStatus } from '@/app/hooks/useImageStatus'

export type MenuSectionColor = 'magenta' | 'violet' | 'gold' | 'cyan' | 'lime'

/**
 * A section of the main menu (or a game mode of Play) as an illustrated card: the art of a card of the
 * game fills it, framed in the section's color, with the name on a banner at
 * the bottom. Without the art (not generated yet) the frame shows a gradient
 * of its color and the emoji instead. While the art is on its way the frame
 * shows a shimmer (no emoji), and the art fades in once it is fully loaded.
 */
export default function MenuSection({
  href,
  label,
  art,
  icon,
  color,
  text,
  className
}: {
  href: string
  label: string
  /** Card id whose art illustrates the section. */
  art: string
  icon: string
  color: MenuSectionColor
  /** Optional line under the name, e.g. what a game mode is about. */
  text?: string
  className?: string
}) {
  const src = useCardArt(art)
  const manifestLoaded = useCardArtStore((store) => store.manifest !== null)
  const status = useImageStatus(src)
  // Without art (none generated, or it failed) the emoji stands in; until then, the shimmer.
  const hasNoArt = manifestLoaded && (!src || status === 'error')
  const loading = !hasNoArt && status !== 'loaded'
  // Fade the art in only when it had to wait for it, not when it was already loaded.
  const fadeIn = useRef(status !== 'loaded').current

  return (
    <ButtonBase
      component={Link}
      href={href}
      className={classNames('menu-section', `color-${color}`, { 'is-loading': loading }, className)}
    >
      {src && status === 'loaded' && (
        <span
          className={classNames('art', { 'fade-in': fadeIn })}
          style={{ backgroundImage: `url(${src})` }}
          aria-hidden="true"
        />
      )}
      {hasNoArt && (
        <span className="fallback" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="banner">
        <span className="icon" aria-hidden="true">
          {icon}
        </span>
        <span className="label">{label}</span>
        {text && <span className="text">{text}</span>}
      </span>
    </ButtonBase>
  )
}
