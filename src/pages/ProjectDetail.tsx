import { useRef, useState, type MouseEvent } from 'react'
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Github, X, ZoomIn } from 'lucide-react'
import { categories, projectMethods, type Project } from '../data/projects'
import { profile } from '../data/profile'
import type { Language } from '../i18n/copy'
import { pageCopy } from '../i18n/pages'
import { ProjectImage } from './ProjectImage'
import './project-detail.css'

const assetPath = '/assets/projects/'

export function ProjectDetail({ project, lang }: { project: Project; lang: Language }) {
  const t = pageCopy[lang]
  const name = project.name[lang]
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLAnchorElement | null>(null)
  const [selected, setSelected] = useState(0)

  const images = [{ src: assetPath + project.cover[lang], caption: t.poster + ' · ' + name }]
  if (project.evidence) {
    images.push({ src: assetPath + project.evidence.file, caption: project.evidence.caption[lang] })
  }
  const current = images[selected]

  function openImage(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (!dialog.current?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    opener.current = event.currentTarget
    setSelected(index)
    dialog.current.showModal()
  }

  function moveImage(direction: number) {
    setSelected(index => (index + direction + images.length) % images.length)
  }

  function imageLink(index: number) {
    const { src, caption } = images[index]
    return <a className="detail-image-link" href={src} aria-label={t.enlarge + ' · ' + caption}
      onClick={event => openImage(event, index)}>
      <ProjectImage key={src} src={src} alt="" eager={index === 0} fallback={t.unavailable}/>
      <span className="detail-zoom" aria-hidden="true"><ZoomIn size={18}/></span>
    </a>
  }

  return <article className="page wrap detail">
    <a href="/projeler/" className="project-back" aria-label={t.backToProjects}>
      <ArrowLeft size={20} aria-hidden="true"/>
    </a>
    <div className="detail-intro">
      <div>
        <h1>{name}</h1>
        <p className="lead">{project.summary[lang]}</p>
        {(project.repository || project.demoUrl) && <div className="actions detail-actions">
          {project.repository && <a className="button secondary" href={profile.github + '/' + project.repository}>
            <Github aria-hidden="true"/> GitHub
          </a>}
          {project.demoUrl && <a className="button secondary" href={project.demoUrl}>
            {t.liveProject} <ArrowUpRight aria-hidden="true"/>
          </a>}
        </div>}
      </div>
      <figure className="detail-poster">
        {imageLink(0)}
        <figcaption>{t.poster}</figcaption>
      </figure>
    </div>
    <div className="detail-grid">
      <dl className="detail-facts">
        <div>
          <dt>{t.category}</dt>
          <dd>{project.categories.map(category => categories[category][lang]).join(' · ')}</dd>
        </div>
        <div>
          <dt>{t.projectStatus}</dt>
          <dd>{project.status?.[lang] ?? t.unspecified}</dd>
        </div>
        <div>
          <dt>{t.collaboration}</dt>
          <dd>{project.team ? t.team : t.unspecified}</dd>
        </div>
        <div>
          <dt>{t.technologies}</dt>
          <dd><ul className="detail-methods">{projectMethods(project, lang).map(method => <li key={method}>{method}</li>)}</ul></dd>
        </div>
      </dl>
      <div className="detail-prose">
        <section><h2>{t.purpose}</h2><p>{project.purpose[lang]}</p></section>
        <section><h2>{t.approach}</h2><p>{project.detail[lang]}</p></section>
        {project.contribution && <section><h2>{t.contribution}</h2><p>{project.contribution[lang]}</p></section>}
      </div>
    </div>
    {images.length > 1 && <section className="detail-gallery" aria-labelledby="project-gallery">
      <h2 id="project-gallery">{t.gallery}</h2>
      <div className="detail-gallery-grid">
        {images.slice(1).map((image, index) => <figure key={image.src}>
          {imageLink(index + 1)}
          <figcaption>{image.caption}</figcaption>
        </figure>)}
      </div>
    </section>}
    <dialog className="project-lightbox" ref={dialog} aria-label={t.gallery}
      onClose={() => opener.current?.focus({ preventScroll: true })}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}
      onKeyDown={event => {
        if (images.length < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
        event.preventDefault()
        moveImage(event.key === 'ArrowRight' ? 1 : -1)
      }}>
      <div className="project-lightbox-panel">
        <div className="project-lightbox-controls">
          {images.length > 1 && <>
            <button className="icon-button" type="button" aria-label={t.previousImage} onClick={() => moveImage(-1)}>
              <ChevronLeft aria-hidden="true"/>
            </button>
            <span aria-live="polite">{selected + 1} / {images.length}</span>
            <button className="icon-button" type="button" aria-label={t.nextImage} onClick={() => moveImage(1)}>
              <ChevronRight aria-hidden="true"/>
            </button>
          </>}
          <button className="icon-button lightbox-close" type="button" aria-label={t.close} autoFocus
            onClick={() => dialog.current?.close()}>
            <X aria-hidden="true"/>
          </button>
        </div>
        <figure className="project-lightbox-image">
          <ProjectImage key={current.src} src={current.src} alt={current.caption} fallback={t.unavailable}/>
          <figcaption>{current.caption}</figcaption>
        </figure>
      </div>
    </dialog>
  </article>
}
