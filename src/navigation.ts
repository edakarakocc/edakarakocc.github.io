import { useEffect, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { sectionIds, type Section } from './i18n/copy'
import { projects, projectPath } from './data/projects'

const standalonePages = ['hakkimda', 'beceriler', 'iletisim'] as const
type Page = Section | typeof standalonePages[number]

export function pagePath(page: Page) {
  return page === 'ana-sayfa' ? '/' : '/' + page + '/'
}

const pageIds = [...sectionIds, ...standalonePages]
const routes = new Set([...pageIds.map(pagePath), ...projects.map(projectPath)])

function normalizePath(path: string) {
  return path.replace(/\/index\.html$/, '/').replace(/\/?$/, '/')
}

export function getPage(path: string) {
  const [, slug, projectSlug] = path.split('/')
  const active = pageIds.find(id => id === slug) ?? 'ana-sayfa'
  const project = active === 'projeler' ? projects.find(item => item.slug === projectSlug && projectPath(item) === path) : undefined
  return { active, project, missing: !routes.has(path) }
}

// Preserve previously shared section links after moving sections to standalone pages.
const legacySection = normalizePath(location.pathname) === '/' && sectionIds.find(id => '#' + id === location.hash)
if (legacySection && legacySection !== 'ana-sayfa') history.replaceState(history.state, '', pagePath(legacySection))

export function usePageNavigation(setMenu: (open: boolean) => void) {
  const [path, setPath] = useState(() => normalizePath(location.pathname))
  const [hasNavigated, setHasNavigated] = useState(false)

  useEffect(() => {
    function restorePage() {
      const nextPath = normalizePath(location.pathname)
      if (nextPath === path) return
      // Update the layout before the browser restores the history entry's scroll position.
      flushSync(() => {
        setMenu(false)
        setHasNavigated(true)
        setPath(nextPath)
      })
    }
    window.addEventListener('popstate', restorePage)
    return () => window.removeEventListener('popstate', restorePage)
  }, [path, setMenu])

  function navigate(event: MouseEvent<HTMLElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null
    if (!link || link.target || link.hasAttribute('download')) return
    const url = new URL(link.href)
    if (url.origin !== location.origin || url.hash) return
    const nextPath = normalizePath(url.pathname)
    if (!routes.has(nextPath)) return

    event.preventDefault()
    if (nextPath === path && url.search === location.search) {
      setMenu(false)
      return
    }
    history.pushState(null, '', url)
    flushSync(() => {
      setMenu(false)
      setHasNavigated(true)
      setPath(nextPath)
    })
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }

  return { path, hasNavigated, navigate }
}
