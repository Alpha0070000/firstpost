import { useRef, useState } from 'react'
import { exampleKey, useStore } from '../state/context'
import { navigate } from '../state/router'
import { TRACK_ORDER } from '../engine/types'
import { TRACK_META } from '../templates/tracks'
import { PLANS } from '../templates/plans'
import { defaultRunway, planProgress, runwayPublished, stepKey } from '../engine/plan'
import { buildExampleProject } from '../examples'
import { sanitizeImportedProject } from '../engine/project'
import { itemsForDay } from '../engine/shelf'
import { SyncShareCard } from '../components/SyncShareCard'
import { formatTemplate } from '../i18n/ui'

export function Plan() {
  const { lang, ui, state, dispatch, scope, project, apply } = useStore()
  const [notice, setNotice] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement | null>(null)

  if (!project) {
    return (
      <div className="empty">
        <h1>{ui.plan.emptyTitle}</h1>
        <p>{ui.plan.emptyText}</p>
        <div className="empty__actions">
          <button type="button" className="btn btn--primary" onClick={() => navigate('wizard')}>
            {ui.home.ctaStart}
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              dispatch({ type: 'SET_EXAMPLE_TRACK', trackId: 'editing' })
            }}
          >
            {ui.home.ctaExample}
          </button>
        </div>
      </div>
    )
  }

  const meta = TRACK_META[project.trackId][lang]
  const plan = PLANS[project.trackId][lang]
  const progress = planProgress(project, plan)
  const currentDay = progress.currentDayIndex >= 0 ? plan[progress.currentDayIndex] : null
  const currentStep = currentDay && progress.currentStepIndex >= 0 ? currentDay.steps[progress.currentStepIndex] : null
  const allDone = progress.currentDayIndex === -1
  const shelfToday = currentDay ? itemsForDay(project.shelf ?? [], currentDay.day).filter((item) => !item.done) : []
  const runway = project.runway && project.runway.length > 0 ? project.runway : defaultRunway()
  const publishedCount = runwayPublished(runway)

  const handleExport = () => {
    const data = JSON.stringify(project, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `firstpost-${project.trackId}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = async (file: File) => {
    try {
      const parsed: unknown = JSON.parse(await file.text())
      const cleaned = sanitizeImportedProject(parsed, lang)
      if (!cleaned) {
        setNotice(ui.plan.importError)
        return
      }
      dispatch({ type: 'CREATE_MINE', project: cleaned })
      setNotice(ui.plan.imported)
    } catch {
      setNotice(ui.plan.importError)
    }
  }

  return (
    <div className="plan-page">
      {scope === 'example' ? (
        <div className="banner banner--example">
          <div className="banner__row">
            <span className="banner__label">{ui.plan.exampleBanner}</span>
            <strong>{TRACK_META[state.exampleTrack][lang].name}</strong>
          </div>
          <div className="banner__row banner__row--wrap">
            <span className="banner__label">{ui.plan.exampleSwitcher}</span>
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
                setNotice(null)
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
            <button
              type="button"
              className="btn btn--ghost btn--small"
              onClick={() => dispatch({ type: 'SET_EXAMPLE_TRACK', trackId: project.trackId })}
            >
              {ui.plan.viewExample}
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--small"
              onClick={() => {
                if (window.confirm(ui.plan.startOverConfirm)) {
                  dispatch({ type: 'DELETE_MINE' })
                  navigate('wizard')
                }
              }}
            >
              {ui.plan.startOver}
            </button>
          </div>
        </div>
      )}

      <header className="page-head">
        <p className="kicker">{meta.platform} · {meta.shape}</p>
        <h1>
          {meta.name} · {ui.nav.plan}
        </h1>
        <p className="page-head__sub">{meta.tagline}</p>
      </header>

      <section className="positioning-card" aria-labelledby="positioning-label">
        <label id="positioning-label" className="field-label" htmlFor="positioning-input">
          {ui.plan.positioningLabel}
        </label>
        <textarea
          id="positioning-input"
          className="input input--area"
          rows={2}
          value={project.positioning}
          placeholder={meta.positioningStarter}
          onChange={(event) => {
            const value = event.target.value
            apply((draft) => {
              draft.positioning = value
            })
          }}
        />
      </section>

      <section className="today-card" aria-labelledby="today-title">
        <p className="kicker" id="today-title">
          {ui.plan.today}
        </p>
        {allDone || !currentDay ? (
          <p className="today-card__done">{ui.plan.todayAllDone}</p>
        ) : (
          <>
            <h2>{formatTemplate(ui.plan.todayDay, { day: currentDay.day, title: currentDay.title })}</h2>
            <p className="today-card__step">
              <strong>{ui.plan.todayNextStep}</strong> {currentStep}
            </p>
            {shelfToday.length > 0 && (
              <div className="today-shelf">
                <span className="field-label">{ui.plan.fromShelf}</span>
                <ul className="plain-list">
                  {shelfToday.slice(0, 3).map((item) => (
                    <li key={item.id}>{item.title}</li>
                  ))}
                </ul>
                <button type="button" className="btn btn--ghost btn--small" onClick={() => navigate('shelf')}>
                  {ui.plan.openShelf} →
                </button>
              </div>
            )}
            <div className="today-card__meta">
              <span className="tag">{formatTemplate(ui.plan.minutes, { min: currentDay.minutes })}</span>
              <button type="button" className="btn btn--primary btn--small" onClick={() => navigate('pack')}>
                {ui.plan.openPack} →
              </button>
            </div>
          </>
        )}
        <div className="progress-line">
          <div className="progress progress--thin" role="progressbar" aria-valuemin={0} aria-valuemax={progress.total} aria-valuenow={progress.done} aria-label={formatTemplate(ui.plan.progress, { done: progress.done, total: progress.total })}>
            <span className="progress__bar" style={{ width: `${progress.total ? (progress.done / progress.total) * 100 : 0}%` }} />
          </div>
          <span className="muted">{formatTemplate(ui.plan.progress, { done: progress.done, total: progress.total })}</span>
        </div>
      </section>

      <ol className="plan-list">
        {plan.map((day, dayIndex) => {
          const done = progress.dayDone[dayIndex]
          const isCurrent = dayIndex === progress.currentDayIndex
          const badge = done ? ui.plan.doneBadge : isCurrent ? ui.plan.currentBadge : ui.plan.laterBadge
          return (
            <li key={day.day} className={`day-card${done ? ' day-card--done' : ''}${isCurrent ? ' day-card--current' : ''}`}>
              <div className="day-card__head">
                <span className="day-badge">{formatTemplate(ui.plan.dayLabel, { day: day.day })}</span>
                <span className={`tag${done ? ' tag--done' : isCurrent ? ' tag--current' : ''}`}>{badge}</span>
                <span className="day-card__minutes">{formatTemplate(ui.plan.minutes, { min: day.minutes })}</span>
              </div>
              <h2>{day.title}</h2>
              <p className="day-card__goal">{day.goal}</p>
              <ul className="step-list">
                {day.steps.map((step, stepIndex) => {
                  const key = stepKey(day.day, stepIndex)
                  const checked = Boolean(project.checks[key])
                  return (
                    <li key={key}>
                      <label className="check">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(event) => {
                            const value = event.target.checked
                            apply((draft) => {
                              if (value) draft.checks[key] = true
                              else delete draft.checks[key]
                            })
                          }}
                        />
                        <span>{step}</span>
                      </label>
                    </li>
                  )
                })}
              </ul>
              <div className="day-card__done">
                <span className="field-label">{ui.plan.doneWhen}</span>
                <ul className="tick-list tick-list--small">
                  {day.doneWhen.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              {day.gate && (
                <p className="gate">
                  <strong>{ui.plan.gate}:</strong> {day.gate}
                </p>
              )}
            </li>
          )
        })}
      </ol>

      <section className="pack-block runway-card" aria-labelledby="runway-title">
        <div className="pack-block__head">
          <h2 id="runway-title">{ui.plan.runwayTitle}</h2>
          <span className={`tag${publishedCount >= 10 ? ' tag--done' : ''}`}>{formatTemplate(ui.plan.runwayProgress, { done: publishedCount })}</span>
        </div>
        <p className="hint">{ui.plan.runwayHint}</p>
        <ol className="runway-list">
          {runway.map((item, index) => {
            const published = item.status === 'published'
            return (
              <li key={item.index} className={`runway-item${published ? ' runway-item--published' : ''}`}>
                <span className="runway-num" aria-hidden="true">
                  {item.index}
                </span>
                <input
                  className="input input--small runway-title"
                  aria-label={formatTemplate(ui.plan.runwayPost, { n: item.index })}
                  placeholder={ui.plan.runwayPlaceholder}
                  value={item.title}
                  onChange={(event) => {
                    const value = event.target.value
                    apply((draft) => {
                      if (!draft.runway || draft.runway.length === 0) draft.runway = defaultRunway()
                      if (draft.runway[index]) draft.runway[index].title = value
                    })
                  }}
                />
                <button
                  type="button"
                  className={`btn btn--small ${published ? 'btn--primary' : 'btn--ghost'}`}
                  aria-pressed={published}
                  onClick={() => {
                    apply((draft) => {
                      if (!draft.runway || draft.runway.length === 0) draft.runway = defaultRunway()
                      const entry = draft.runway[index]
                      if (entry) entry.status = entry.status === 'published' ? 'planned' : 'published'
                    })
                  }}
                >
                  {published ? ui.plan.runwayPublished : ui.plan.runwayMark}
                </button>
              </li>
            )
          })}
        </ol>
      </section>

      <SyncShareCard />

      <footer className="plan-foot">
        <div className="plan-foot__row">
          <button type="button" className="btn btn--ghost btn--small" onClick={handleExport}>
            {ui.plan.exportJson}
          </button>
          <button type="button" className="btn btn--ghost btn--small" onClick={() => fileRef.current?.click()}>
            {ui.plan.importJson}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            aria-label={ui.plan.importJson}
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (file) void handleImport(file)
              event.target.value = ''
            }}
          />
        </div>
        {notice && (
          <p className="notice" role="status">
            {notice}
          </p>
        )}
      </footer>
    </div>
  )
}
