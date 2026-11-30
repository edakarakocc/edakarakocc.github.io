import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Language } from '../i18n/copy'
import { aboutCopy } from '../i18n/about'
import { profile } from '../data/profile'
import { wallCertificates, type WallCertificate } from '../data/wallCertificates'
import './about.css'

type LangProps = {lang: Language}

function AboutIntro({lang}: LangProps) {
  const t = aboutCopy[lang]
  return <section className="ab-intro ab-width" aria-labelledby="ab-heading">
    <div className="ab-bio">
      <span className="ab-label">{t.about}</span>
      <h1 id="ab-heading">{t.headline}</h1>
      {t.intro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </div>
    <section className="ab-profile-card" aria-labelledby="ab-profile-title">
      <h2 id="ab-profile-title">{t.educationAndLanguages}</h2>
      <dl className="ab-grade">
        <dt className="ab-label">{t.average}</dt>
        <dd>{profile.gpa}</dd>
      </dl>
      <div className="ab-languages">
        <h3 className="ab-label">{t.languages}</h3>
        <dl>
          <div><dt>{t.turkish}</dt><dd>{t.native}</dd></div>
          <div><dt>{t.english}</dt><dd>B2</dd></div>
        </dl>
      </div>
    </section>
  </section>
}

function CertificateDetail({certificate: c, lang, onDismiss}: LangProps & {certificate: WallCertificate; onDismiss: () => void}) {
  const ref = useRef<HTMLDialogElement>(null)
  const t = aboutCopy[lang]
  useEffect(() => {ref.current?.showModal()}, [])
  const close = () => ref.current?.close()
  const linkLabel = c.portal ? t.portal : t.verify
  return <dialog className="ab-detail" ref={ref} aria-labelledby="cert-title" onClose={onDismiss}
    onClick={event => {
      if (event.target !== event.currentTarget) return
      const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) close()
    }}>
    <div className="ab-modal-bar"><span className="ab-label">{t.detail} / {String(c.number).padStart(2, '0')}</span>
      <button autoFocus type="button" onClick={close} aria-label={t.close}>×</button></div>
    <div className="ab-detail-grid"><img src={c.image} alt={c.name[lang]}/>
      <div className="ab-detail-copy"><div><h2 id="cert-title">{c.name[lang]}</h2><p>{c.issuer}</p><small>{c.issued[lang]}</small></div>
        <p>{c.description[lang]}</p>
        {c.verification && <div><small>{c.portal ? t.portal : t.url}</small><a href={c.verification}>{c.verification}</a></div>}
        {c.credential && <div><small>{c.credential.label[lang]}</small>{c.credential.value}</div>}
        <div className="ab-modal-actions">{c.verification && <a href={c.verification}>{linkLabel} ↗</a>}<button type="button" onClick={close}>{t.close}</button></div>
      </div>
    </div>
  </dialog>
}

function HangingFrame({c, lang, open}: LangProps & {c: WallCertificate; open: () => void}) {
  const [x,y,width] = c.position
  const style = {left: x/1152*100+'%', top: y/1368*100+'%', width: width/1152*100+'%', '--frame-color': c.frame} as CSSProperties
  return <button type="button" className={'ab-hanging'+(width>400?' ab-large':'')} style={style} onClick={open} aria-haspopup="dialog">
    <svg className="ab-wire" viewBox="0 0 100 38" preserveAspectRatio="none" aria-hidden="true"><path d="M0 37 L50 2 L100 37" vectorEffect="non-scaling-stroke"/></svg>
    <span className="ab-mount">
      <img loading="lazy" src={c.image} alt=""/>
      <span className="ab-hover-label" aria-hidden="true"><b>{c.name[lang]}</b>{c.issuer}</span>
    </span>
    <strong>{c.caption[lang]}</strong><span className="ab-issuer">{c.wallIssuer}</span>
  </button>
}

// Follow the visual reading order, while retaining each document’s Figma detail number.
const wallOrder = [1,2,6,7,8,3,4,5,9].map(number => wallCertificates.find(c => c.number === number)!)
function CertificateWall({lang}: LangProps) {
  const [selected,setSelected] = useState<WallCertificate | null>(null)
  const t = aboutCopy[lang]
  return <section className="ab-wall-section ab-width" aria-labelledby="ab-wall-title">
    <div className="ab-section-head"><div><h2 id="ab-wall-title">{t.wall}</h2><p>{t.wallIntro}</p></div>
      <span className="ab-count">{wallOrder.length} {t.certificates}</span></div>
    <div className="ab-wall">{wallOrder.map(c=><HangingFrame key={c.number} c={c} lang={lang} open={()=>setSelected(c)}/>)}
      <p className="ab-wall-note">{t.wallNote}</p></div>
    {selected && <CertificateDetail lang={lang} certificate={selected} onDismiss={()=>setSelected(null)}/>}
  </section>
}

function OngoingCourses({lang}: LangProps) {
  const t = aboutCopy[lang]
  return <section className="ab-learning" aria-labelledby="ongoing-learning"><div className="ab-width">
    <div className="ab-section-head"><div><h2 id="ongoing-learning">{t.learning}</h2><p>{t.learningIntro}</p></div></div>
    <div className="ab-courses">{t.courses.map(course => <article key={course.title}>
      <div><small>{course.kind}</small><span>{t.ongoing}</span></div>
      <h3>{course.title}</h3>
      <dl>
        <div><dt>{course.creditLabel}</dt><dd>{course.credit}</dd></div>
        <div><dt>{t.fieldLabel}</dt><dd>{course.field}</dd></div>
      </dl>
    </article>)}</div></div></section>
}

export function About({lang}: LangProps) {
  return <div className="fh-content about-page"><AboutIntro lang={lang}/><CertificateWall lang={lang}/><OngoingCourses lang={lang}/></div>
}
