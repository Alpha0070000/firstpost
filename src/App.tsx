import { useEffect } from 'react'
import './App.css'
import { StoreProvider } from './state/store'
import { useStore } from './state/context'
import { useHashRoute } from './state/router'
import type { Route } from './state/router'
import { Home } from './pages/Home'
import { Wizard } from './pages/Wizard'
import { Plan } from './pages/Plan'
import { Shelf } from './pages/Shelf'
import { Pack } from './pages/Pack'
import { Review } from './pages/Review'
import { Playbooks } from './pages/Playbooks'
import { Pricing } from './pages/Pricing'
import { SharedView } from './pages/SharedView'
import { About } from './pages/About'

type NavRoute = Exclude<Route, 'share'>

const NAV: { route: NavRoute; href: string }[] = [
  { route: 'home', href: '#/' },
  { route: 'wizard', href: '#/wizard' },
  { route: 'plan', href: '#/plan' },
  { route: 'shelf', href: '#/shelf' },
  { route: 'pack', href: '#/pack' },
  { route: 'review', href: '#/review' },
  { route: 'playbooks', href: '#/playbooks' },
  { route: 'pricing', href: '#/pricing' },
  { route: 'about', href: '#/about' },
]

function Shell() {
  const { lang, ui, dispatch, storageOk } = useStore()
  const route = useHashRoute()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route])

  useEffect(() => {
    document.documentElement.lang = ui.htmlLang
  }, [ui.htmlLang])

  useEffect(() => {
    if (route === 'home') {
      document.title = lang === 'zh' ? 'FirstPost — 收藏夹不是行动计划。今天就是第 1 天。' : 'FirstPost — Your saved tutorials are not a plan'
    } else if (route === 'share') {
      document.title = lang === 'zh' ? '共享的只读计划 · FirstPost' : 'Shared plan · FirstPost'
    } else {
      document.title = `${ui.nav[route as keyof typeof ui.nav]} · FirstPost`
    }
  }, [route, lang, ui])

  return (
    <div className="app">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        {lang === 'zh' ? '跳到正文' : 'Skip to content'}
      </a>
      <header className="topbar">
        <a className="brand" href="#/" aria-label={ui.brand}>
          FirstPost<span className="brand__dot" aria-hidden="true" />
        </a>
        <nav className="nav" aria-label="Main">
          {NAV.map((item) => (
            <a
              key={item.route}
              href={item.href}
              className={`nav__link${route === item.route ? ' nav__link--active' : ''}`}
              aria-current={route === item.route ? 'page' : undefined}
            >
              {ui.nav[item.route]}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="btn btn--ghost btn--small lang-btn"
          title={ui.switchLangTitle}
          onClick={() => dispatch({ type: 'SET_LANG', lang: lang === 'en' ? 'zh' : 'en' })}
        >
          {ui.switchLang}
        </button>
      </header>

      {!storageOk && (
        <p className="storage-warning" role="alert">
          {ui.storageWarning}
        </p>
      )}

      <main id="main" className="main" tabIndex={-1}>
        {route === 'home' && <Home />}
        {route === 'wizard' && <Wizard />}
        {route === 'plan' && <Plan />}
        {route === 'shelf' && <Shelf />}
        {route === 'pack' && <Pack />}
        {route === 'review' && <Review />}
        {route === 'playbooks' && <Playbooks />}
        {route === 'pricing' && <Pricing />}
        {route === 'share' && <SharedView />}
        {route === 'about' && <About />}
      </main>

      <footer className="site-foot">{ui.footer}</footer>
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  )
}
