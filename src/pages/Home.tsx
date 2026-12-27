import { useStore } from '../state/context'
import { navigate } from '../state/router'
import { TRACK_ORDER } from '../engine/types'
import type { TrackId } from '../engine/types'
import { TRACK_META } from '../templates/tracks'
import { PLANS } from '../templates/plans'
import { planProgress } from '../engine/plan'
import { formatTemplate } from '../i18n/ui'

export function Home() {
  const { lang, ui, state, dispatch } = useStore()
  const mine = state.mine
  const minePlan = mine ? PLANS[mine.trackId][lang] : null
  const mineProgress = mine && minePlan ? planProgress(mine, minePlan) : null
  const mineDayNumber = mineProgress && mineProgress.currentDayIndex >= 0 ? minePlan?.[mineProgress.currentDayIndex]?.day : null

  const openExample = (track: TrackId) => {
    dispatch({ type: 'SET_EXAMPLE_TRACK', trackId: track })
    navigate('plan')
  }

  return (
    <div className="home">
      <section className="hero" aria-labelledby="home-title">
        <p className="kicker">{ui.home.kicker}</p>
        <h1 id="home-title" className="hero__title">
          {ui.home.hero1}
          <br />
          <em>{ui.home.hero2}</em>
        </h1>
        <p className="hero__lede">{ui.home.lede}</p>
        <div className="hero__actions">
          {mine ? (
            <>
              <button
                type="button"
                className="btn btn--primary btn--big"
                onClick={() => navigate('plan')}
              >
                {mineDayNumber ? formatTemplate(ui.home.ctaContinue, { day: mineDayNumber }) : ui.home.ctaContinueAll}
              </button>
              <button type="button" className="btn btn--ghost btn--big" onClick={() => navigate('pack')}>
                {ui.home.ctaPack}
              </button>
            </>
          ) : (
            <button type="button" className="btn btn--primary btn--big" onClick={() => navigate('wizard')}>
              {ui.home.ctaStart}
            </button>
          )}
          <button type="button" className="btn btn--ghost btn--big" onClick={() => openExample('editing')}>
            {ui.home.ctaExample}
          </button>
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <h2 id="how-title" className="section__title">
          {ui.home.howTitle}
        </h2>
        <ol className="step-grid">
          <li className="step-card">
            <span className="step-card__num" aria-hidden="true">1</span>
            <h3>{ui.home.step1Title}</h3>
            <p>{ui.home.step1Text}</p>
          </li>
          <li className="step-card">
            <span className="step-card__num" aria-hidden="true">2</span>
            <h3>{ui.home.step2Title}</h3>
            <p>{ui.home.step2Text}</p>
          </li>
          <li className="step-card">
            <span className="step-card__num" aria-hidden="true">3</span>
            <h3>{ui.home.step3Title}</h3>
            <p>{ui.home.step3Text}</p>
          </li>
        </ol>
      </section>

      <section className="section" aria-labelledby="tracks-title">
        <h2 id="tracks-title" className="section__title">
          {ui.home.tracksTitle}
        </h2>
        <div className="track-grid">
          {TRACK_ORDER.map((trackId) => {
            const meta = TRACK_META[trackId][lang]
            return (
              <article key={trackId} className={`track-card${meta.depth === 'light' ? ' track-card--light' : ''}`}>
                <div className="track-card__head">
                  <h3>{meta.name}</h3>
                  <span className={`tag tag--${meta.depth}`}>{meta.depth === 'deep' ? ui.home.deep : ui.home.light}</span>
                </div>
                <p className="track-card__tagline">{meta.tagline}</p>
                <p className="track-card__meta">
                  {meta.platform}
                  <br />
                  {meta.shape}
                </p>
                <button type="button" className="btn btn--ghost btn--small" onClick={() => openExample(trackId)}>
                  {formatTemplate(ui.home.tryExample, { track: meta.name })}
                </button>
              </article>
            )
          })}
        </div>
      </section>

      <p className="method-note">
        {ui.home.methodNote}{' '}
        <a href="#/about">{ui.home.sourcesLink}</a>
      </p>
    </div>
  )
}
