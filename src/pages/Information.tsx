import { useRef, useState } from 'react'
import { FileText, X } from 'lucide-react'
import { certificates, resumes, type Certificate } from '../data/documents'
import { experience } from '../data/experience'
import { profile } from '../data/profile'
import { copy, sectionIds, type Language, type Section } from '../i18n/copy'
import { pageCopy } from '../i18n/pages'

function Gallery({ lang }: { lang: Language }) {
  const [selected, setSelected] = useState<Certificate | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const t = pageCopy[lang]
  if (!certificates.length) return <p className="empty-note">{copy[lang].certificateNote}</p>
  return <>
    <div className="gallery">{certificates.map(c => <button key={c.image} onClick={() => { setSelected(c); dialog.current?.showModal() }}>
      <img src={c.image} alt={c.name[lang]}/><span>{c.name[lang]} · {c.issuer}</span>
    </button>)}</div>
    <dialog ref={dialog} className="preview" aria-label={selected?.name[lang]} onClose={() => setSelected(null)}>
      <button className="icon-button" onClick={() => dialog.current?.close()} aria-label={t.close}><X/></button>
      {selected && <><img src={selected.image} alt={selected.name[lang]}/><h2>{selected.name[lang]}</h2>
        <p>{selected.issuer}{selected.date && ' · ' + selected.date}</p>
        {selected.verification && <a href={selected.verification} className="text-link">{t.verify}</a>}</>}
    </dialog>
  </>
}

export function Information({page,lang}: { page: Section; lang: Language }) {
  const t = copy[lang]
  const labels = pageCopy[lang]
  return <article className="page wrap">
    <h1>{t.nav[sectionIds.indexOf(page)]}</h1>
    {page === 'deneyim' && experience.map((e,i) => <section className="spread" key={e.organization.tr}>
      <div><h2>{e.organization[lang]}</h2><p className="kicker">{e.role[lang]}</p></div><p>{labels.exp[i]}</p>
    </section>)}
    {page === 'egitim' && <div className="spread"><aside><h2>{t.university}</h2><p>{t.degree} · {t.year}</p>
      <div className="gpa"><span className="kicker">{t.gpa}</span><strong>{profile.gpa}</strong></div>
      </aside><div><h2>{t.studies}</h2>
      <h3>{labels.modeling}</h3><p>{labels.modelingText}</p>
      <h3>{labels.db}</h3><p>{labels.dbText}</p>
      <h3>{labels.embedded}</h3><p>{labels.embeddedText}</p></div></div>}
    {page === 'sertifikalar' && <Gallery lang={lang}/>}
    {page === 'ozgecmis' && <div className="cv-grid">{(['tr','en'] as const).map((code,i) => <section key={code} className="cv-item">
      <FileText aria-hidden="true"/><h2>{labels.resumes[i]}</h2>
      {resumes[code] ? <div className="actions"><a className="text-link" href={resumes[code]}>{labels.view}</a>
        <a className="text-link" href={resumes[code]} download>{labels.download}</a></div> : <p>{labels.pending}</p>}
    </section>)}</div>}
  </article>
}
