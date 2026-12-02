import { projects, projectCategories, projectMethods, projectPath, type Project } from '../data/projects'
import type { Language } from '../i18n/copy'
import { pageCopy } from '../i18n/pages'
import { PageHeader } from './PageHeader'
import { ProjectImage } from './ProjectImage'
import './projects.css'

function ProjectCard({ project, lang, eager }: { project: Project; lang: Language; eager: boolean }) {
  const t = pageCopy[lang]
  const path = projectPath(project)
  const name = project.name[lang]
  const cover = '/assets/projects/' + project.cover[lang]
  const status = [project.status?.[lang], project.team && t.team].filter(Boolean).join(' · ')

  return <article className="fh-card">
    <a className={project.flushCover ? 'fh-cover fh-cover--flush' : 'fh-cover'} href={path} aria-label={name}>
      <ProjectImage key={cover} src={cover} alt="" fallback={name} eager={eager}/>
    </a>
    <div className="fh-card-body">
      <div>
        <h3><a href={path}>{name}</a></h3>
        <p className="fh-category">{projectCategories(project, lang)}</p>
      </div>
      <p>{project.summary[lang]}</p>
      <ul aria-label={t.technologies}>
        {projectMethods(project, lang).map(method => <li key={method}>{method}</li>)}
      </ul>
      {status && <p className="archive-status">{status}</p>}
      <a className="fh-detail" href={path} aria-label={t.details + ' · ' + name}>{t.details} <span aria-hidden="true">↗</span></a>
    </div>
  </article>
}

const years = [...new Set(projects.map(project => project.year))].sort((a, b) => b - a)

export function ProjectList({ lang }: { lang: Language }) {
  const t = pageCopy[lang]
  return <article className="fh-content project-archive">
    <div className="page-shell archive-inner">
      <PageHeader showProfileName label={t.archiveLabel} title={t.archiveTitle} description={t.archiveIntro}/>
      {years.map(year => <section className="archive-year" key={year} aria-labelledby={'year-' + year}>
        <h2 id={'year-' + year}>{year}</h2>
        <div className="fh-cards">
          {projects.filter(project => project.year === year).map((project, index) => (
            <ProjectCard key={project.slug} project={project} lang={lang} eager={year === years[0] && index < 3}/>
          ))}
        </div>
      </section>)}
    </div>
  </article>
}
