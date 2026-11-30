import { useRef, useState, type MouseEvent } from 'react'
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Github, X, ZoomIn } from 'lucide-react'
import { categories, projectStack, type Project } from '../data/projects'
import { profile } from '../data/profile'
import type { Language } from '../i18n/copy'
import { pageCopy } from '../i18n/pages'
import { PageHeader } from './PageHeader'
import './project-detail.css'

const assetPath = '/assets/projects/'
type ProjectVisual = { src: string; caption: string }

function Tags({ items, label }: { items: string[]; label: string }) {
  return <ul className="detail-tags" aria-label={label}>
    {items.map(item => <li key={item}>{item}</li>)}
  </ul>
}

export function MissingPage({ lang, project }: { lang: Language; project: boolean }) {
  const t = pageCopy[lang]
  return <article className="fh-content detail"><div className="listing-inner">
    <PageHeader label="404" title={project ? t.missing : t.missingPage} description={[]}/>
    <a className="detail-action" href="/projeler/"><ArrowLeft size={16}/>{t.backToProjects}</a>
  </div></article>
}

export function ProjectDetail({ project, lang }: { project: Project; lang: Language }) {
  const t = pageCopy[lang]
  const name = project.name[lang]
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLAnchorElement | null>(null)
  const [selected, setSelected] = useState(0)
  const [failed, setFailed] = useState<string[]>([])
  const coverFile = project.cover?.[lang]
  const cover = coverFile && !failed.includes(assetPath + coverFile)
    ? { src: assetPath + coverFile, caption: t.poster + ' · ' + name } : undefined
  const gallery = (project.gallery ?? []).filter(item => item.file && !failed.includes(assetPath + item.file))
    .map(item => ({ src: assetPath + item.file, caption: item.caption[lang] }))
  const images = cover ? [cover, ...gallery] : gallery
  const current = images[selected] ?? images[0]
  const stack = projectStack(project, lang)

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

  function imageLink(image: ProjectVisual, eager = false) {
    return <a className="detail-image-link" href={image.src} aria-label={t.enlarge + ' · ' + image.caption}
      onClick={event => openImage(event, images.indexOf(image))}>
      <img src={image.src} alt={image.caption} loading={eager ? 'eager' : 'lazy'} decoding="async"
        onError={() => setFailed(previous => [...previous, image.src])}/>
      <span className="detail-zoom" aria-hidden="true"><ZoomIn size={17}/></span>
    </a>
  }

  return <article className="fh-content detail"><div className="listing-inner">
    <a href="/projeler/" className="project-back" aria-label={t.backToProjects}>
      <ArrowLeft size={20} aria-hidden="true"/>
    </a>
    <div className="detail-intro">
      <div>
        <PageHeader label={project.categories.map(category => categories[category][lang]).join(' · ')}
          title={name} description={project.summary[lang]}/>
        <dl className="detail-meta">
          <div><dt>{t.year}</dt><dd>{project.year}</dd></div>
          {project.status && <div><dt>{t.projectStatus}</dt><dd>{project.status[lang]}</dd></div>}
          {project.team && <div><dt>{t.collaboration}</dt><dd>{t.team}</dd></div>}
        </dl>
        {stack.length > 0 && <Tags label={t.technologies} items={stack.flatMap(group => group.items)}/>}
        {(project.repository || project.demoUrl) && <div className="detail-actions">
          {project.repository && <a className="detail-action" href={profile.github + '/' + project.repository}>
            <Github size={16}/> GitHub
          </a>}
          {project.demoUrl && <a className="detail-action" href={project.demoUrl}>{t.liveProject}<ArrowUpRight size={16}/></a>}
        </div>}
      </div>
      {cover && <figure className="detail-poster">{imageLink(cover, true)}</figure>}
    </div>

    {(project.detail || project.purpose || project.contribution) && <section className="detail-section">
      <h2>{t.approach}</h2>
      <div className="detail-prose">
        {project.detail && <p>{project.detail[lang]}</p>}
        {project.purpose && <><h3>{t.purpose}</h3><p>{project.purpose[lang]}</p></>}
        {project.contribution && <><h3>{t.contribution}</h3><p>{project.contribution[lang]}</p></>}
      </div>
    </section>}
    {gallery.length > 0 && <section className="detail-section">
      <h2>{t.gallery}</h2>
      <div className="detail-gallery-grid">
        {gallery.map(image => <figure key={image.src}>{imageLink(image)}<figcaption>{image.caption}</figcaption></figure>)}
      </div>
    </section>}
    {(project.videoUrl || project.demoUrl) && <section className="detail-section">
      <h2>{t.demo}</h2>
      <div className="detail-demo">
        {project.videoUrl && <video src={project.videoUrl} controls preload="metadata" aria-label={name + ' · ' + t.demo}/>}
        {project.demoUrl && <a className="detail-action" href={project.demoUrl}>{t.liveProject}<ArrowUpRight size={16}/></a>}
      </div>
    </section>}
    {stack.length > 0 && <section className="detail-section">
      <h2>{t.stack}</h2>
      <dl className="detail-stack">{stack.map(group => <div key={group.label}>
        <dt>{group.label}</dt><dd><Tags label={group.label} items={group.items}/></dd>
      </div>)}</dl>
    </section>}

    {current && <dialog className="project-lightbox" ref={dialog} aria-label={t.gallery}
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
            onClick={() => dialog.current?.close()}><X aria-hidden="true"/></button>
        </div>
        <figure className="project-lightbox-image">
          <img src={current.src} alt={current.caption} loading="lazy"/>
          <figcaption>{current.caption}</figcaption>
        </figure>
      </div>
    </dialog>}
  </div></article>
}
