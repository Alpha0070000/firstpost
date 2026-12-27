import { useMemo, useState } from 'react'
import { exampleKey, useStore } from '../state/context'
import { navigate } from '../state/router'
import { TRACK_ORDER } from '../engine/types'
import type { ShelfLane } from '../engine/types'
import { TRACK_META } from '../templates/tracks'
import { SHELF_LANES, makeShelfItems, parseShelfInput, shelfStats } from '../engine/shelf'
import { buildExampleProject } from '../examples'
import { formatTemplate } from '../i18n/ui'

const SAMPLE_EN = [
  'Three ways to write a hook in the first 3 seconds | try it on my next title',
  'How to pick a topic people actually search for',
  'Editing: how to hide jump cuts with a quick zoom | try on my first clip',
].join('\n')

const SAMPLE_ZH = [
  '钩子怎么写：前三秒留住人的三种开头 | 下一条标题试试',
  '怎么选一个观众真的会搜的选题',
  '剪辑：怎么用一个推镜藏住跳剪 | 第一条视频试试',
].join('\n')

export function Shelf() {
  const { lang, ui, state, dispatch, scope, project, apply } = useStore()
  const [text, setText] = useState('')
  const parsedPreview = useMemo(() => parseShelfInput(text), [text])

  if (!project) {
    return (
      <div className="empty">
        <h1>{ui.shelf.emptyTitleNoProject}</h1>
        <p>{ui.shelf.emptyTextNoProject}</p>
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
  const s = ui.shelf
  const items = project.shelf ?? []
  const stats = shelfStats(items, project.trackId)
  const maxCount = Math.max(1, ...SHELF_LANES.map((lane) => stats.counts[lane]))

  const addItems = () => {
    const parsed = parseShelfInput(text)
    if (parsed.length === 0) return
    apply((draft) => {
      if (!draft.shelf) draft.shelf = []
      draft.shelf.push(...makeShelfItems(parsed, draft.shelf.length))
    })
    setText('')
  }

  const toggle = (id: string) => {
    apply((draft) => {
      const item = draft.shelf.find((entry) => entry.id === id)
      if (item) item.done = !item.done
    })
  }

  const remove = (id: string) => {
    apply((draft) => {
      draft.shelf = draft.shelf.filter((entry) => entry.id !== id)
    })
  }

  return (
    <div className="shelf-page">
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
        <h1>{ui.nav.shelf}</h1>
        <p className="page-head__sub">{s.sub}</p>
      </header>

      <section className="shelf-summary" aria-label={formatTemplate(s.summaryLine, { total: stats.total, done: stats.done, waiting: stats.waiting })}>
        <div className="stat-row">
          <div className="stat">
            <span className="stat__num">{stats.total}</span>
            <span className="stat__label">{s.savedLabel}</span>
          </div>
          <div className="stat">
            <span className="stat__num">{stats.done}</span>
            <span className="stat__label">{s.turnedLabel}</span>
          </div>
          <div className="stat">
            <span className="stat__num">{stats.waiting}</span>
            <span className="stat__label">{s.waitingLabel}</span>
          </div>
        </div>
        <p className="shelf-summary__line">{formatTemplate(s.summaryLine, { total: stats.total, done: stats.done, waiting: stats.waiting })}</p>
      </section>

      <section className="pack-block" aria-labelledby="shelf-add-title">
        <h2 id="shelf-add-title">{s.addTitle}</h2>
        <p className="hint">{s.addHint}</p>
        <label className="sr-only" htmlFor="shelf-input">
          {s.addTitle}
        </label>
        <textarea
          id="shelf-input"
          className="input input--area"
          rows={4}
          value={text}
          placeholder={s.addPlaceholder}
          onChange={(event) => setText(event.target.value)}
        />
        <div className="shelf-add__row">
          <button type="button" className="btn btn--primary" disabled={parsedPreview.length === 0} onClick={addItems}>
            {parsedPreview.length > 0 ? formatTemplate(s.addButtonCount, { n: parsedPreview.length }) : s.addButton}
          </button>
          <button type="button" className="btn btn--ghost btn--small" onClick={() => setText(lang === 'zh' ? SAMPLE_ZH : SAMPLE_EN)}>
            {s.sample}
          </button>
        </div>
      </section>

      {stats.total === 0 ? (
        <p className="shelf-empty">{s.empty}</p>
      ) : (
        <>
          <section className="pack-block" aria-labelledby="shelf-list-title">
            <h2 id="shelf-list-title">{s.listTitle}</h2>
            <ul className="shelf-list">
              {items.map((item) => {
                const safeUrl = /^https?:\/\//i.test(item.url) ? item.url : ''
                return (
                  <li key={item.id} className={`shelf-item${item.done ? ' shelf-item--done' : ''}`}>
                    <label className="check shelf-item__check">
                      <input type="checkbox" checked={item.done} onChange={() => toggle(item.id)} />
                      <span className="sr-only">{`${item.title} — ${s.doneLabel}`}</span>
                    </label>
                    <div className="shelf-item__body">
                      <div className="shelf-item__title">{item.title}</div>
                      {item.note && <p className="shelf-item__note">{item.note}</p>}
                      <div className="shelf-item__tags">
                        <span className="tag">{s.lanes[item.lane as ShelfLane]}</span>
                        <span className="tag tag--soft">{formatTemplate(s.dayTag, { day: item.day })}</span>
                        {safeUrl && (
                          <a className="shelf-item__link" href={safeUrl} target="_blank" rel="noreferrer noopener">
                            {s.openLink} ↗
                            <span className="sr-only"> {ui.about.newTab}</span>
                          </a>
                        )}
                      </div>
                      <p className="shelf-item__action">
                        <span className="field-label">{s.actionLabel}:</span> {s.actions[item.lane]}
                      </p>
                    </div>
                    <button type="button" className="icon-btn" aria-label={s.remove} title={s.remove} onClick={() => remove(item.id)}>
                      ✕
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>

          <section className="pack-block shelf-coverage" aria-labelledby="shelf-coverage-title">
            <h2 id="shelf-coverage-title">{s.distributionTitle}</h2>
            <ul className="lane-bars">
              {SHELF_LANES.filter((lane) => stats.counts[lane] > 0).map((lane) => (
                <li key={lane}>
                  <span className="lane-bars__label">{s.lanes[lane]}</span>
                  <span className="lane-bars__track" aria-hidden="true">
                    <span className="lane-bars__fill" style={{ width: `${(stats.counts[lane] / maxCount) * 100}%` }} />
                  </span>
                  <span className="lane-bars__num">{stats.counts[lane]}</span>
                </li>
              ))}
            </ul>
            <h3 className="shelf-coverage__gaps-title">{s.gapsTitle}</h3>
            {stats.gaps.length === 0 ? (
              <p className="hint">{s.gapsNone}</p>
            ) : (
              <>
                <p className="hint">{s.gapsText}</p>
                <div className="chip-row">
                  {stats.gaps.map((lane) => (
                    <span key={lane} className="chip chip--gap">
                      {s.lanes[lane]}
                    </span>
                  ))}
                </div>
              </>
            )}
          </section>
        </>
      )}
    </div>
  )
}
