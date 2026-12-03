import { ArrowUpRight } from 'lucide-react'
import type { Language } from '../i18n/copy'
import './labverse-details.css'

const architectureImage = '/assets/projects/evidence/labverse/architecture.webp'
const performanceValues = ['< 200 ms', '< 1 s', '≥ 30 FPS']

export const labVerseGalleryCopy = {
  tr: {
    title: 'Arayüz tasarımları',
    intro: 'Gemini desteğiyle hazırlanan taslaklar, öğrencinin deney seçmesinden öğretim üyesinin sonuçları incelemesine kadar planlanan akışı gösteriyor.',
  },
  en: {
    title: 'Interface designs',
    intro: 'These Gemini-assisted mockups show the proposed flow from choosing an experiment to reviewing results as an instructor.',
  },
}

const copy = {
  tr: {
    architecture: 'Sistem mimarisi',
    diagram: 'LabVerse’in önerilen beş katmanlı sistem mimarisi',
    openDiagram: 'Şemayı tam boyutta aç',
    layers: [
      ['İstemci', 'Android ve iOS istemcileri, AR arayüzü ile öğrenci ve öğretim üyesi panelleri.'],
      ['Uygulama', 'API ağ geçidinin arkasında kimlik doğrulama, deney yönetimi, devre simülasyonu ve raporlama servisleri.'],
      ['Yapay zekâ ve analitik', 'Bileşen tanıma, bağlantı hatası tespiti, uyarlanabilir öğrenme ve öğrenciye açıklayıcı geri bildirim.'],
      ['Veri', 'Deney kayıtları için veritabanı, 3B modeller ve raporlar için dosya depolama, analiz için telemetri kayıtları.'],
      ['Altyapı', 'Yük dengeleme, CDN, mikroservis orkestrasyonu ve otomatik ölçeklenen bulut ortamı.'],
    ],
    features: 'Planlanan özellikler',
    featureGroups: [
      ['Sanal laboratuvar', '3B bileşenleri sürükleyip bırakarak devre kurma, gerçek zamanlı simülasyon, sanal osiloskop, multimetre ve sinyal üreteci.'],
      ['Deney sırasında rehberlik', 'Hatalı bağlantıları belirleme, öğrenci seviyesine göre açıklama ve deney sonunda otomatik rapor oluşturma.'],
      ['Ders ve sınıf takibi', 'Öğrenci panelinden deneylere ve raporlara erişim. Öğretim üyesi panelinden deney atama, ilerleme ve hata eğilimlerini inceleme.'],
    ],
    requirements: 'Gereksinim analizi',
    functional: 'Temel kullanım senaryoları',
    functionalText: 'E-posta ve parolayla giriş, VR kalibrasyonu, deney verisini koruyarak AR ile VR arasında geçiş, devre kurma ve simülasyon, deney raporunu indirme ve öğrenci ilerlemesini izleme.',
    nonFunctional: 'Performans ve kararlılık hedefleri',
    targetLabels: ['Arayüz tepki süresi', 'Yapay zekâ analiz süresi', 'AR/VR kare hızı'],
    targetNote: 'Bunlar gereksinim analizinde tanımlanan hedeflerdir. Yüzey takibinde sanal bileşenlerin yerinden kaymaması da bir kararlılık koşuludur.',
    stack: 'Teknik altyapı',
    technology: [
      ['Planlanan uyumluluk', 'Android için ARCore, iOS için ARKit. Bulutta API ve mikroservis tabanlı SaaS altyapısı ile yapay zekâ analizi.'],
      ['Değerlendirilen seçenekler', '3B geliştirme için Unity veya Unreal Engine, yapay zekâ için Python ve TensorFlow ya da PyTorch, veri katmanı için PostgreSQL veya Firestore.'],
      ['Tasarımda kullanılan araç', 'Arayüz taslakları Gemini desteğiyle hazırlandı.'],
    ],
    planning: 'Planlama ve analiz çıktıları',
    outputs: [
      ['Sistem analizi', 'Fonksiyonel ve fonksiyonel olmayan gereksinim tabloları, kullanım senaryoları, UML sınıf modeli ve ER veri modeli.'],
      ['Pazar ve maliyet', 'Labster, PhET ve Multisim Live gibi örneklerle rakip analizi. Öngörülen 16 haftalık geliştirme planı ve donanım, lisans ile insan kaynağı için 1.568.000 TL tahmini bütçe.'],
    ],
  },
  en: {
    architecture: 'System architecture',
    diagram: 'The proposed five-layer LabVerse system architecture',
    openDiagram: 'Open the diagram at full size',
    layers: [
      ['Client', 'Android and iOS clients, an AR interface, and student and instructor dashboards.'],
      ['Application', 'An API gateway in front of authentication, experiment management, circuit simulation and reporting services.'],
      ['AI and analytics', 'Component recognition, wiring fault detection, adaptive learning and explanatory feedback for students.'],
      ['Data', 'A database for experiment records, file storage for 3D models and reports, and telemetry logs for analysis.'],
      ['Infrastructure', 'Load balancing, a CDN, microservice orchestration and an auto-scaling cloud environment.'],
    ],
    features: 'Planned features',
    featureGroups: [
      ['Virtual lab', 'Drag-and-drop circuit building with 3D components, real-time simulation, and a virtual oscilloscope, multimeter and signal generator.'],
      ['Guidance during experiments', 'Wiring fault detection, explanations adapted to the student’s level and automatic report generation after an experiment.'],
      ['Classroom oversight', 'A student dashboard for experiments and reports, and an instructor dashboard for assigning work and reviewing progress and common mistakes.'],
    ],
    requirements: 'Requirements analysis',
    functional: 'Core use cases',
    functionalText: 'Sign in with an email and password, calibrate VR, switch between AR and VR while preserving experiment data, build and simulate circuits, download experiment reports and track student progress.',
    nonFunctional: 'Performance and stability targets',
    targetLabels: ['Interface response time', 'AI analysis time', 'AR and VR frame rate'],
    targetNote: 'These targets were defined during requirements analysis. Stable surface tracking, so virtual components stay in place, was also specified.',
    stack: 'Technical stack',
    technology: [
      ['Planned compatibility', 'ARCore for Android and ARKit for iOS. The cloud SaaS design uses an API and microservices for application services and AI analysis.'],
      ['Options considered', 'Unity or Unreal Engine for 3D development, Python with TensorFlow or PyTorch for AI, and PostgreSQL or Firestore for the data layer.'],
      ['Tool used for design', 'The interface mockups were created with Gemini assistance.'],
    ],
    planning: 'Planning and analysis outputs',
    outputs: [
      ['System analysis', 'Functional and non-functional requirements tables, use cases, a UML class model and an ER data model.'],
      ['Market and cost analysis', 'A comparison with platforms such as Labster, PhET and Multisim Live. A proposed 16-week development schedule and a TRY 1,568,000 estimate for equipment, licences and staffing.'],
    ],
  },
} as const

