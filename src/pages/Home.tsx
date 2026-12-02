import { featured, projectCategories, projectMethods, projectPath } from '../data/projects'
import { profile } from '../data/profile'
import { copy, type Language } from '../i18n/copy'
import { pageCopy } from '../i18n/pages'
import { HomePortrait } from './HomePortrait'
import './home.css'

const labels = {
  tr: { cv: 'Özgeçmiş', projects: 'Projelerim', featured: 'Öne çıkan projeler', sub: 'Fikirleri deneyime dönüştürdüğüm seçili çalışmalar.', all: 'Tümünü gör', detail: 'Projeyi incele', selected: 'Seçili proje', portfolio: 'Kişisel portfolyo' },
  en: { cv: 'Résumé', projects: 'My projects', featured: 'Featured projects', sub: 'Selected projects where I turn ideas into experiences.', all: 'View all', detail: 'View project', selected: 'Selected project', portfolio: 'Personal portfolio' },
}

const resumePaths = {
  tr: '/cv/eda-karakoc-cv-tr.pdf',
  en: '/cv/eda-karakoc-resume-en.pdf',
}

export function Home({ lang }: { lang: Language }) {
  const t = labels[lang]
  return <div className="fh-content">
    <section className="fh-hero" id="tanitim" aria-labelledby="home-name">
      <div className="fh-stage">
        <HomePortrait lang={lang}/>
        <div className="fh-intro">
          <h1 id="home-name"><span>Eda</span>{' '}<span>Karakoç</span></h1>
          <p>{copy[lang].bio}</p>
          <div className="fh-actions">
            <a className="fh-pill solid" href={resumePaths[lang]} target="_blank" rel="noopener noreferrer">{t.cv} ↗</a>
            <a className="fh-pill" href="/projeler/">{t.projects} →</a>
          </div>
        </div>
      </div>
    </section>
    <section className="fh-work" aria-labelledby="home-projects">
      <div className="fh-work-head"><div><h2 id="home-projects">{t.featured}</h2><p>{t.sub}</p></div>
        <a className="fh-pill" href="/projeler/">{t.all} ↗</a>
      </div>
      <div className="fh-cards">{featured.map((p,i) => {
        const status = [p.status?.[lang], p.team && pageCopy[lang].team].filter(Boolean).join(' · ')
        return <article key={p.slug} className="fh-card">
          <a className={p.flushCover ? 'fh-cover fh-cover--flush' : 'fh-cover'} href={projectPath(p)} aria-label={p.name[lang]}><img loading="lazy" src={'/assets/projects/'+p.cover[lang]} alt=""/></a>
          <div className="fh-card-body">
            <small>{t.selected} / 0{i+1}</small>
            <div><h3><a href={projectPath(p)}>{p.name[lang]}</a></h3><p className="fh-category">{projectCategories(p, lang)}</p></div>
            <p>{p.summary[lang]}</p>
            <ul>{projectMethods(p,lang).map(method=><li key={method}>{method}</li>)}</ul>
            {status && <p className="archive-status">{status}</p>}
            <a className="fh-detail" href={projectPath(p)}>{t.detail} ↗</a>
          </div>
        </article>
      })}</div>
    </section>
  </div>
}

export function HomeFooter({lang}: {lang: Language}) {
  return <footer id="iletisim" className="fh-footer"><div>
    <div className="fh-social"><a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a><a href={'mailto:'+profile.email}>{copy[lang].email}</a></div>
    <span>© 2026 Eda Karakoç · {labels[lang].portfolio}</span>
  </div></footer>
}
