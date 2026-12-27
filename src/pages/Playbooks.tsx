import { useEffect, useMemo, useState } from 'react'
import { useStore } from '../state/context'
import { TRACK_ORDER } from '../engine/types'
import type { TrackId } from '../engine/types'
import { TRACK_META } from '../templates/tracks'
import { BUNDLED_PLAYBOOKS } from '../content/playbooks'
import { PLAYBOOK_INDUSTRIES, filterPlaybooks, mergePlaybooks } from '../engine/playbooks'
import type { PlaybookCard } from '../engine/playbooks'
import { fetchCloudPlaybooks, getCloudClient } from '../cloud/api'
import { formatTemplate } from '../i18n/ui'

type Source = 'loading' | 'cloud' | 'fallback'

export function Playbooks() {
  const { lang, ui } = useStore()
  const p = ui.playbooks
  const [track, setTrack] = useState<TrackId | 'all'>('all')
  const [industry, setIndustry] = useState<string | 'all'>('all')
  const [cloudCards, setCloudCards] = useState<PlaybookCard[] | null>(null)
  const [source, setSource] = useState<Source>('loading')

  useEffect(() => {
    let cancelled = false
    const run = async () => {
      const client = getCloudClient()
      const cards = client ? await fetchCloudPlaybooks(client, lang).catch(() => null) : null
      if (cancelled) return
      if (cards && cards.length > 0) {
        setCloudCards(cards)
        setSource('cloud')
      } else {
        setCloudCards(null)
        setSource('fallback')
      }
    }
    void run()
    return () => {
      cancelled = true
    }
  }, [lang])

  const bundled = useMemo(() => BUNDLED_PLAYBOOKS.filter((card) => card.locale === lang), [lang])
  const all = useMemo(() => (cloudCards ? mergePlaybooks(bundled, cloudCards) : bundled), [bundled, cloudCards])
  const cards = useMemo(() => filterPlaybooks(all, lang, track, track === 'local' ? industry : 'all'), [all, lang, track, industry])

  const industryLabel = (key: string) => p.industries[key as keyof typeof p.industries] ?? key

  return (
    <div className="playbooks-page">
      <header className="page-head">
        <p className="kicker">Playbooks</p>
        <h1>{ui.nav.playbooks}</h1>
        <p className="page-head__sub">{p.sub}</p>
      </header>

      <div className="playbooks-meta">
        <span className={`tag${source === 'cloud' ? ' tag--done' : ''}`} role="status">
          {source === 'cloud' ? p.sourceCloud : source === 'fallback' ? p.sourceFallback : p.loading}
        </span>
        <span className="hint">{p.note}</span>
      </div>

      <div className="playbooks-filters">
        <div className="chip-row" role="group" aria-label={p.filterTrack}>
          <button type="button" className={`chip${track === 'all' ? ' chip--active' : ''}`} aria-pressed={track === 'all'} onClick={() => setTrack('all')}>
            {p.allTracks}
          </button>
          {TRACK_ORDER.map((trackId) => (
            <button
              key={trackId}
              type="button"
              className={`chip${track === trackId ? ' chip--active' : ''}`}
              aria-pressed={track === trackId}
              onClick={() => {
                setTrack(trackId)
                if (trackId !== 'local') setIndustry('all')
              }}
            >
              {TRACK_META[trackId][lang].name}
            </button>
          ))}
        </div>
        {track === 'local' && (
          <div className="chip-row" role="group" aria-label={p.filterIndustry}>
            <button type="button" className={`chip${industry === 'all' ? ' chip--active' : ''}`} aria-pressed={industry === 'all'} onClick={() => setIndustry('all')}>
              {p.allIndustries}
            </button>
            {PLAYBOOK_INDUSTRIES.map((key) => (
              <button key={key} type="button" className={`chip${industry === key ? ' chip--active' : ''}`} aria-pressed={industry === key} onClick={() => setIndustry(key)}>
                {industryLabel(key)}
              </button>
            ))}
          </div>
        )}
      </div>

      {source === 'loading' ? (
        <p className="shelf-empty" role="status">
          {p.loading}
        </p>
      ) : cards.length === 0 ? (
        <p className="shelf-empty">{p.empty}</p>
      ) : (
        <ul className="playbook-grid">
          {cards.map((card) => (
            <li key={card.id} className="playbook-card">
              <div className="playbook-card__head">
                <span className="tag">{TRACK_META[card.trackId][lang].name}</span>
                {card.industry && <span className="tag tag--soft">{industryLabel(card.industry)}</span>}
                <span className="tag tag--version">{formatTemplate(p.version, { version: card.version })}</span>
              </div>
              <h2>{card.title}</h2>
              <p className="playbook-card__summary">{card.summary}</p>
              {card.platform.length > 0 && (
                <p className="playbook-card__platform">
                  <span className="field-label">{p.platform}:</span> {card.platform.join(' · ')}
                </p>
              )}
              <p className="playbook-card__when">
                <span className="field-label">{p.whenToUse}:</span> {card.whenToUse}
              </p>
              <div className="playbook-card__steps">
                <span className="field-label">{p.steps}</span>
                <ol>
                  {card.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
              {card.tip && (
                <p className="playbook-card__tip">
                  <strong>{p.tip}:</strong> {card.tip}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