function DescriptionList({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return <dl className="labverse-rows">
    {rows.map(([label, description]) => <div key={label}>
      <dt>{label}</dt><dd>{description}</dd>
    </div>)}
  </dl>
}

export function LabVerseDetails({ lang }: { lang: Language }) {
  const t = copy[lang]

  return <>
    <section className="detail-section labverse-section">
      <h2>{t.architecture}</h2>
      <figure className="labverse-architecture">
        <a className="labverse-diagram-link" href={architectureImage} target="_blank" rel="noreferrer" aria-label={t.openDiagram}>
          <img src={architectureImage} alt={t.diagram} width={1408} height={768} loading="lazy" decoding="async"/>
          <span>{t.openDiagram} <ArrowUpRight size={14} aria-hidden="true"/></span>
        </a>
      </figure>
      <DescriptionList rows={t.layers}/>
    </section>
    <section className="detail-section labverse-section">
      <h2>{t.features}</h2>
      <DescriptionList rows={t.featureGroups}/>
    </section>
    <section className="detail-section labverse-section">
      <h2>{t.requirements}</h2>
      <div>
        <h3>{t.functional}</h3>
        <p>{t.functionalText}</p>
      </div>
      <div>
        <h3>{t.nonFunctional}</h3>
        <dl className="labverse-targets">
          {t.targetLabels.map((label, index) => <div key={label}>
            <dt>{label}</dt><dd>{performanceValues[index]}</dd>
          </div>)}
        </dl>
        <p>{t.targetNote}</p>
      </div>
    </section>
    <section className="detail-section labverse-section">
      <h2>{t.stack}</h2>
      <DescriptionList rows={t.technology}/>
    </section>
    <section className="detail-section labverse-section">
      <h2>{t.planning}</h2>
      <DescriptionList rows={t.outputs}/>
    </section>
  </>
}
