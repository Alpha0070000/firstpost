import { useEffect, useState } from 'react'
import { useStore } from '../state/context'
import { navigate } from '../state/router'

const WAITLIST_KEY = 'firstpost:waitlist:v1'

type WaitlistKey = 'creator' | 'localBusiness'

interface WaitlistState {
  creator: boolean
  localBusiness: boolean
}

function loadWaitlist(): WaitlistState {
  try {
    const raw = window.localStorage.getItem(WAITLIST_KEY)
    if (!raw) return { creator: false, localBusiness: false }
    const parsed = JSON.parse(raw) as Partial<WaitlistState>
    return { creator: Boolean(parsed.creator), localBusiness: Boolean(parsed.localBusiness) }
  } catch {
    return { creator: false, localBusiness: false }
  }
}

export function Pricing() {
  const { ui } = useStore()
  const p = ui.pricing
  const [waitlist, setWaitlist] = useState<WaitlistState>(loadWaitlist)

  useEffect(() => {
    try {
      window.localStorage.setItem(WAITLIST_KEY, JSON.stringify(waitlist))
    } catch {
      // Storage is optional for the waitlist demo.
    }
  }, [waitlist])

  const toggle = (key: WaitlistKey) => setWaitlist((prev) => ({ ...prev, [key]: !prev[key] }))

  return (
    <div className="pricing-page">
      <header className="page-head">
        <p className="kicker">{p.kicker}</p>
        <h1>{p.title}</h1>
        <p className="page-head__sub">{p.sub}</p>
      </header>

      <p className="banner banner--info" role="note">
        {p.earlyNote}
      </p>

      <div className="pricing-grid">
        <section className="price-card" aria-labelledby="price-free">
          <h2 id="price-free">{p.free.name}</h2>
          <p className="price-card__tagline">{p.free.tagline}</p>
          <p className="price-card__price">
            <span className="price-card__amount">{p.free.price}</span>
            <span className="price-card__usd">{p.free.priceUsd}</span>
            <span className="price-card__per">{p.perMonth}</span>
          </p>
          <ul className="tick-list tick-list--small">
            {p.free.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <button type="button" className="btn btn--ghost price-card__cta" onClick={() => navigate('wizard')}>
            {p.free.cta}
          </button>
        </section>

        <section className="price-card price-card--featured" aria-labelledby="price-creator">
          <h2 id="price-creator">{p.creator.name}</h2>
          <p className="price-card__tagline">{p.creator.tagline}</p>
          <p className="price-card__price">
            <span className="price-card__amount">{p.creator.price}</span>
            <span className="price-card__usd">{p.creator.priceUsd}</span>
            <span className="price-card__per">{p.perMonth}</span>
          </p>
          <ul className="tick-list tick-list--small">
            {p.creator.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <button
            type="button"
            className={`btn price-card__cta ${waitlist.creator ? 'btn--primary' : 'btn--ghost'}`}
            aria-pressed={waitlist.creator}
            onClick={() => toggle('creator')}
          >
            {waitlist.creator ? p.creator.joined : p.creator.cta}
          </button>
        </section>

        <section className="price-card" aria-labelledby="price-local">
          <h2 id="price-local">{p.local.name}</h2>
          <p className="price-card__tagline">{p.local.tagline}</p>
          <p className="price-card__price">
            <span className="price-card__amount">{p.local.price}</span>
            <span className="price-card__usd">{p.local.priceUsd}</span>
            <span className="price-card__per">{p.perMonth}</span>
          </p>
          <ul className="tick-list tick-list--small">
            {p.local.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <button
            type="button"
            className={`btn price-card__cta ${waitlist.localBusiness ? 'btn--primary' : 'btn--ghost'}`}
            aria-pressed={waitlist.localBusiness}
            onClick={() => toggle('localBusiness')}
          >
            {waitlist.localBusiness ? p.local.joined : p.local.cta}
          </button>
        </section>
      </div>

      <p className="hint pricing-waitlist-note">{p.waitlistNote}</p>

      <section className="pack-block pricing-faq" aria-labelledby="pricing-faq-title">
        <h2 id="pricing-faq-title">{p.faqTitle}</h2>
        <dl className="faq-list">
          {p.faq.map((item) => (
            <div key={item.q} className="faq-item">
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
