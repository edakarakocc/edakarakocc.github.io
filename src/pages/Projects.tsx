import { categories, featured, projects, projectMethods, projectPath, type Project } from '../data/projects'
import type { Language } from '../i18n/copy'
import { pageCopy } from '../i18n/pages'
import { ProjectImage } from './ProjectImage'

export function FeaturedProjects({ lang }: { lang: Language }) {
  const t = pageCopy[lang]
  return <section className="feature-band" aria-labelledby="featured-heading"><div className="wrap featured">
    <h2 id="featured-heading">{t.featured}</h2>
    <div className="project-list featured-list">{featured.map(p => (
      <ProjectCard key={p.slug} p={p} lang={lang} eager={false}/>
    ))}</div>
    <a className="text-link featured-all" href="/projeler/">{t.viewAllProjects}</a>
  </div></section>
}

function ProjectCard({ p, lang, eager }: { p: Project; lang: Language; eager: boolean }) {
  const t = pageCopy[lang]
  const path = projectPath(p)
  const statuses = [p.status?.[lang], p.team ? t.team : undefined].filter(Boolean)
  const cover = '/assets/projects/' + p.cover[lang]
  return <article className="work-row">
    <a className="project-cover" href={path} aria-label={p.name[lang] + ' · ' + t.details}>
      <ProjectImage key={cover} src={cover} alt="" fallback={p.name[lang]} eager={eager}/>
    </a>
    <div className="work-copy">
      <p className="work-meta">{p.categories.map(category => categories[category][lang]).join(' · ')}</p>
      <h3><a href={path}>{p.name[lang]}</a></h3>
      <p className="work-summary">{p.summary[lang]}</p>
      <p className="methods">{projectMethods(p, lang).join(' · ')}</p>
      <div className="work-foot">
        {statuses.length > 0 && <ul className="work-status" aria-label={t.projectStatus}>{statuses.map(label => <li key={label}>{label}</li>)}</ul>}
        <a className="text-link" href={path} aria-label={p.name[lang] + ' · ' + t.details}>{t.details}</a>
      </div>
    </div>
  </article>
}

const years = [...new Set(projects.map(project => project.year))].sort((a, b) => b - a)

export function ProjectList({ lang }: { lang: Language }) {
  const t = pageCopy[lang]
  return <article className="page wrap archive"><h1>{t.work}</h1>
    {years.map(year => <section className="year-group" key={year} aria-labelledby={'year-' + year}>
      <h2 id={'year-' + year}>{year}</h2>
      <div className="project-list">{projects.filter(p => p.year === year).map((p, index) => (
        <ProjectCard key={p.slug} p={p} lang={lang} eager={year === years[0] && index < 2}/>
      ))}</div>
    </section>)}
  </article>
}

