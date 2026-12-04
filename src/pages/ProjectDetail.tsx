import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type SyntheticEvent } from 'react'
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Github, X } from 'lucide-react'
import { projectCategories, projectStack, type Project } from '../data/projects'
import { profile } from '../data/profile'
import type { Language } from '../i18n/copy'
import { pageCopy } from '../i18n/pages'
import { BertCrfResearch } from './BertCrfResearch'
import { DatabaseDesignDetails } from './DatabaseDesignDetails'
import { HvacSimulationDetails } from './HvacSimulationDetails'
import { LabVerseDetails, labVerseGalleryCopy } from './LabVerseDetails'
import { MovieRecommendationDetails } from './MovieRecommendationDetails'
import { PageHeader } from './PageHeader'
import { SystemModellingDetails, systemModellingHighlights } from './SystemModellingDetails'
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
  const isArduino = project.slug === 'arduino-guvenlik'
  const isHvac = project.slug === 'hvac'
  const isDatabaseDesign = project.slug === 'veritabani-tasarimi'
  const isLabVerse = project.slug === 'labverse'
  const isSystemModelling = project.slug === 'sistem-modelleme'
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLAnchorElement | null>(null)
  const galleryTrack = useRef<HTMLDivElement>(null)
  const galleryId = useId()
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null)
  const [failed, setFailed] = useState<string[]>([])
  const [imageRatios, setImageRatios] = useState<Record<string, number>>({})
  const gallery = (project.gallery ?? []).filter(item => item.file && !failed.includes(assetPath + item.file))
    .map(item => ({ src: assetPath + item.file, caption: item.caption[lang] }))
  const hasCarousel = gallery.length > 0
  const initialGalleryIndex = !isLabVerse && gallery.length > 2 ? 1 : 0
  const activeGalleryIndex = Math.min(galleryIndex ?? initialGalleryIndex, gallery.length - 1)
  const current = gallery[activeGalleryIndex]
  const stack = projectStack(project, lang)
  const highlights = isSystemModelling ? systemModellingHighlights[lang] : project.highlights ?? stack.flatMap(group => group.items)
  const overview = project.overview ?? (project.detail ? [project.detail] : [])
  const repositoryUrl = project.repositoryUrl ?? (project.repository && profile.github + '/' + project.repository)

  function centerGalleryImage(index: number, behavior: ScrollBehavior) {
    const track = galleryTrack.current
    const slide = track?.children[index]
    if (track && slide instanceof HTMLElement) {
      track.scrollTo({ left: slide.offsetLeft + (slide.offsetWidth - track.clientWidth) / 2, behavior })
    }
  }

  useLayoutEffect(() => {
    if (hasCarousel) centerGalleryImage(initialGalleryIndex, 'instant')
  }, [hasCarousel, initialGalleryIndex])

  function selectGalleryImage(index: number, instant = false) {
    const count = gallery.length
    const next = (index + count) % count
    if (instant || dialog.current?.open) {
      setGalleryIndex(next)
      centerGalleryImage(next, 'instant')
    } else {
      centerGalleryImage(next, index === next ? 'auto' : 'instant')
    }
  }

  function syncGallery(track: HTMLDivElement) {
    if (dialog.current?.open) return
    const [first, second] = track.children
    if (first instanceof HTMLElement && second instanceof HTMLElement) {
      const step = second.offsetLeft - first.offsetLeft
      if (step > 0) setGalleryIndex(Math.max(0, Math.min(gallery.length - 1, Math.round(track.scrollLeft / step))))
    }
  }

  function openImage(event: MouseEvent<HTMLAnchorElement>, image: ProjectVisual) {
    if (!dialog.current?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    opener.current = event.currentTarget
    selectGalleryImage(gallery.indexOf(image), true)
    dialog.current.showModal()
  }

  function moveGallery(direction: number) {
    selectGalleryImage(activeGalleryIndex + direction)
  }

  function rememberImageRatio(src: string, event: SyntheticEvent<HTMLImageElement>) {
    const { naturalWidth, naturalHeight } = event.currentTarget
    if (naturalWidth && naturalHeight) {
      const ratio = naturalWidth / naturalHeight
      setImageRatios(previous => previous[src] === ratio ? previous : { ...previous, [src]: ratio })
    }
  }

  function galleryArrow(direction: -1 | 1, controls?: string) {
    return <button className="icon-button gallery-side-arrow" type="button" aria-controls={controls}
      aria-label={direction < 0 ? t.previousImage : t.nextImage} onClick={() => moveGallery(direction)}>
      {direction < 0 ? <ChevronLeft aria-hidden="true"/> : <ChevronRight aria-hidden="true"/>}
    </button>
  }

  function galleryDots() {
    return <div className="gallery-dots" role="group" aria-label={t.gallery}>
      {gallery.map((image, index) => <button key={image.src} type="button"
        aria-label={`${index + 1}. ${image.caption}`}
        aria-current={index === activeGalleryIndex ? 'true' : undefined}
        onClick={() => selectGalleryImage(index)}/>)}
    </div>
  }

  function imageLink(image: ProjectVisual) {
    return <a className="detail-image-link" href={image.src} aria-label={t.enlarge + ' · ' + image.caption}
      onClick={event => openImage(event, image)}>
      <img src={image.src} alt={image.caption} loading="lazy" decoding="async"
        onLoad={event => rememberImageRatio(image.src, event)}
        onError={() => setFailed(previous => [...previous, image.src])}/>
    </a>
  }

  const gallerySection = hasCarousel && !isDatabaseDesign && <section
    className={'detail-section detail-gallery-carousel' + (isLabVerse ? ' labverse-gallery' : '')}
    aria-label={isLabVerse ? labVerseGalleryCopy[lang].title : t.gallery}>
    {isHvac && <h2 className="hvac-gallery-heading">{lang === 'tr' ? 'Çalışan simülasyon' : 'Simulation in operation'}</h2>}
    {isLabVerse && <>
      <h2>{labVerseGalleryCopy[lang].title}</h2>
      <p className="labverse-gallery-intro">{labVerseGalleryCopy[lang].intro}</p>
    </>}
    <div className="gallery-media-row">
      {gallery.length > 1 && galleryArrow(-1, galleryId)}
      <div ref={galleryTrack} id={galleryId} className="detail-gallery-track" tabIndex={0}
        onScroll={event => syncGallery(event.currentTarget)}
        onKeyDown={event => {
          if (event.target !== event.currentTarget || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
          event.preventDefault()
          moveGallery(event.key === 'ArrowRight' ? 1 : -1)
        }}>
        {gallery.map(image => <figure key={image.src}>{imageLink(image)}</figure>)}
      </div>
      {gallery.length > 1 && galleryArrow(1, galleryId)}
      {isLabVerse && <p className="labverse-gallery-caption">{current?.caption}</p>}
    </div>
    {galleryDots()}
  </section>

  return <article className={'fh-content detail detail--project' + (isArduino ? ' detail--arduino' : '')}><div className="listing-inner">
    <a href="/projeler/" className="project-back" aria-label={t.backToProjects}>
      <ArrowLeft size={20} aria-hidden="true"/>
    </a>
    <div className="detail-intro">
      <div>
        <PageHeader label={projectCategories(project, lang)}
          title={name} description={(project.detailSummary ?? project.summary)[lang]}/>
        <dl className="detail-meta">
          <div><dt>{t.year}</dt><dd>{project.year}</dd></div>
          {project.status && <div><dt>{t.projectStatus}</dt><dd>{project.status[lang]}</dd></div>}
          {project.team && <div><dt>{t.collaboration}</dt><dd>{isArduino ? t.team : t.teamBadge}</dd></div>}
        </dl>
      </div>
      {highlights.length > 0 && <Tags label={t.technologies} items={highlights}/>}
    </div>

    {!isLabVerse && gallerySection}

    {project.simulation && <section className="detail-section detail-simulation">
      <h2>{project.simulation.title[lang]}</h2>
      <div className="detail-prose detail-simulation-intro">
        <p>{project.simulation.description[lang]}</p>
      </div>
      <a className="detail-action" href={project.simulation.url} target="_blank" rel="noreferrer">
        {lang === 'tr' ? 'Wokwi’de aç' : 'Open in Wokwi'} <ArrowUpRight size={16} aria-hidden="true"/>
      </a>
      <iframe className="detail-simulation-frame" src={project.simulation.embedUrl}
        title={project.simulation.title[lang]} loading="lazy"/>
    </section>}

    {(overview.length > 0 || project.operatingStates || project.purpose || project.contribution || repositoryUrl) && <section className="detail-section detail-overview">
      <h2>{t.approach}</h2>
      <div className="detail-prose">
        {overview.map(paragraph => <p key={paragraph.en}>{paragraph[lang]}</p>)}
        {project.operatingStates && <>
          <h3>{lang === 'tr' ? 'Güvenlik durumları' : 'Security states'}</h3>
          <dl className="detail-modes">
            {project.operatingStates.map(state => <div key={state.name.en}>
              <dt>{state.name[lang]}</dt><dd>{state.description[lang]}</dd>
            </div>)}
          </dl>
        </>}
        {project.purpose && <><h3>{t.purpose}</h3><p>{project.purpose[lang]}</p></>}
        {project.contribution && <><h3>{t.contribution}</h3><p>{project.contribution[lang]}</p></>}
        {repositoryUrl && <div className="detail-actions">
          <a className="detail-action" href={repositoryUrl}>
            <Github size={16} aria-hidden="true"/> GitHub
          </a>
        </div>}
      </div>
    </section>}
    {isLabVerse && <>{gallerySection}<LabVerseDetails lang={lang}/></>}
    {Boolean(project.features?.length) && <section className="detail-section">
      <h2>{t.features}</h2>
      <ul className="detail-prose detail-features">
        {project.features?.map(feature => <li key={feature.en}>{feature[lang]}</li>)}
      </ul>
    </section>}
    {project.featureGroups && <section className="detail-section">
      <h2>{t.features}</h2>
      <div className="detail-prose">
        {project.featureGroups.map(group => <div key={group.title.en}>
          <h3>{group.title[lang]}</h3>
          <ul className="detail-features">
            {group.items.map(item => <li key={item.en}>{item[lang]}</li>)}
          </ul>
        </div>)}
      </div>
    </section>}
    {project.evaluation && <section className="detail-section detail-overview">
      <h2>{lang === 'tr' ? 'Deneysel sonuçlar' : 'Experimental results'}</h2>
      <div className="detail-prose">
        {project.evaluation.notes.map(note => <p key={note.en}>{note[lang]}</p>)}
        <div className="detail-actions">
          <a className="detail-action" href={project.evaluation.source}>
            {lang === 'tr' ? 'Deney kayıtları' : 'Evaluation notes'} <ArrowUpRight size={16} aria-hidden="true"/>
          </a>
        </div>
      </div>
    </section>}
    {project.slug === 'bert-crf' && <BertCrfResearch lang={lang}/>}
    {isHvac && <HvacSimulationDetails lang={lang}/>}
    {project.slug === 'film-tavsiye' && <MovieRecommendationDetails lang={lang}/>}
    {isDatabaseDesign && <DatabaseDesignDetails lang={lang} diagrams={gallery.map(image => <figure key={image.src}>
      <figcaption>
        <span>{image.caption}</span>
        <a className="database-diagram-original" href={image.src} target="_blank" rel="noreferrer"
          aria-label={(lang === 'tr' ? 'Tam boyutta aç' : 'Open at full size') + ' · ' + image.caption}>
          {lang === 'tr' ? 'Tam boyutta aç' : 'Open at full size'} <ArrowUpRight size={14} aria-hidden="true"/>
        </a>
      </figcaption>
      {imageLink(image)}
    </figure>)}/>}
    {isSystemModelling ? <SystemModellingDetails lang={lang}/> : !isLabVerse && stack.length > 0 && <section className="detail-section">
      <h2>{t.stack}</h2>
      <dl className="detail-stack">{stack.map(group => <div key={group.label}>
        <dt>{group.label}</dt><dd><Tags label={group.label} items={group.items}/></dd>
      </div>)}</dl>
    </section>}
    {(project.videoUrl || project.demoUrl) && <section className="detail-section">
      <h2>{t.demo}</h2>
      <div className="detail-demo">
        {project.videoUrl && <video src={project.videoUrl} controls preload="metadata" aria-label={name + ' · ' + t.demo}/>}
        {project.demoUrl && <a className="detail-action" href={project.demoUrl}>{t.liveProject}<ArrowUpRight size={16}/></a>}
      </div>
    </section>}
    {Boolean(project.members?.length) &&
      <section className="detail-section">
        <h2>{lang === 'tr' ? 'Proje ekibi' : 'Project team'}</h2>
        <ul className="detail-team detail-prose">
          {project.members?.map(member => <li key={member.name}>
            <h3>{member.name}</h3>
            <p>{member.contribution[lang]}</p>
            <div className="detail-team-links">
              <a href={member.github} target="_blank" rel="noopener noreferrer" aria-label={member.name + ' · GitHub'}>
                <Github size={16} aria-hidden="true"/> GitHub
              </a>
              <a href={member.portfolio} target="_blank" rel="noopener noreferrer"
                aria-label={member.name + ' · ' + (lang === 'tr' ? 'Portfolyo' : 'Portfolio')}>
                {lang === 'tr' ? 'Portfolyo' : 'Portfolio'} <ArrowUpRight size={16} aria-hidden="true"/>
              </a>
            </div>
          </li>)}
        </ul>
      </section>}

    {current && <dialog className="project-lightbox" style={{ '--image-ratio': imageRatios[current.src] } as CSSProperties}
      ref={dialog} aria-label={t.gallery}
      onClose={() => {
        const activeLink = galleryTrack.current?.children[activeGalleryIndex]?.querySelector('a')
        const focusTarget = activeLink || opener.current
        focusTarget?.focus({ preventScroll: true })
      }}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}
      onKeyDown={event => {
        if (gallery.length < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
        event.preventDefault()
        moveGallery(event.key === 'ArrowRight' ? 1 : -1)
      }}>
      <button className="icon-button lightbox-close" type="button" aria-label={t.close} autoFocus
        onClick={() => dialog.current?.close()}><X aria-hidden="true"/></button>
      <span className="project-lightbox-status" role="status">{current.caption} · {activeGalleryIndex + 1} / {gallery.length}</span>
      <div className="gallery-media-row">
        {gallery.length > 1 && galleryArrow(-1)}
        <figure className="project-lightbox-image">
          <img key={current.src} src={current.src} alt={current.caption}
            onLoad={event => rememberImageRatio(current.src, event)}/>
        </figure>
        {gallery.length > 1 && galleryArrow(1)}
      </div>
      {galleryDots()}
    </dialog>}
  </div></article>
}
