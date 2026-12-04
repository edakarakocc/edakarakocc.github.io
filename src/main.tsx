import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { pageCopy } from './i18n/pages'
import { copy, sectionIds, type Language } from './i18n/copy'
import { formatPageTitle, profile } from './data/profile'
import { getPage, pagePath, usePageNavigation } from './navigation'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Skills } from './pages/Skills'
import { skillsCopy } from './i18n/skills'
import { Home, HomeFooter } from './pages/Home'
import { ProjectList } from './pages/Projects'
import { ProjectDetail, MissingPage } from './pages/ProjectDetail'
import { Information } from './pages/Information'

import './style.css'

function store(key: string, value: string) {
  try { localStorage.setItem(key, value) } catch { /* Preferences still apply to this visit. */ }
}

function App() {
  const [lang, setLang] = useState<Language>(document.documentElement.lang === 'en' ? 'en' : 'tr')
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [menu, setMenu] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const nav = useRef<HTMLElement>(null)
  const indicator = useRef<HTMLSpanElement>(null)
  const { path, hasNavigated, navigate } = usePageNavigation(setMenu)
  const { active, project, missing } = getPage(path)
  const t = copy[lang]
  const modernHeader = active === 'hakkimda' || active === 'beceriler' || active === 'iletisim' || active === 'ana-sayfa' || active === 'projeler'
  const homeNav = lang === 'tr' ? ['Ana Sayfa', 'Hakkımda', 'Projeler', 'Beceriler', 'İletişim'] : ['Home', 'About', 'Projects', 'Skills', 'Contact']
  const links = modernHeader
    ? ['/', '/hakkimda/', '/projeler/', '/beceriler/', '/iletisim/'].map((href, i) => ({href, label: homeNav[i], current: href === pagePath(active)}))
    : sectionIds.map((id, i) => ({href: pagePath(id), label: t.nav[i], current: active === id}))

  useEffect(() => {
    document.documentElement.lang = lang
    const pageTitle = missing ? (active === 'projeler' ? pageCopy[lang].missing : pageCopy[lang].missingPage) : active === 'hakkimda' ? homeNav[1] : active === 'beceriler' ? skillsCopy[lang].title : active === 'iletisim' ? t.contact : project?.name[lang] ?? t.nav[sectionIds.indexOf(active)]
    document.title = formatPageTitle(!missing && active === 'ana-sayfa' ? profile.name : pageTitle)
    const description = active === 'beceriler' ? skillsCopy[lang].intro : active === 'iletisim' ? t.contactIntro : project?.summary[lang] ?? (active === 'ana-sayfa' ? t.bio : document.title)
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://edakarakocc.github.io' + path)
    store('eda.language', lang)
  }, [lang, t, active, project, path, missing])

  useLayoutEffect(() => {
    const navigation = nav.current
    const line = indicator.current
    if (!navigation || !line) return
    const current = navigation.querySelector<HTMLAnchorElement>('[aria-current="page"]')
    const label = current?.querySelector('span')
    if (!current || !label) return
    const positionLine = () => {
      if (!current.offsetWidth) return
      const text = label.getBoundingClientRect()
      const left = text.left - navigation.getBoundingClientRect().left - navigation.clientLeft + navigation.scrollLeft
      line.style.setProperty('--nav-x', left + 'px')
      line.style.setProperty('--nav-width', text.width + 'px')
      line.style.setProperty('--nav-row-left', current.offsetLeft + 'px')
      line.style.setProperty('--nav-row-top', current.offsetTop + 'px')
      line.style.setProperty('--nav-row-height', current.offsetHeight + 'px')
    }
    positionLine()
    const observer = new ResizeObserver(positionLine)
    observer.observe(navigation)
    observer.observe(label)
    navigation.querySelectorAll('a').forEach(link => observer.observe(link))
    return () => observer.disconnect()
  }, [active, lang, modernHeader, menu])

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
    <header ref={header} className={modernHeader ? 'fh-header' : undefined} onClick={navigate}>
      <div className="bar">
        <a className="monogram" href="/" aria-label={profile.name} onClick={() => setMenu(false)}>{modernHeader ? 'edakarakocc' : <>ek<span>.</span></>}</a>
        <nav ref={nav} id="navigation" aria-label={t.navigation} className={menu ? 'expanded' : ''} data-navigated={hasNavigated || undefined}>
          {links.map(link => <a key={link.href} href={link.href} onClick={() => setMenu(false)} aria-current={link.current ? 'page' : undefined}><span>{link.label}</span></a>)}
          <span ref={indicator} className="nav-indicator" aria-hidden="true"/>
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
    <main key={path} id="main" tabIndex={-1} className={hasNavigated ? 'page-enter' : undefined} onClick={navigate}>
      {missing ? <MissingPage lang={lang} project={active === 'projeler'}/> : active === 'hakkimda' ? <About lang={lang}/> : active === 'ana-sayfa' ? <Home lang={lang}/> :
        active === 'beceriler' ? <Skills lang={lang}/> :
        active === 'iletisim' ? <Contact lang={lang}/> :
        active === 'projeler' ? (project ? <ProjectDetail lang={lang} project={project}/> : <ProjectList lang={lang}/>) :
        <Information page={active} lang={lang}/>}
    </main>
    {modernHeader ? <HomeFooter lang={lang}/> : <footer className="wrap"><span>{profile.name}</span><a href={profile.github}>GitHub</a></footer>}
  </>
}
createRoot(document.getElementById('root')!).render(<App/>)
