import { useMemo } from 'react'
import { exampleKey, useStore } from '../state/context'
import { navigate } from '../state/router'
import { TRACK_ORDER, isVideoTrack } from '../engine/types'
import type { Locale, PackLine, Role } from '../engine/types'
import { TRACK_META } from '../templates/tracks'
import { computeTimings, formatSeconds, readingUnits } from '../engine/timing'
import { hookSeconds, packToMarkdown, packTotals } from '../engine/pack'
import { buildExampleProject } from '../examples'
import { formatTemplate } from '../i18n/ui'
import type { Ui } from '../i18n/ui'
import { CopyButton } from '../components/CopyButton'
import { lintTexts, lintUnitLabel } from '../engine/linter'
import type { LintNote } from '../engine/linter'
import { buildHandoff } from '../engine/handoff'

const VIDEO_ROLES: Role[] = ['hook', 'problem', 'point', 'turn', 'close']
const ARTICLE_ROLES: Role[] = ['hook', 'context', 'point', 'turn', 'close']

function downloadText(filename: string, text: string, mime: string) {
  const blob = new Blob([text], { type: mime })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

function lintNoteText(note: LintNote, lang: Locale, ui: Ui): string {
  const params = note.params ?? {}
  switch (note.kind) {
    case 'cliche':
      return formatTemplate(ui.pack.lintCliche, { n: params.n ?? '', phrase: params.phrase ?? '' })
    case 'long':
      return formatTemplate(ui.pack.lintLong, { n: params.n ?? '', count: params.count ?? '', unit: lintUnitLabel(String(params.unit ?? 'words'), lang) })
    case 'filler':
      return formatTemplate(ui.pack.lintFiller, { n: params.n ?? '', count: params.count ?? '' })
    case 'promise':
      return formatTemplate(ui.pack.lintPromise, { n: params.n ?? '', phrase: params.phrase ?? '' })
    case 'hook':
      return formatTemplate(ui.pack.lintHook, { seconds: formatSeconds(Number(params.seconds ?? 0), lang) })
    case 'cta':
      return ui.pack.lintCta
  }
}

export function Pack() {
  const { lang, ui, state, dispatch, scope, project, apply } = useStore()

  const video = project ? isVideoTrack(project.trackId) : false
  const timing = useMemo(
    () => (project && video ? computeTimings(project.pack.lines, lang) : null),
    [project, video, lang],
  )
  const lintNotes = useMemo(
    () => (project ? lintTexts(project.pack.lines.map((line) => line.text), lang, isVideoTrack(project.trackId)) : []),
    [project, lang],
  )
  const handoff = useMemo(() => (project ? buildHandoff(project, lang) : null), [project, lang])

  if (!project) {
    return (
      <div className="empty">
        <h1>{ui.pack.emptyTitle}</h1>
        <p>{ui.pack.emptyText}</p>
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
  const pack = project.pack
  const totals = packTotals(project, lang)
  const hookSec = hookSeconds(project, lang)
  const firstLineText = pack.lines[0]?.text.trim() ?? ''
  const roles = video ? VIDEO_ROLES : ARTICLE_ROLES
  const titleHints = [ui.pack.titleHint1, ui.pack.titleHint2, ui.pack.titleHint3]

  const updateLine = (id: string, patch: Partial<PackLine>) => {
    apply((draft) => {
      const line = draft.pack.lines.find((item) => item.id === id)
      if (line) Object.assign(line, patch)
    })
  }

  const moveLine = (index: number, direction: -1 | 1) => {
    apply((draft) => {
      const j = index + direction
      if (j < 0 || j >= draft.pack.lines.length) return
      const lines = draft.pack.lines
      const tmp = lines[index]
      lines[index] = lines[j]
      lines[j] = tmp
    })
  }

  const addLine = () => {
    apply((draft) => {
      const id = `l${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`
      if (video) {
        draft.pack.lines.push({ id, role: 'point', text: '', shotSize: '', visual: '', subtitle: '' })
      } else {
        draft.pack.lines.push({ id, role: 'point', heading: '', text: '' })
      }
    })
  }

  const removeLine = (id: string) => {
    apply((draft) => {
      if (draft.pack.lines.length > 1) {
        draft.pack.lines = draft.pack.lines.filter((line) => line.id !== id)
      }
    })
  }

  const blockAnchor = () => pack.anchor.map((field) => `- ${field.label}: ${field.value}`).join('\n')
  const blockTopic = () =>
    [
      `- ${ui.pack.fieldTitle}: ${pack.topic.title}`,
      `- ${ui.pack.fieldWho}: ${pack.topic.who}`,
      `- ${ui.pack.fieldWhy}: ${pack.topic.why}`,
      `- ${ui.pack.fieldAngle}: ${pack.topic.angle}`,
      '',
      ...pack.backups.map((b, i) => `- ${formatTemplate(ui.pack.backupN, { n: i + 1 })}: ${b.title} — ${b.angle}`),
    ].join('\n')
  const blockTitles = () => pack.titles.map((title, i) => `${i + 1}. ${title}`).join('\n')
  const blockScript = () => {
    if (video && timing) {
      return pack.lines
        .map((line, i) => {
          const t = timing.lines[i]
          const shot = [line.shotSize, line.visual].filter(Boolean).join(' — ')
          return `${i + 1}. [${ui.role[line.role]} · ${formatSeconds(t.seconds, lang)}] ${line.text}${shot ? `\n   (${shot})` : ''}`
        })
        .join('\n')
    }
    return pack.lines.map((line, i) => `${i + 1}. ${line.heading ?? ''}\n${line.text}`).join('\n\n')
  }
  const blockCover = () => [`${ui.pack.coverMain}: ${pack.cover.main}`, `${ui.pack.coverSub}: ${pack.cover.sub}`, `${ui.pack.coverCorner}: ${pack.cover.corner}`].join('\n')
  const blockChecklist = () => pack.checklist.map((item) => `- [${item.done ? 'x' : ' '}] ${item.text}`).join('\n')

  const statusLabel = totals.status === 'in' ? ui.pack.inRange : totals.status === 'short' ? ui.pack.tooShort : totals.status === 'long' ? ui.pack.tooLong : ''

  return (
    <div className="pack-page">
      {scope === 'example' ? (
        <div className="banner banner--example">
          <div className="banner__row banner__row--wrap">
            <span className="banner__label">{ui.pack.exampleBanner}</span>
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
            <button type="button" className="btn btn--ghost btn--small" onClick={() => navigate('plan')}>
              ← {ui.nav.plan}
            </button>
          </div>
        </div>
      )}

      <header className="page-head">
        <p className="kicker">
          {meta.platform} · {meta.shape}
        </p>
        <h1>{ui.nav.pack}</h1>
        <p className="structure">
          <strong>{ui.pack.structureNote}:</strong> {meta.structureNote}
        </p>
      </header>

      {/* Anchor ------------------------------------------------------------ */}
      <section className="pack-block" aria-labelledby="anchor-title">
        <div className="pack-block__head">
          <h2 id="anchor-title">{meta.anchorTitle}</h2>
          <CopyButton getText={blockAnchor} />
        </div>
        <p className="hint">{ui.pack.anchorHint}</p>
        <div className="anchor-grid">
          {pack.anchor.map((field, index) => (
            <label className="field" key={`${field.label}-${index}`}>
              <span className="field-label">{field.label}</span>
              <input
                className="input"
                value={field.value}
                onChange={(event) => {
                  const value = event.target.value
                  apply((draft) => {
                    draft.pack.anchor[index].value = value
                  })
                }}
              />
            </label>
          ))}
        </div>
      </section>

      {/* Topic card ------------------------------------------------------- */}
      <section className="pack-block" aria-labelledby="topic-title">
        <div className="pack-block__head">
          <h2 id="topic-title">{ui.pack.topicTitle}</h2>
          <CopyButton getText={blockTopic} />
        </div>
        <div className="topic-main">
          <h3>{ui.pack.topicMain}</h3>
          <label className="field">
            <span className="field-label">{ui.pack.fieldTitle}</span>
            <textarea
              className="input input--area"
              rows={2}
              value={pack.topic.title}
              onChange={(event) => {
                const value = event.target.value
                apply((draft) => {
                  draft.pack.topic.title = value
                })
              }}
            />
          </label>
          <div className="topic-grid">
            <label className="field">
              <span className="field-label">{ui.pack.fieldWho}</span>
              <textarea
                className="input input--area"
                rows={2}
                value={pack.topic.who}
                onChange={(event) => {
                  const value = event.target.value
                  apply((draft) => {
                    draft.pack.topic.who = value
                  })
                }}
              />
            </label>
            <label className="field">
              <span className="field-label">{ui.pack.fieldWhy}</span>
              <textarea
                className="input input--area"
                rows={2}
                value={pack.topic.why}
                onChange={(event) => {
                  const value = event.target.value
                  apply((draft) => {
                    draft.pack.topic.why = value
                  })
                }}
              />
            </label>
            <label className="field">
              <span className="field-label">{ui.pack.fieldAngle}</span>
              <textarea
                className="input input--area"
                rows={2}
                value={pack.topic.angle}
                onChange={(event) => {
                  const value = event.target.value
                  apply((draft) => {
                    draft.pack.topic.angle = value
                  })
                }}
              />
            </label>
          </div>
        </div>
        <div className="topic-backups">
          <h3>{ui.pack.backupsTitle}</h3>
          {pack.backups.map((backup, index) => (
            <div className="backup-card" key={index}>
              <span className="field-label">{formatTemplate(ui.pack.backupN, { n: index + 1 })}</span>
              <input
                className="input"
                aria-label={ui.pack.fieldBackupTitle}
                placeholder={ui.pack.fieldBackupTitle}
                value={backup.title}
                onChange={(event) => {
                  const value = event.target.value
                  apply((draft) => {
                    draft.pack.backups[index].title = value
                  })
                }}
              />
              <input
                className="input input--quiet"
                aria-label={ui.pack.fieldAngle}
                placeholder={ui.pack.fieldAngle}
                value={backup.angle}
                onChange={(event) => {
                  const value = event.target.value
                  apply((draft) => {
                    draft.pack.backups[index].angle = value
                  })
                }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Titles ----------------------------------------------------------- */}
      <section className="pack-block" aria-labelledby="titles-title">
        <div className="pack-block__head">
          <h2 id="titles-title">{ui.pack.titlesTitle}</h2>
          <CopyButton getText={blockTitles} />
        </div>
        <div className="title-list">
          {pack.titles.map((title, index) => (
            <label className="field" key={index}>
              <span className="field-label">
                {index + 1} · {titleHints[index]}
              </span>
              <input
                className="input"
                value={title}
                onChange={(event) => {
                  const value = event.target.value
                  apply((draft) => {
                    draft.pack.titles[index] = value
                  })
                }}
              />
            </label>
          ))}
        </div>
      </section>

      {/* Script / outline -------------------------------------------------- */}
      <section className="pack-block" aria-labelledby="script-title">
        <div className="pack-block__head">
          <h2 id="script-title">{video ? ui.pack.scriptTitleVideo : ui.pack.scriptTitleArticle}</h2>
          <CopyButton getText={blockScript} />
        </div>
        <p className="hint">{video ? ui.pack.scriptHintVideo : ui.pack.scriptHintArticle}</p>

        {video ? (
          <div className="timing-bar">
            <span className={`tag${totals.status === 'in' ? ' tag--done' : totals.status === 'none' ? '' : ' tag--warn'}`}>
              {formatTemplate(ui.pack.totalVideo, { total: formatSeconds(totals.total, lang), range: totals.targetRange })} · {statusLabel}
            </span>
            {firstLineText && (
              <span className={`tag${hookSec > 3 ? ' tag--warn' : ' tag--done'}`}>{hookSec > 3 ? ui.pack.hookWarn : ui.pack.hookOk}</span>
            )}
          </div>
        ) : (
          <div className="timing-bar">
            <span className={`tag${totals.status === 'in' ? ' tag--done' : totals.status === 'none' ? '' : ' tag--warn'}`}>
              {formatTemplate(ui.pack.totalArticle, { total: totals.total, unit: ui.pack.unit, range: totals.targetRange })} · {statusLabel}
            </span>
          </div>
        )}

        <ol className="lines">
          {pack.lines.map((line, index) => {
            const time = timing?.lines[index]
            return (
              <li key={line.id} className="line-card">
                <div className="line-card__head">
                  <span className="line-num">{formatTemplate(ui.pack.line, { n: index + 1 })}</span>
                  <select
                    className="select"
                    aria-label={`${formatTemplate(ui.pack.line, { n: index + 1 })} role`}
                    value={line.role}
                    onChange={(event) => updateLine(line.id, { role: event.target.value as Role })}
                  >
                    {roles.map((role) => (
                      <option key={role} value={role}>
                        {ui.role[role]}
                      </option>
                    ))}
                  </select>
                  {video && time ? (
                    <>
                      <span className="tag">{formatSeconds(time.seconds, lang)}</span>
                      <span className="muted line-card__start">
                        {formatTemplate(ui.pack.startsAt, { t: formatSeconds(time.start, lang) })}
                      </span>
                      {time.crossesFifteen && (
                        <span className="tag tag--mark" title={ui.pack.mark15}>
                          ● {ui.pack.mark15}
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="tag">
                      {readingUnits(line.text, lang)} {ui.pack.unit}
                    </span>
                  )}
                  <span className="line-card__spacer" />
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={ui.pack.moveUp}
                    title={ui.pack.moveUp}
                    disabled={index === 0}
                    onClick={() => moveLine(index, -1)}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={ui.pack.moveDown}
                    title={ui.pack.moveDown}
                    disabled={index === pack.lines.length - 1}
                    onClick={() => moveLine(index, 1)}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={ui.pack.removeLine}
                    title={ui.pack.removeLine}
                    disabled={pack.lines.length <= 1}
                    onClick={() => removeLine(line.id)}
                  >
                    ✕
                  </button>
                </div>

                {!video && (
                  <label className="field">
                    <span className="field-label">{ui.pack.heading}</span>
                    <input
                      className="input"
                      value={line.heading ?? ''}
                      onChange={(event) => updateLine(line.id, { heading: event.target.value })}
                    />
                  </label>
                )}

                <label className="field">
                  <span className="sr-only">
                    {formatTemplate(ui.pack.line, { n: index + 1 })} — {ui.role[line.role]}
                  </span>
                  <textarea
                    className="input input--area"
                    rows={video ? 2 : 3}
                    value={line.text}
                    onChange={(event) => updateLine(line.id, { text: event.target.value })}
                  />
                </label>

                {video && (
                  <div className="shot-grid">
                    <label className="field">
                      <span className="field-label">{ui.pack.shotSize}</span>
                      <input
                        className="input input--small"
                        value={line.shotSize ?? ''}
                        onChange={(event) => updateLine(line.id, { shotSize: event.target.value })}
                      />
                    </label>
                    <label className="field">
                      <span className="field-label">{ui.pack.visual}</span>
                      <input
                        className="input input--small"
                        value={line.visual ?? ''}
                        onChange={(event) => updateLine(line.id, { visual: event.target.value })}
                      />
                    </label>
                    <label className="field">
                      <span className="field-label">{ui.pack.subtitle}</span>
                      <input
                        className="input input--small"
                        value={line.subtitle ?? ''}
                        onChange={(event) => updateLine(line.id, { subtitle: event.target.value })}
                      />
                    </label>
                  </div>
                )}
              </li>
            )
          })}
        </ol>
        <button type="button" className="btn btn--ghost btn--small" onClick={addLine}>
          + {ui.pack.addLine}
        </button>
      </section>

      {/* Copy check (rule-based linter) ------------------------------------ */}
      <section className="pack-block lint-block" aria-labelledby="lint-title">
        <div className="pack-block__head">
          <h2 id="lint-title">{ui.pack.lintTitle}</h2>
          <span className={`tag${lintNotes.length > 0 ? ' tag--warn' : ' tag--done'}`}>
            {lintNotes.length > 0 ? formatTemplate(ui.pack.lintCount, { n: lintNotes.length }) : ui.pack.lintClean}
          </span>
        </div>
        <p className="hint">{ui.pack.lintHint}</p>
        {lintNotes.length > 0 && (
          <ul className="lint-list">
            {lintNotes.map((note) => (
              <li key={note.id}>{lintNoteText(note, lang, ui)}</li>
            ))}
          </ul>
        )}
      </section>

      {/* Cover copy -------------------------------------------------------- */}
      <section className="pack-block" aria-labelledby="cover-title">
        <div className="pack-block__head">
          <h2 id="cover-title">{ui.pack.coverTitle}</h2>
          <CopyButton getText={blockCover} />
        </div>
        <div className="cover-grid">
          <label className="field">
            <span className="field-label">{ui.pack.coverMain}</span>
            <input
              className="input"
              value={pack.cover.main}
              onChange={(event) => {
                const value = event.target.value
                apply((draft) => {
                  draft.pack.cover.main = value
                })
              }}
            />
          </label>
          <label className="field">
            <span className="field-label">{ui.pack.coverSub}</span>
            <input
              className="input"
              value={pack.cover.sub}
              onChange={(event) => {
                const value = event.target.value
                apply((draft) => {
                  draft.pack.cover.sub = value
                })
              }}
            />
          </label>
          <label className="field">
            <span className="field-label">{ui.pack.coverCorner}</span>
            <input
              className="input"
              value={pack.cover.corner}
              onChange={(event) => {
                const value = event.target.value
                apply((draft) => {
                  draft.pack.cover.corner = value
                })
              }}
            />
          </label>
        </div>
      </section>

      {/* Publish checklist -------------------------------------------------- */}
      <section className="pack-block" aria-labelledby="checklist-title">
        <div className="pack-block__head">
          <h2 id="checklist-title">{ui.pack.checklistTitle}</h2>
          <CopyButton getText={blockChecklist} />
        </div>
        <p className="hint">{ui.pack.checklistHint}</p>
        <ul className="checklist">
          {pack.checklist.map((item, index) => (
            <li key={item.id}>
              <label className="check">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={(event) => {
                    const value = event.target.checked
                    apply((draft) => {
                      draft.pack.checklist[index].done = value
                    })
                  }}
                />
                <span>{item.text}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      {/* Agent handoff ----------------------------------------------------- */}
      {handoff && (
        <section className="pack-block handoff-block" aria-labelledby="handoff-title">
          <div className="pack-block__head">
            <h2 id="handoff-title">{ui.handoff.title}</h2>
          </div>
          <p className="hint">{ui.handoff.hint}</p>
          <div className="handoff-actions">
            <CopyButton getText={() => handoff.brief} label={ui.handoff.copyBrief} className="btn btn--primary" />
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => downloadText(`${handoff.filenameBase}.md`, handoff.brief, 'text/markdown;charset=utf-8')}
            >
              {ui.handoff.downloadBrief}
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => downloadText(`${handoff.filenameBase}.json`, handoff.json, 'application/json;charset=utf-8')}
            >
              {ui.handoff.downloadJson}
            </button>
          </div>
          <details className="handoff-preview">
            <summary>{ui.handoff.preview}</summary>
            <pre className="handoff-pre">{handoff.brief}</pre>
          </details>
        </section>
      )}

      <footer className="pack-foot">
        <CopyButton getText={() => packToMarkdown(project, lang)} label={ui.pack.copyAll} className="btn btn--primary btn--big" />
        <button
          type="button"
          className="btn btn--ghost btn--big"
          onClick={() => downloadText(`firstpost-${project.trackId}-pack.md`, packToMarkdown(project, lang), 'text/markdown;charset=utf-8')}
        >
          {ui.pack.downloadMd}
        </button>
      </footer>
    </div>
  )
}
