import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { exampleKey, useStore } from '../state/context'
import { navigate } from '../state/router'
import { TRACK_ORDER } from '../engine/types'
import type { ReviewMetrics, VariableKey } from '../engine/types'
import { TRACK_META } from '../templates/tracks'
import { diagnose, diagnoseAll, makeReviewEntry, reviewSummary, VARIABLE_KEYS } from '../engine/review'
import type { Diagnosis, ReviewWithDiagnosis } from '../engine/review'
import { buildExampleProject } from '../examples'
import { formatTemplate } from '../i18n/ui'
import type { Ui } from '../i18n/ui'

interface FormState {
  label: string
  views: string
  likes: string
  saves: string
  comments: string
  follows: string
  completion: string
  redemptions: string
  visits: string
}

const EMPTY_FORM: FormState = { label: '', views: '', likes: '', saves: '', comments: '', follows: '', completion: '', redemptions: '', visits: '' }

function toNumber(value: string): number {
  const trimmed = value.trim()
  if (trimmed === '') return 0
  const n = Number(trimmed)
  return Number.isFinite(n) && n >= 0 ? n : 0
}

function formatCount(n: number, lang: 'en' | 'zh'): string {
  return Math.round(n).toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US')
}

function ReviewChart({ analyses, ui, lang }: { analyses: ReviewWithDiagnosis[]; ui: Ui; lang: 'en' | 'zh' }) {
  const views = analyses.map((a) => a.entry.metrics.views)
  const max = Math.max(1, ...views)
  const sorted = [...views].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  const medianValue = sorted.length === 0 ? 0 : sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
  const scale = 0.8
  return (
    <figure className="review-chart">
      <figcaption className="review-chart__title">{ui.review.chartTitle}</figcaption>
      <div
        className="review-chart__plot"
        role="img"
        aria-label={formatTemplate(ui.review.chartAria, { n: views.length, median: formatCount(medianValue, lang) })}
      >
        <div className="review-chart__cols">
          {analyses.map((a) => (
            <div key={a.entry.id} className="review-chart__col" title={`${a.entry.label}: ${formatCount(a.entry.metrics.views, lang)}`}>
              <span className="review-chart__value">{formatCount(a.entry.metrics.views, lang)}</span>
              <span className="review-chart__bar" style={{ height: `${Math.max(2, (a.entry.metrics.views / max) * scale * 100)}%` }} />
            </div>
          ))}
          {medianValue > 0 && (
            <span className="review-chart__median" style={{ bottom: `${(medianValue / max) * scale * 100}%` }}>
              <span>{formatTemplate(ui.review.chartMedian, { median: formatCount(medianValue, lang) })}</span>
            </span>
          )}
        </div>
        <div className="review-chart__xrow" aria-hidden="true">
          {analyses.map((a) => (
            <span key={a.entry.id}>#{a.index + 1}</span>
          ))}
        </div>
      </div>
    </figure>
  )
}

function deltaText(d: Diagnosis, ui: Ui): string {
  if (d.viewsDeltaPct === null) return ''
  if (d.viewsDeltaPct > 0) return formatTemplate(ui.review.above, { pct: d.viewsDeltaPct })
  if (d.viewsDeltaPct < 0) return formatTemplate(ui.review.below, { pct: Math.abs(d.viewsDeltaPct) })
  return ui.review.flat
}

function MetricsChips({ metrics, ui, lang }: { metrics: ReviewMetrics; ui: Ui; lang: 'en' | 'zh' }) {
  return (
    <div className="review-item__metrics">
      <span className="tag">
        {ui.review.views}: {formatCount(metrics.views, lang)}
      </span>
      <span className="tag">
        {ui.review.likes}: {formatCount(metrics.likes, lang)}
      </span>
      <span className="tag">
        {ui.review.saves}: {formatCount(metrics.saves, lang)}
      </span>
      <span className="tag">
        {ui.review.comments}: {formatCount(metrics.comments, lang)}
      </span>
      <span className="tag">
        {ui.review.follows}: {formatCount(metrics.follows, lang)}
      </span>
      {metrics.completion !== null && (
        <span className="tag">
          {ui.review.completionShort}: {metrics.completion}%
        </span>
      )}
      {metrics.redemptions != null && (
        <span className="tag">
          {ui.review.redemptionsShort}: {formatCount(metrics.redemptions, lang)}
        </span>
      )}
      {metrics.visits != null && (
        <span className="tag">
          {ui.review.visitsShort}: {formatCount(metrics.visits, lang)}
        </span>
      )}
    </div>
  )
}

