import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { copy, sectionIds, type Language, type Section } from './i18n/copy'
import { profile } from './data/profile'
import { projects } from './data/projects'
import { About } from './pages/About'
import { Home, HomeFooter } from './pages/Home'
import { ProjectList } from './pages/Projects'
import { ProjectDetail } from './pages/ProjectDetail'
import { Information } from './pages/Information'

import './style.css'

function store(key: string, value: string) {
  try { localStorage.setItem(key, value) } catch { /* Preferences still apply to this visit. */ }
}

const pathname = location.pathname.replace(/\/index\.html$/, '/')
const [, slug, projectSlug] = pathname.split('/')
const about = slug === 'hakkimda'
const active = about ? 'hakkimda' : sectionIds.find(id => id === slug) ?? 'ana-sayfa'
const project = active === 'projeler' ? projects.find(p => p.slug === projectSlug) : undefined
function pagePath(page: Section) { return page === 'ana-sayfa' ? '/' : '/' + page + '/' }

// Preserve previously shared section links after moving sections to standalone pages.
if (pathname === '/') {
  const legacy = sectionIds.find(id => '#' + id === location.hash)
  if (legacy && legacy !== 'ana-sayfa') location.replace(pagePath(legacy))
}

function App() {
  const [lang, setLang] = useState<Language>(document.documentElement.lang === 'en' ? 'en' : 'tr')
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [menu, setMenu] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const t = copy[lang]
  const modernHeader = about || active === 'ana-sayfa'
  const homeNav = lang === 'tr' ? ['Ana Sayfa', 'Hakkımda', 'Projeler', 'Beceriler', 'İletişim'] : ['Home', 'About', 'Projects', 'Skills', 'Contact']
  const links = modernHeader
    ? ['/', '/hakkimda/', '/projeler/', '/egitim/', '#iletisim'].map((href, i) => ({href, label: homeNav[i], current: i === (about ? 1 : 0)}))
    : sectionIds.map((id, i) => ({href: pagePath(id), label: t.nav[i], current: active === id}))

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = active === 'hakkimda' ? homeNav[1] + ' | ' + profile.name : active === 'ana-sayfa' ? t.title : (project?.name[lang] ?? t.nav[sectionIds.indexOf(active)]) + ' | ' + profile.name
    document.querySelector('meta[name="description"]')?.setAttribute('content', project?.summary[lang] ?? (active === 'ana-sayfa' ? t.bio : document.title))
    store('eda.language', lang)
  }, [lang, t])

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    store('eda.theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    if (!menu) return
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') { setMenu(false); toggle.current?.focus() }
    }
    function outside(e: PointerEvent | FocusEvent) {
      if (e.target instanceof Node && !header.current?.contains(e.target)) setMenu(false)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [menu])

  return <>
    <a className="skip" href="#main">{t.skip}</a>
    <header ref={header} className={modernHeader ? 'fh-header' : undefined}>
      <div className="bar">
        <a className="monogram" href="/" aria-label={profile.name} onClick={() => setMenu(false)}>{modernHeader ? 'edakarakocc' : <>ek<span>.</span></>}</a>
        <nav id="navigation" aria-label={t.navigation} className={menu ? 'expanded' : ''}>
          {links.map(link => <a key={link.href} href={link.href} onClick={() => setMenu(false)} aria-current={link.current ? 'page' : undefined}>{link.label}</a>)}
        </nav>
        <div className="controls">
          <div className="languages" role="group" aria-label={t.language}>
            {(['tr', 'en'] as const).filter(code => !modernHeader || code !== lang).map(code => <button key={code} lang={code} aria-label={code === 'tr' ? 'Türkçe' : 'English'}
              aria-pressed={lang === code} onClick={() => setLang(code)}>{code.toUpperCase()}</button>)}
          </div>
          <button className="icon-button theme" aria-label={dark ? t.light : t.dark} title={dark ? t.light : t.dark} onClick={() => setDark(!dark)}>
            {dark ? <Sun/> : <Moon/>}
          </button>
          <button ref={toggle} className="icon-button menu-button" aria-expanded={menu} aria-controls="navigation"
            aria-label={menu ? t.close : t.menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>
    <main id="main" tabIndex={-1}>
      {active === 'hakkimda' ? <About lang={lang}/> : active === 'ana-sayfa' ? <Home lang={lang}/> :
        active === 'projeler' ? (project ? <ProjectDetail lang={lang} project={project}/> : <ProjectList lang={lang}/>) :
        <Information page={active} lang={lang}/>}
    </main>
    {modernHeader ? <HomeFooter lang={lang}/> : <footer className="wrap"><span>{profile.name}</span><a href={profile.github}>GitHub</a></footer>}
  </>
}
createRoot(document.getElementById('root')!).render(<App/>)
