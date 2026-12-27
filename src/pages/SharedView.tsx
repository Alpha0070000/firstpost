import { useEffect, useState } from 'react'
import { navigate, shareSlugFromHash } from '../state/router'
import { TRACK_META } from '../templates/tracks'
import { PLANS } from '../templates/plans'
import { isVideoTrack } from '../engine/types'
import type { Project } from '../engine/types'
import { computeTimings, formatSeconds, readingUnits } from '../engine/timing'
import { packTotals } from '../engine/pack'
import { planProgress } from '../engine/plan'
import { UI, formatTemplate } from '../i18n/ui'
import { fetchSharedSnapshot, getCloudClient } from '../cloud/api'
import type { ShareSnapshot } from '../engine/share'

type ViewState =
  | { status: 'loading' }
  | { status: 'notfound' }
  | { status: 'ready'; snapshot: ShareSnapshot; updatedAt: string }

export function SharedView() {
  const slug = shareSlugFromHash(window.location.hash)
  const [view, setView] = useState<ViewState>({ status: 'loading' })

  useEffect(() => {
    let cancelled = false
    const run = async () => {
      const client = getCloudClient()
      const payload = client ? await fetchSharedSnapshot(client, slug).catch(() => null) : null
      if (cancelled) return
      if (payload) setView({ status: 'ready', snapshot: payload.snapshot, updatedAt: payload.updatedAt })
      else setView({ status: 'notfound' })
    }
    void run()
    return () => {
      cancelled = true
    }
  }, [slug])

  if (view.status === 'loading') {
    const t = UI.en
    return (
      <div className="shared-page">
        <p className="shelf-empty" role="status">
          {t.shareView.loading}
        </p>
      </div>
    )
  }

  if (view.status === 'notfound') {
    const t = UI.en
    return (
      <div className="shared-page">
        <header className="shared-head">
          <a className="brand" href="#/">
            FirstPost<span className="brand__dot" aria-hidden="true" />
          </a>
        </header>
        <p className="banner banner--info" role="alert">
          {t.shareView.notFound}
        </p>
        <button type="button" className="btn btn--primary" onClick={() => navigate('wizard')}>
          {t.shareView.cta} →
        </button>
      </div>
    )
  }

  const snap = view.snapshot
  const locale = snap.locale
  const t = UI[locale]
  const sv = t.shareView
  const meta = TRACK_META[snap.trackId][locale]
  const video = isVideoTrack(snap.trackId)
  const plan = PLANS[snap.trackId][locale]
  const progress = planProgress({ checks: snap.checks } as Project, plan)
  const timing = video ? computeTimings(snap.pack.lines, locale) : null
  const totals = packTotals({ trackId: snap.trackId, pack: snap.pack } as Project, locale)

  return (
    <div className="shared-page">
      <header className="shared-head">
        <a className="brand" href="#/">
          FirstPost<span className="brand__dot" aria-hidden="true" />
        </a>
        <button type="button" className="btn btn--primary btn--small" onClick={() => navigate('wizard')}>
          {sv.cta} →
        </button>
      </header>

      <p className="kicker">
        {sv.kicker} · {meta.name}
      </p>
      <h1 className="shared-title">{snap.pack.topic.title || meta.name}</h1>
      <p className="page-head__sub">{snap.positioning}</p>
      <p className="banner banner--info">{sv.banner}</p>
      <p className="hint">
        {formatTemplate(sv.updated, { date: view.updatedAt.slice(0, 10) })} · {meta.platform}
      </p>

      <section className="pack-block" aria-labelledby="shared-plan-title">
        <div className="pack-block__head">
          <h2 id="shared-plan-title">{sv.planTitle}</h2>
          <span className="tag">{formatTemplate(sv.progress, { done: progress.done, total: progress.total })}</span>
        </div>
        <ol className="shared-plan">
          {plan.map((day, dayIndex) => (
            <li key={day.day} className={`shared-day${progress.dayDone[dayIndex] ? ' shared-day--done' : ''}`}>
              <div className="shared-day__head">
                <span className="day-badge">{formatTemplate(t.plan.dayLabel, { day: day.day })}</span>
                <strong>{day.title}</strong>
              </div>
              <ul className="shared-steps">
                {day.steps.map((step, stepIndex) => {
                  const checked = Boolean(snap.checks[`d${day.day}s${stepIndex}`])
                  return (
                    <li key={stepIndex} className={checked ? 'shared-step shared-step--done' : 'shared-step'}>
                      <span aria-hidden="true">{checked ? '✓' : '○'}</span> {step}
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="pack-block" aria-labelledby="shared-pack-title">
        <div className="pack-block__head">
          <h2 id="shared-pack-title">{sv.packTitle}</h2>
          <span className="tag">{meta.name}</span>
        </div>

        <h3>{meta.anchorTitle}</h3>
        <ul className="plain-list">
          {snap.pack.anchor.map((field, index) => (
            <li key={`${field.label}-${index}`}>
              <strong>{field.label}:</strong> {field.value}
            </li>
          ))}
        </ul>

        <h3>{sv.topics}</h3>
        <dl className="shared-topic">
          <div>
            <dt>{t.pack.fieldTitle}</dt>
            <dd>{snap.pack.topic.title}</dd>
          </div>
          <div>
            <dt>{t.pack.fieldWho}</dt>
            <dd>{snap.pack.topic.who}</dd>
          </div>
          <div>
            <dt>{t.pack.fieldWhy}</dt>
            <dd>{snap.pack.topic.why}</dd>
          </div>
          <div>
            <dt>{t.pack.fieldAngle}</dt>
            <dd>{snap.pack.topic.angle}</dd>
          </div>
        </dl>

        <h3>{sv.titles}</h3>
        <ol className="shared-titles">
          {snap.pack.titles.map((title, index) => (
            <li key={index}>{title}</li>
          ))}
        </ol>

        <h3>{video ? sv.scriptVideo : sv.scriptArticle}</h3>
        {video && timing ? (
          <>
            <div className="timing-bar">
              <span className="tag">
                {formatTemplate(sv.totalVideo, { total: formatSeconds(timing.total, locale), range: totals.targetRange })}
              </span>
            </div>
            <ol className="lines shared-lines">
              {snap.pack.lines.map((line, index) => {
                const tm = timing.lines[index]
                const shot = [line.shotSize, line.visual].filter(Boolean).join(' — ')
                return (
                  <li key={line.id} className="line-card">
                    <div className="line-card__head">
                      <span className="line-num">{formatTemplate(t.pack.line, { n: index + 1 })}</span>
                      <span className="tag">{t.role[line.role]}</span>
                      <span className="tag">{formatSeconds(tm.seconds, locale)}</span>
                    </div>
                    <p className="shared-line-text">{line.text}</p>
                    {(shot || line.subtitle) && (
                      <p className="hint">
                        {[shot ? `${t.pack.shotSize}: ${shot}` : '', line.subtitle ? `${t.pack.subtitle}: ${line.subtitle}` : ''].filter(Boolean).join(' · ')}
                      </p>
                    )}
                  </li>
                )
              })}
            </ol>
          </>
        ) : (
          snap.pack.lines.map((line, index) => (
            <div key={line.id} className="shared-section">
              <h4>
                {index + 1}. {line.heading}
              </h4>
              <p>{line.text}</p>
              <span className="hint">
                {t.role[line.role]} · {readingUnits(line.text, locale)} {t.pack.unit}
              </span>
            </div>
          ))
        )}

        <h3>{sv.coverTitle}</h3>
        <ul className="plain-list">
          <li>
            {t.pack.coverMain}: {snap.pack.cover.main}
          </li>
          <li>
            {t.pack.coverSub}: {snap.pack.cover.sub}
          </li>
          <li>
            {t.pack.coverCorner}: {snap.pack.cover.corner}
          </li>
        </ul>

        <h3>{sv.checklistTitle}</h3>
        <ul className="checklist">
          {snap.pack.checklist.map((item) => (
            <li key={item.id}>
              <label className="check">
                <input type="checkbox" checked={item.done} disabled readOnly />
                <span>{item.text}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <p className="method-note">
        {sv.footer} · <a href="#/">{t.nav.home}</a>
      </p>
    </div>
  )
}
