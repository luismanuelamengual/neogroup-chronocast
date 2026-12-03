'use client'

import './index.scss'
import classNames from 'classnames'
import { useMemo, useState } from 'react'
import { useMusic } from '@/app/(protected)/(art)/hooks/useMusic'
import { StatusChip } from '@/app/(protected)/(battle)/components/CardStatus'
import StatusIcon from '@/app/(protected)/(battle)/components/StatusIcon'
import { HelpSectionId, helpSections } from '@/app/(protected)/(home)/data/help'
import GameButton from '@/app/components/GameButton'
import { useT } from '@/app/i18n/I18nProvider'

/**
 * The help page (/help): a cheat sheet in tabs (keywords, statuses, combat,
 * elements, cards and rules). Built for a phone in landscape: the tabs sit in
 * the header row and the entries fill a grid that scrolls under it.
 */
export default function HelpView() {
  useMusic('menu')
  const t = useT()
  const sections = useMemo(() => helpSections(t), [t])
  const [tab, setTab] = useState<HelpSectionId>('keywords')
  const current = sections.find((section) => section.id === tab) ?? sections[0]

  return (
    <div className="help-view">
      <header>
        <GameButton color="secondary" size="small" href="/menu">
          ← {t('help.back')}
        </GameButton>
        <h1>{t('help.title')}</h1>
        <nav className="help-view__tabs" role="tablist" aria-label={t('help.title')}>
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              role="tab"
              aria-selected={tab === section.id}
              className={classNames('help-view__tab', { active: tab === section.id })}
              onClick={() => setTab(section.id)}
            >
              <span aria-hidden="true">{section.icon}</span> {section.title}
            </button>
          ))}
        </nav>
      </header>
      <main className="help-view__body" role="tabpanel" key={current.id}>
        {current.groups.map((group) => (
          <section key={group.id} className="help-view__group">
            <h2>{group.title}</h2>
            <dl className="help-view__entries">
              {group.entries.map((entry) => (
                <div key={entry.id} className="help-view__entry">
                  <dt>
                    <span className={classNames('help-view__icon', { mark: !!entry.mark })} aria-hidden="true">
                      {entry.chip ? (
                        <StatusChip mark={entry.chip} />
                      ) : entry.mark ? (
                        <StatusIcon name={entry.mark} />
                      ) : (
                        entry.icon
                      )}
                    </span>
                    {entry.name}
                  </dt>
                  <dd>{entry.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </main>
    </div>
  )
}
