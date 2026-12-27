import { useEffect, useState } from 'react'

export type Route = 'home' | 'wizard' | 'plan' | 'shelf' | 'pack' | 'review' | 'about'

const ROUTES: Route[] = ['home', 'wizard', 'plan', 'shelf', 'pack', 'review', 'about']

export function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, '').split('?')[0]
  return (ROUTES as string[]).includes(clean) ? (clean as Route) : 'home'
}

export function navigate(route: Route): void {
  const target = route === 'home' ? '#/' : `#/${route}`
  if (window.location.hash === target) return
  window.location.hash = target
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