export function Review() {
  const { lang, ui, state, dispatch, scope, project, apply } = useStore()
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const analyses = useMemo(() => (project ? diagnoseAll(project.reviews ?? []) : []), [project])
  const summary = useMemo(() => (project ? reviewSummary(project.reviews ?? []) : null), [project])

  if (!project) {
    return (
      <div className="empty">
        <h1>{ui.review.emptyTitleNoProject}</h1>
        <p>{ui.review.emptyTextNoProject}</p>
        <div className="empty__actions">
          <button type="button" className="btn btn--primary" onClick={() => navigate('wizard')}>
            {ui.home.ctaStart}
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => dispatch({ type: 'SET_EXAMPLE_TRACK', trackId: 'editing' })}>
            {ui.home.ctaExample}
          </button>
        </div>
      </div>
    )
  }

  const meta = TRACK_META[project.trackId][lang]
  const r = ui.review
  const isLocal = project.trackId === 'local'
  const reviews = project.reviews ?? []
  const latest = analyses.length > 0 ? analyses[analyses.length - 1] : null

  const setField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (error) setError(null)
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const viewsRaw = form.views.trim()
    const viewsNum = Number(viewsRaw)
    if (viewsRaw === '' || !Number.isFinite(viewsNum) || viewsNum < 0 || !Number.isInteger(viewsNum)) {
      setError(r.formError)
      return
    }
    const completion = form.completion.trim() === '' ? null : Math.min(100, toNumber(form.completion))
    const metrics: ReviewMetrics = {
      views: viewsNum,
      likes: Math.round(toNumber(form.likes)),
      saves: Math.round(toNumber(form.saves)),
      comments: Math.round(toNumber(form.comments)),
      follows: Math.round(toNumber(form.follows)),
      completion,
      ...(isLocal
        ? {
            redemptions: form.redemptions.trim() === '' ? null : Math.round(toNumber(form.redemptions)),
            visits: form.visits.trim() === '' ? null : Math.round(toNumber(form.visits)),
          }
        : {}),
    }
    const fallbackLabel = lang === 'zh' ? `第 ${reviews.length + 1} 条` : `Post ${reviews.length + 1}`
    const label = form.label.trim() || fallbackLabel
    const provisional = diagnose({ id: 'tmp', createdAt: '', label, metrics, nextVariable: 'takeaway' }, reviews)
    const entry = makeReviewEntry(label, metrics, provisional.suggestedVariable)
    apply((draft) => {
      if (!draft.reviews) draft.reviews = []
      draft.reviews.push(entry)
    })
    setForm(EMPTY_FORM)
    setNotice(r.added)
  }

  const remove = (id: string) => {
    apply((draft) => {
      draft.reviews = draft.reviews.filter((entry) => entry.id !== id)
    })
  }

  const setVariable = (id: string, variable: VariableKey) => {
    apply((draft) => {
      const entry = draft.reviews.find((item) => item.id === id)
      if (entry) entry.nextVariable = variable
    })
  }

  return (
    <div className="review-page">
      {scope === 'example' ? (
        <div className="banner banner--example">
          <div className="banner__row banner__row--wrap">
            <span className="banner__label">{ui.plan.exampleBanner}</span>
            <div className="chip-row" role="group" aria-label={ui.plan.exampleSwitcher}>
              {TRACK_ORDER.map((trackId) => (
                <button
                  key={trackId}
                  type="button"
                  className={`chip${state.exampleTrack === trackId ? ' chip--active' : ''}`}
                  aria-pressed={state.exampleTrack === trackId}
                  onClick={() => dispatch({ type: 'SET_EXAMPLE_TRACK', trackId })}
                >
                  {TRACK_META[trackId][lang].name}
                </button>
              ))}
            </div>
          </div>
          <div className="banner__row banner__row--wrap">
            <button
              type="button"
              className="btn btn--ghost btn--small"
              onClick={() => {
                const key = exampleKey(lang, state.exampleTrack)
                dispatch({ type: 'RESET_EXAMPLE', key, project: buildExampleProject(state.exampleTrack, lang) })
              }}
            >
              ↺ {ui.plan.resetExample}
            </button>
            <button type="button" className="btn btn--primary btn--small" onClick={() => navigate('wizard')}>
              {ui.plan.startMine} →
            </button>
          </div>
        </div>
      ) : (
        <div className="project-bar">
          <div className="banner__row banner__row--wrap">
            <span className="tag tag--mine">{ui.plan.myProject}</span>
            <strong>{meta.name}</strong>
            {project.topicNote && <span className="muted">· {project.topicNote}</span>}
          </div>
          <div className="banner__row banner__row--wrap">
            <button type="button" className="btn btn--ghost btn--small" onClick={() => dispatch({ type: 'SET_EXAMPLE_TRACK', trackId: project.trackId })}>
              {ui.plan.viewExample}
            </button>
          </div>
        </div>
      )}

      <header className="page-head">
        <p className="kicker">{meta.name}</p>
        <h1>{ui.nav.review}</h1>
        <p className="page-head__sub">{r.sub}</p>
      </header>

      <section className="pack-block" aria-labelledby="review-form-title">
        <h2 id="review-form-title">{r.formTitle}</h2>
        <p className="hint">{r.formHint}</p>
        <form className="review-form" onSubmit={submit} noValidate>
          <label className="field review-form__wide">
            <span className="field-label">{r.labelLabel}</span>
            <input className="input" value={form.label} placeholder={r.labelPlaceholder} onChange={(event) => setField('label', event.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">{r.views}</span>
            <input
              className="input"
              inputMode="numeric"
              value={form.views}
              placeholder="0"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? 'review-error' : undefined}
              onChange={(event) => setField('views', event.target.value)}
            />
          </label>
          <label className="field">
            <span className="field-label">{r.likes}</span>
            <input className="input" inputMode="numeric" value={form.likes} placeholder="0" onChange={(event) => setField('likes', event.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">{r.saves}</span>
            <input className="input" inputMode="numeric" value={form.saves} placeholder="0" onChange={(event) => setField('saves', event.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">{r.comments}</span>
            <input className="input" inputMode="numeric" value={form.comments} placeholder="0" onChange={(event) => setField('comments', event.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">{r.follows}</span>
            <input className="input" inputMode="numeric" value={form.follows} placeholder="0" onChange={(event) => setField('follows', event.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">{r.completion}</span>
            <input className="input" inputMode="numeric" value={form.completion} placeholder="—" onChange={(event) => setField('completion', event.target.value)} />
          </label>
          {isLocal && (
            <>
              <label className="field">
                <span className="field-label">{r.redemptions}</span>
                <input className="input" inputMode="numeric" value={form.redemptions} placeholder="—" onChange={(event) => setField('redemptions', event.target.value)} />
              </label>
              <label className="field">
                <span className="field-label">{r.visits}</span>
                <input className="input" inputMode="numeric" value={form.visits} placeholder="—" onChange={(event) => setField('visits', event.target.value)} />
              </label>
            </>
          )}
          <div className="review-form__actions">
            <button type="submit" className="btn btn--primary">
              {r.submit}
            </button>
            {notice && (
              <span className="notice" role="status">
                {notice}
              </span>
            )}
          </div>
          {error && (
            <p className="form-error" id="review-error" role="alert">
              {error}
            </p>
          )}
        </form>
      </section>

      {latest && summary ? (
        <>
          <section className="pack-block review-latest" aria-labelledby="review-latest-title">
            <h2 id="review-latest-title">{r.latestTitle}</h2>
            <p className="review-latest__label">{latest.entry.label}</p>
            <p className="review-latest__diagnosis">{r.diagnoses[latest.diagnosis.key]}</p>
            <p className="hint">
              {latest.diagnosis.baseline !== null
                ? `${formatTemplate(r.baseline, { median: formatCount(latest.diagnosis.baseline, lang) })} · ${deltaText(latest.diagnosis, ui)}`
                : r.noBaseline}
              {latest.diagnosis.engagementRate !== null && ` · ${formatTemplate(r.engagement, { rate: (latest.diagnosis.engagementRate * 100).toFixed(1) })}`}
            </p>
            <div className="review-latest__next">
              <span className="field-label">{r.nextVariableTitle}</span>
              <strong>{r.variables[latest.entry.nextVariable]}</strong>
              <select
                className="select"
                aria-label={r.nextVariableTitle}
                value={latest.entry.nextVariable}
                onChange={(event) => setVariable(latest.entry.id, event.target.value as VariableKey)}
              >
                {VARIABLE_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {r.variables[key]}
                  </option>
                ))}
              </select>
            </div>
          </section>

          <section className="pack-block" aria-label={r.chartTitle}>
            <div className="stat-row stat-row--small">
              <div className="stat">
                <span className="stat__num">{summary.count}</span>
                <span className="stat__label">{r.postsLogged}</span>
              </div>
              <div className="stat">
                <span className="stat__num">{formatCount(summary.medianViews, lang)}</span>
                <span className="stat__label">{r.medianViewsLabel}</span>
              </div>
              {summary.medianEngagementPct !== null && (
                <div className="stat">
                  <span className="stat__num">{summary.medianEngagementPct}%</span>
                  <span className="stat__label">{r.medianEngagementLabel}</span>
                </div>
              )}
            </div>
            <ReviewChart analyses={analyses} ui={ui} lang={lang} />
          </section>

          <section className="pack-block" aria-labelledby="review-history-title">
            <h2 id="review-history-title">{r.historyTitle}</h2>
            <ul className="review-list">
              {[...analyses].reverse().map((a) => (
                <li key={a.entry.id} className="review-item">
                  <div className="review-item__head">
                    <span className="review-item__index">#{a.index + 1}</span>
                    <strong className="review-item__label">{a.entry.label}</strong>
                    <span className="review-item__date">{a.entry.createdAt.slice(0, 10)}</span>
                    <button type="button" className="icon-btn" aria-label={r.delete} title={r.delete} onClick={() => remove(a.entry.id)}>
                      ✕
                    </button>
                  </div>
                  <MetricsChips metrics={a.entry.metrics} ui={ui} lang={lang} />
                  <p className="review-item__diagnosis">{r.diagnoses[a.diagnosis.key]}</p>
                  <div className="review-item__meta">
                    {a.diagnosis.baseline !== null ? (
                      <span className="hint">
                        {formatTemplate(r.baseline, { median: formatCount(a.diagnosis.baseline, lang) })} · {deltaText(a.diagnosis, ui)}
                      </span>
                    ) : (
                      <span className="hint">{r.noBaseline}</span>
                    )}
                    <label className="review-item__variable">
                      <span className="field-label">{r.nextVariableTitle}</span>
                      <select
                        className="select"
                        aria-label={`${a.entry.label} — ${r.nextVariableTitle}`}
                        value={a.entry.nextVariable}
                        onChange={(event) => setVariable(a.entry.id, event.target.value as VariableKey)}
                      >
                        {VARIABLE_KEYS.map((key) => (
                          <option key={key} value={key}>
                            {r.variables[key]}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : (
        <p className="shelf-empty">{r.historyEmpty}</p>
      )}

      <p className="method-note">{r.hints}</p>
    </div>
  )
}
