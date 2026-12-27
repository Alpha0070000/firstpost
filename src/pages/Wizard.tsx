import { useState } from 'react'
import { useStore } from '../state/context'
import { navigate } from '../state/router'
import type { Answers, TrackId } from '../engine/types'
import { QUESTIONS, defaultAnswers, recommend } from '../templates/wizard'
import { TRACK_META } from '../templates/tracks'
import { newMineProject } from '../engine/project'
import { formatTemplate } from '../i18n/ui'

export function Wizard() {
  const { lang, ui, state, dispatch } = useStore()
  const [answers, setAnswers] = useState<Answers>(() => defaultAnswers())
  const [step, setStep] = useState(0)
  const [topicNote, setTopicNote] = useState('')
  const [industry, setIndustry] = useState('restaurant')

  const totalSteps = QUESTIONS.length

  const startProject = (trackId: TrackId) => {
    if (state.mine && !window.confirm(ui.wizard.replaceWarning)) return
    const project = newMineProject(trackId, answers, topicNote, lang, trackId === 'local' ? industry : null)
    dispatch({ type: 'CREATE_MINE', project })
    navigate('plan')
  }

  const retake = () => {
    setAnswers(defaultAnswers())
    setTopicNote('')
    setStep(0)
  }

  // --- Questions -----------------------------------------------------------
  if (step < QUESTIONS.length) {
    const question = QUESTIONS[step]
    const value = answers[question.id]
    return (
      <div className="wizard">
        <div className="progress" role="progressbar" aria-valuemin={1} aria-valuemax={totalSteps} aria-valuenow={step + 1} aria-label={formatTemplate(ui.wizard.progress, { n: step + 1, total: totalSteps })}>
          <span className="progress__bar" style={{ width: `${((step + 1) / totalSteps) * 100}%` }} />
        </div>
        <p className="kicker">{formatTemplate(ui.wizard.progress, { n: step + 1, total: totalSteps })}</p>
        <h1 className="wizard__prompt">{question.prompt[lang]}</h1>
        <p className="wizard__hint">{question.hint[lang]}</p>
        <div className="options" role="group" aria-label={question.prompt[lang]}>
          {question.options.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`option${value === option.value ? ' option--selected' : ''}`}
              aria-pressed={value === option.value}
              onClick={() => {
                setAnswers((prev) => ({ ...prev, [question.id]: option.value }) as Answers)
                setStep((s) => s + 1)
              }}
            >
              {option.label[lang]}
            </button>
          ))}
        </div>
        {step > 0 && (
          <div className="wizard__foot">
            <button type="button" className="btn btn--ghost" onClick={() => setStep((s) => Math.max(0, s - 1))}>
              ← {ui.wizard.back}
            </button>
          </div>
        )}
      </div>
    )
  }

  // --- Topic note ----------------------------------------------------------
  if (step === QUESTIONS.length) {
    const recAtEnd = recommend(answers, lang)
    const showIndustry = recAtEnd.primary === 'local'
    return (
      <div className="wizard">
        <div className="progress" role="progressbar" aria-valuemin={1} aria-valuemax={totalSteps} aria-valuenow={totalSteps} aria-label={ui.wizard.finalStep}>
          <span className="progress__bar" style={{ width: '100%' }} />
        </div>
        <p className="kicker">{ui.wizard.finalStep}</p>
        <h1 className="wizard__prompt">{ui.wizard.topicStepTitle}</h1>
        <p className="wizard__hint">{ui.wizard.topicStepHelp}</p>
        <label className="sr-only" htmlFor="topic-note">
          {ui.wizard.topicStepTitle}
        </label>
        <textarea
          id="topic-note"
          className="input input--area"
          rows={3}
          value={topicNote}
          placeholder={ui.wizard.topicPlaceholder}
          onChange={(event) => setTopicNote(event.target.value)}
        />
        {showIndustry && (
          <label className="field wizard__industry">
            <span className="field-label">{ui.wizard.industryLabel}</span>
            <select className="select select--wide" value={industry} onChange={(event) => setIndustry(event.target.value)}>
              {(['restaurant', 'beauty', 'retail', 'repair'] as const).map((key) => (
                <option key={key} value={key}>
                  {ui.wizard.industries[key]}
                </option>
              ))}
            </select>
            <span className="hint">{ui.wizard.industryHelp}</span>
          </label>
        )}
        <div className="wizard__foot">
          <button type="button" className="btn btn--ghost" onClick={() => setStep((s) => Math.max(0, s - 1))}>
            ← {ui.wizard.back}
          </button>
          <div className="wizard__foot-right">
            <button type="button" className="btn btn--ghost" onClick={() => setStep(QUESTIONS.length + 1)}>
              {ui.wizard.topicSkip}
            </button>
            <button type="button" className="btn btn--primary" onClick={() => setStep(QUESTIONS.length + 1)}>
              {ui.wizard.topicSubmit} →
            </button>
          </div>
        </div>
      </div>
    )
  }

  // --- Result --------------------------------------------------------------
  const rec = recommend(answers, lang)
  const primary = TRACK_META[rec.primary][lang]
  const backup = TRACK_META[rec.backup][lang]
  return (
    <div className="wizard wizard--result">
      <p className="kicker">{ui.wizard.resultKicker}</p>
      <article className="result-card">
        <div className="result-card__head">
          <div>
            <p className="result-card__label">{ui.wizard.primaryLabel}</p>
            <h1 className="result-card__name">{primary.name}</h1>
            <p className="result-card__tagline">{primary.tagline}</p>
          </div>
          <span className={`tag tag--${primary.depth}`}>{primary.depth === 'deep' ? ui.wizard.deepTag : ui.wizard.lightTag}</span>
        </div>
        <p className="result-card__meta">
          {primary.platform} · {primary.shape}
        </p>

        <div className="result-grid">
          <div>
            <h2>{ui.wizard.reasonsTitle}</h2>
            <ul className="tick-list">
              {rec.reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{ui.wizard.tradeoffsTitle}</h2>
            <ul className="plain-list">
              {primary.tradeoffs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{ui.wizard.toolsTitle}</h2>
            <ul className="plain-list">
              {primary.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{ui.wizard.positioningTitle}</h2>
            <p className="positioning-draft">{primary.positioningStarter}</p>
            <p className="hint">{ui.wizard.positioningHint}</p>
          </div>
        </div>

        <div className="result-card__actions">
          <button type="button" className="btn btn--primary btn--big" onClick={() => startProject(rec.primary)}>
            {formatTemplate(ui.wizard.usePrimary, { track: primary.name })}
          </button>
          {state.mine && <p className="hint">{ui.wizard.replaceWarning}</p>}
        </div>
      </article>

      <article className="result-card result-card--backup">
        <p className="result-card__label">{ui.wizard.backupLabel}</p>
        <h2>{backup.name}</h2>
        <p className="result-card__tagline">{backup.tagline}</p>
        <p className="hint">{ui.wizard.backupNote}</p>
        <button type="button" className="btn btn--ghost" onClick={() => startProject(rec.backup)}>
          {formatTemplate(ui.wizard.useBackup, { track: backup.name })}
        </button>
      </article>

      <div className="wizard__foot">
        <button type="button" className="btn btn--ghost" onClick={retake}>
          ↺ {ui.wizard.retake}
        </button>
      </div>
    </div>
  )
}
