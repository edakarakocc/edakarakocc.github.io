import { ArrowUpRight, Minus, Plus, X } from 'lucide-react'
import { useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { bilingual, type Localized } from '../data/projects'
import type { Language } from '../i18n/copy'
import { ActivityDiagram, SequenceDiagram, StateDiagram } from './system-diagrams/BehaviourDiagrams'
import type { DiagramProps } from './system-diagrams/Diagram'
import { ContextDiagram, DataFlowDiagram } from './system-diagrams/FlowDiagrams'
import { ClassDiagram, UseCaseDiagram } from './system-diagrams/StructureDiagrams'
import './system-modelling.css'

type DiagramEntry = {
  Drawing: (props: DiagramProps) => React.JSX.Element
  title: Localized
  description: Localized
  wide?: boolean
}

export const systemModellingHighlights = {
  tr: ['UML', 'DFD', 'Bağlam', 'Kullanım durumu', 'Etkinlik', 'Sıra', 'Sınıf', 'Durum'],
  en: ['UML', 'DFD', 'Context', 'Use case', 'Activity', 'Sequence', 'Class', 'State machine'],
}

const diagramGroups: { title: Localized; diagrams: DiagramEntry[] }[] = [
  {
    title: bilingual('Sistem sınırı ve veri akışı', 'System boundary and data flow'),
    diagrams: [
      {
        Drawing: ContextDiagram,
        title: bilingual('Bağlam diyagramı', 'Context diagram'),
        description: bilingual(
          'Ders Kayıt Sistemi’ni tek bir süreç olarak ele alır. Öğrenci, danışman ve öğrenci işleriyle alınıp verilen bilgileri sistem sınırında gösterir.',
          'Treats the registration system as a single process and maps the information it exchanges with students, advisors and the registrar.',
        ),
      },
      {
        Drawing: DataFlowDiagram,
        wide: true,
        title: bilingual('Seviye 1 veri akış diyagramı', 'Level 1 data flow diagram'),
        description: bilingual(
          'Kullanıcı belirleme, dönem planlama, uygunluk kontrolü, kayıt ve onay süreçlerini açar. Ders kataloğu, öğrenci kayıtları ve danışman onayı kayıtlarıyla veri alışverişini gösterir.',
          'Breaks the system down into user identification, semester planning, eligibility checks, registration and approval. It traces data moving to and from the course catalogue, student records and advisor approval records.',
        ),
      },
    ],
  },
  {
    title: bilingual('Kullanıcı rolleri ve kayıt akışı', 'User roles and registration flow'),
    diagrams: [
      {
        Drawing: UseCaseDiagram,
        title: bilingual('UML kullanım durumu diyagramı', 'UML use case diagram'),
        description: bilingual(
          'Ortak giriş işlemini ve üç aktörün görevlerini gösterir. Öğrenci ders seçer, danışman seçili dersleri inceler, öğrenci işleri dönemi planlar ve dersleri yönetir.',
          'Shows the shared sign-in use case and the tasks open to each role. Students select courses, advisors review selections and the registrar plans semesters and manages courses.',
        ),
      },
      {
        Drawing: ActivityDiagram,
        title: bilingual('UML etkinlik diyagramı', 'UML activity diagram'),
        description: bilingual(
          'Öğrenci, sistem ve danışman adımlarını ayrı kulvarlarda gösterir. Giriş hatasında oturum açmaya, uygunluk kontrolü veya danışman onayı olumsuzsa ders seçimine dönülür.',
          'Uses swimlanes for the student, system and advisor. A failed sign-in returns to the login step. An ineligible selection or advisor rejection sends the student back to course selection.',
        ),
      },
      {
        Drawing: SequenceDiagram,
        wide: true,
        title: bilingual('UML sıra diyagramı', 'UML sequence diagram'),
        description: bilingual(
          'Öğrenci, sistem, veritabanı ve danışman arasındaki mesajları zaman sırasına koyar. Uygun dersler için geçici kayıt oluşturulmasını ve onay ya da ret durumunun öğrenciye bildirilmesini izler.',
          'Orders the messages between the student, system, database and advisor. It traces how eligible courses become a provisional registration and how the advisor’s decision is communicated to the student.',
        ),
      },
    ],
  },
  {
    title: bilingual('Sınıf yapısı ve kayıt durumları', 'Class structure and registration states'),
    diagrams: [
      {
        Drawing: ClassDiagram,
        title: bilingual('UML sınıf diyagramı', 'UML class diagram'),
        description: bilingual(
          'Kullanıcı üst sınıfı ile Öğrenci, Danışman ve Öğrenci İşleri alt sınıflarını gösterir. Sınıf ilişkileri danışmanı öğrencilerine, DersSeçimi’ni ise öğrenciye ve derse bağlar.',
          'Shows the User superclass and its Student, Advisor and Registrar subclasses. Associations connect advisors to students and course selections to both students and courses.',
        ),
      },
      {
        Drawing: StateDiagram,
        title: bilingual('UML durum diyagramı', 'UML state machine diagram'),
        description: bilingual(
          'Bir kaydın seçim öncesinden danışman onayına, ekle-bırak dönemine ve tamamlanmaya kadar geçirdiği durumları gösterir. Ret kararı, seçimi yeniden düzenleme yolunu açar.',
          'Follows a registration from the initial state through advisor review, the add/drop period and completion. A rejection allows the student to revise the selection.',
        ),
      },
    ],
  },
]

const copy = {
  tr: {
    analysis: 'Sistem analizi ve modelleme',
    analysisText: [
      'Bağlam diyagramı sistem sınırını ve dış aktörleri tanımlar. Seviye 1 veri akış diyagramı (DFD), sınırın içindeki süreçleri ve bilgi saklanan noktaları gösterir.',
      'UML modelleri farklı soruları yanıtlar. Kullanım durumu diyagramı kimin hangi işlemi başlattığını, etkinlik diyagramı iş akışındaki kararları, sıra diyagramı mesajların zamanlamasını gösterir. Sınıf diyagramı nesne ilişkilerini, durum diyagramı ise tek bir kaydın yaşam döngüsünü açıklar.',
    ],
    design: 'Sistem tasarımı',
    roles: [
      ['Öğrenci', 'Ders listesini inceler, seçimlerini onaya gönderir ve kayıt durumunu takip eder.'],
      ['Danışman', 'Öğrencinin seçtiği dersleri inceler ve listeyi onaylar ya da reddeder.'],
      ['Öğrenci işleri', 'Dönemi açar, dersleri tanımlar, kontenjanları belirler ve ekle-bırak dönemini başlatır.'],
    ],
    relationships: 'Uygun bulunan seçim geçici kayıt olarak danışmana iletilir. Karar, kayıt durumunu günceller. Sınıf modelinde üç rol ortak Kullanıcı sınıfından türetilir. Her danışman birden çok öğrenciyle ilişkilendirilebilir ve bir öğrenci birden çok ders seçimi yapabilir.',
    diagrams: 'Diyagramlar',
    open: 'Tam boyutta aç',
    close: 'Kapat',
    zoomIn: 'Yakınlaştır',
    zoomOut: 'Uzaklaştır',
  },
  en: {
    analysis: 'System analysis and modelling',
    analysisText: [
      'The context diagram establishes the system boundary and its external actors. The level 1 data flow diagram (DFD) shows the processes and data stores inside that boundary.',
      'The UML models answer different questions. The use case diagram shows who initiates each action, the activity diagram traces decisions in the workflow, and the sequence diagram orders the messages. The class diagram shows object relationships, while the state machine follows the lifecycle of a single registration.',
    ],
    design: 'System design',
    roles: [
      ['Student', 'Reviews the course list, submits selections for approval and tracks the registration status.'],
      ['Advisor', 'Reviews the student’s selected courses and approves or rejects the list.'],
      ['Registrar', 'Opens the semester, defines courses and seat limits, and starts the add/drop period.'],
    ],
    relationships: 'Eligible selections are forwarded to the advisor as a provisional registration. The decision updates the registration status. In the class model, all three roles inherit from User. An advisor can supervise multiple students, and a student can make multiple course selections.',
    diagrams: 'Diagrams',
    open: 'Open at full size',
    close: 'Close',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
  },
}

function SystemDiagramExhibits({ lang }: { lang: Language }) {
  const t = copy[lang]
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const [active, setActive] = useState<DiagramEntry | null>(null)
  const [zoom, setZoom] = useState(1)

  function open(event: MouseEvent<HTMLButtonElement>, diagram: DiagramEntry) {
    opener.current = event.currentTarget
    setActive(diagram)
    setZoom(1)
    dialog.current?.showModal()
  }

  return <section className="detail-section system-model-diagrams">
    <h2>{t.diagrams}</h2>
    {diagramGroups.map(group => <section className="system-model-group" key={group.title.en}>
      <h3>{group.title[lang]}</h3>
      {group.diagrams.map(diagram => {
        const { Drawing, title, description, wide } = diagram
        return <figure key={title.en}
          className={wide ? 'system-model-figure system-model-figure--wide' : 'system-model-figure'}>
          <figcaption>
            <h4>{title[lang]}</h4>
            <p>{description[lang]}</p>
          </figcaption>
          <div>
            <div className="system-diagram-scroll" tabIndex={0} role="region" aria-label={title[lang]}>
              <Drawing lang={lang} title={title[lang]}/>
            </div>
            <button type="button" className="system-diagram-open" onClick={event => open(event, diagram)}
              aria-label={t.open + ' · ' + title[lang]} aria-haspopup="dialog">
              {t.open} <ArrowUpRight size={14} aria-hidden="true"/>
            </button>
          </div>
        </figure>
      })}
    </section>)}
    <dialog className="system-diagram-dialog" ref={dialog} aria-label={active?.title[lang]}
      onClose={() => { setActive(null); opener.current?.focus({ preventScroll: true }) }}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      {active && <div className="system-diagram-window">
        <div className="system-diagram-toolbar">
          <h3>{active.title[lang]}</h3>
          <div className="system-diagram-controls">
            <button type="button" className="icon-button" aria-label={t.zoomOut} disabled={zoom === 1}
              onClick={() => setZoom(value => Math.max(1, value - .25))}><Minus aria-hidden="true"/></button>
            <output aria-live="polite">{new Intl.NumberFormat(lang, { style: 'percent' }).format(zoom)}</output>
            <button type="button" className="icon-button" aria-label={t.zoomIn} disabled={zoom === 2}
              onClick={() => setZoom(value => Math.min(2, value + .25))}><Plus aria-hidden="true"/></button>
            <button type="button" className="icon-button" aria-label={t.close} autoFocus
              onClick={() => dialog.current?.close()}><X aria-hidden="true"/></button>
          </div>
        </div>
        <div className="system-diagram-scroll" tabIndex={0} role="region" aria-label={active.title[lang]}
          style={{ '--diagram-zoom': zoom } as CSSProperties}>
          <active.Drawing lang={lang} title={active.title[lang]}/>
        </div>
      </div>}
    </dialog>
  </section>
}

export function SystemModellingDetails({ lang }: { lang: Language }) {
  const t = copy[lang]

  return <>
    <section className="detail-section detail-overview">
      <h2>{t.analysis}</h2>
      <div className="detail-prose">{t.analysisText.map(text => <p key={text}>{text}</p>)}</div>
    </section>
    <section className="detail-section detail-overview">
      <h2>{t.design}</h2>
      <div className="detail-prose">
        <dl className="system-model-roles detail-modes">
          {t.roles.map(([role, description]) => <div key={role}>
            <dt>{role}</dt><dd>{description}</dd>
          </div>)}
        </dl>
        <p>{t.relationships}</p>
      </div>
    </section>
    <SystemDiagramExhibits lang={lang}/>
  </>
}
