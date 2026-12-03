import type { ReactNode } from 'react'
import { ArrowDown } from 'lucide-react'
import type { Language } from '../i18n/copy'
import './database-design.css'

const copy = {
  tr: {
    components: 'Sistem bileşenleri',
    identity: 'Ortak kullanıcı kimliği',
    systems: [
      {
        title: 'Instagram · Sosyal medya',
        description: 'Bireysel kullanıcıya bağlı profil, kullanıcı adı, biyografi, gizlilik tercihi, gönderiler ve profiller arası takip kayıtları.',
        entities: ['INSTAGRAMPROFILE', 'POST', 'FOLLOW'],
      },
      {
        title: 'LinkedIn · Profesyonel ağ',
        description: 'Kariyer profili, eğitim, deneyim, projeler, beceriler ve referanslar. İşveren tarafında ilanlar, başvurular, profil görüntüleme ve aday listeleri.',
        entities: ['LINKEDINPROFILE', 'LINKEDINSKILL', 'EMPLOYER', 'JOBPOSTING', 'JOBAPPLICATION'],
      },
      {
        title: 'Ödeme ve faturalandırma',
        description: 'Bireysel veya kurumsal abonelikler, planlar, ödeme yöntemleri, faturalar, taksitler ve promosyonlar. Kurs alımları işverene bağlanır.',
        entities: ['SUBSCRIPTION', 'PAYMENT', 'INVOICE', 'COURSEPURCHASE'],
      },
    ],
    modelling: 'ER ve EER modelleme',
    diagramsIntro: 'ER diyagramı ortak kullanıcıyı ve modüller arasındaki ilişkileri gösterir. EER diyagramı bu yapıya kullanıcı alt türlerini ve ilişkilerin anlamını açıklayan adları ekler.',
    hierarchy: 'Genelleştirme ve uzmanlaşma',
    hierarchyDetail: 'Genelleştirme (generalization) ile e-posta, parola özeti, oluşturulma zamanı ve durum USER üst varlığında tutulur. Uzmanlaşma (specialization) ile NormalUser ve EmployerUser alt türleri oluşturulur. Her alt tablo USER kimliğini hem birincil hem yabancı anahtar olarak kullanır.',
    roles: 'Rol bazlı bağlantılar',
    rolesDetail: 'Instagram ve LinkedIn profilleri ile iş başvuruları NormalUser’a bağlanır. EmployerUser, EmployerAdmin üzerinden bir işverenle ilişkilendirilir. İşveren kaydı ilanları, profil görüntülemelerini ve favori listelerini taşır.',
    normalization: 'Normalizasyon',
    forms: [
      { name: '1NF', title: 'Her alanda tek değer', description: 'Ödeme tutarı, para birimi ve tarih ayrı sütunlardadır. Bir alan içinde bir değer listesi tutmak yerine her öznitelik kendi sütununda saklanır.', example: 'PAYMENT' },
      { name: '2NF', title: 'Anahtarın tamamına bağımlılık', description: 'Profil–beceri bağlantısında linkedinID ve skillID birlikte anahtarı oluşturur. Beceri adı yalnızca skillID’ye bağlı olduğu için SKILL tablosunda tutulur.', example: 'LINKEDINSKILL ve SKILL' },
      { name: '3NF', title: 'Geçişli bağımlılıkların ayrılması', description: 'Ödeme kaydı methodID üzerinden ödeme yöntemine bağlanır. Yöntemin adı ve sağlayıcısı PAYMENTMETHOD tablosunda bir kez tanımlanır.', example: 'PAYMENT ve PAYMENTMETHOD' },
    ],
    sql: 'SQL ve veritabanı işlemleri',
    operations: [
      ['İç içe sorgular', 'Alt sorgular birden fazla beceri içeren profilleri bulur veya fiyatı en yüksek planı seçerek o plana bağlı abonelikleri getirir.'],
      ['UNION ve küme işlemleri', 'UNION, aynı yapıya sahip sorgu sonuçlarını birleştirir ve raporda kapsam başlığı olarak geçer. Projedeki somut küme farkı örneği, proje ilanı yayımlamış işverenleri tüm işverenlerden çıkarır. SQL betiği bu sorguyu NOT IN ile yazar.'],
      ['VIEW', 'viewUserSocialProfiles, iki platformdaki profilleri USER kimliği üzerinden bir araya getirir. İki profil de LEFT JOIN ile bağlandığı için eksik profil, kullanıcı satırını dışarıda bırakmaz.'],
      ['TRIGGER', 'trgUserCreatedAt, USER tablosuna eklenen kayıtların oluşturulma zamanını kayıttan önce otomatik doldurur.'],
      ['Stored Procedure', 'addUser kullanıcı kaydını ekler, addJobPosting iş ilanı kaydını oluşturur ve deactivateUser hesap durumunu pasife çeker.'],
      ['İlişkisel cebir', 'Proje, birleştirme, gruplama ve izdüşümle ilan başına başvuru sayısı ve ödeme yöntemi başına işlem sayısı gibi sorguların mantığını ifade eder.'],
    ],
    scope: 'Çalışma kavramsal modelleri, ilişkisel şemayı ve SQL betiğini kapsar.',
  },
  en: {
    components: 'System components',
    identity: 'Shared user identity',
    systems: [
      {
        title: 'Instagram · Social media',
        description: 'Individual profiles with usernames, biographies and privacy settings, together with posts and follow relationships.',
        entities: ['INSTAGRAMPROFILE', 'POST', 'FOLLOW'],
      },
      {
        title: 'LinkedIn · Professional network',
        description: 'Career profiles, education, experience, projects, skills and references. Employer records cover postings, applications, profile views and candidate lists.',
        entities: ['LINKEDINPROFILE', 'LINKEDINSKILL', 'EMPLOYER', 'JOBPOSTING', 'JOBAPPLICATION'],
      },
      {
        title: 'Payments and billing',
        description: 'Individual and employer subscriptions, plans, payment methods, invoices, instalments and promotions. Course purchases link to employers.',
        entities: ['SUBSCRIPTION', 'PAYMENT', 'INVOICE', 'COURSEPURCHASE'],
      },
    ],
    modelling: 'ER and EER modelling',
    diagramsIntro: 'The ER diagram shows the shared user entity and the connections between modules. The EER diagram adds user subtypes and names that describe the relationships.',
    hierarchy: 'Generalisation and specialisation',
    hierarchyDetail: 'Generalisation places email, password hash, creation time and status in the USER supertype. Specialisation defines NormalUser and EmployerUser. Each subtype table uses the USER identifier as both its primary key and a foreign key.',
    roles: 'Role-based relationships',
    rolesDetail: 'Instagram and LinkedIn profiles and job applications reference NormalUser. EmployerUser connects to an employer through EmployerAdmin. The employer record links to postings, profile views and candidate lists.',
    normalization: 'Normalisation',
    forms: [
      { name: '1NF', title: 'One value per field', description: 'A payment’s amount, currency and date occupy separate columns. Each attribute has its own field.', example: 'PAYMENT' },
      { name: '2NF', title: 'Dependence on the whole key', description: 'A profile–skill link is keyed by linkedinID and skillID together. The skill name depends on skillID alone and is stored in SKILL.', example: 'LINKEDINSKILL and SKILL' },
      { name: '3NF', title: 'Separate transitive dependencies', description: 'A payment references its method through methodID. The method name and provider are defined once in PAYMENTMETHOD.', example: 'PAYMENT and PAYMENTMETHOD' },
    ],
    sql: 'SQL and database operations',
    operations: [
      ['Nested queries', 'Subqueries find profiles with multiple skills or select the highest-priced plan to retrieve its subscriptions.'],
      ['UNION and set operations', 'UNION combines compatible query results and is listed in the report’s scope. The concrete set difference in the project subtracts employers that posted a project from all employers. The SQL script expresses this query with NOT IN.'],
      ['VIEW', 'viewUserSocialProfiles combines the two platform profiles through the USER identifier. It uses LEFT JOIN for each profile, preserving the user row when a profile is missing.'],
      ['TRIGGER', 'trgUserCreatedAt automatically fills the creation timestamp before a record is inserted into USER.'],
      ['Stored procedures', 'addUser inserts a user record, addJobPosting creates a job posting, and deactivateUser changes the account status to inactive.'],
      ['Relational algebra', 'The project uses joins, grouping and projection to express queries such as counting applications per job and payments per method.'],
    ],
    scope: 'The project covers conceptual models, a relational schema and a SQL script.',
  },
} as const

export function DatabaseDesignDetails({ lang, diagrams }: { lang: Language; diagrams: ReactNode }) {
  const t = copy[lang]

  return <>
    <section className="detail-section database-section">
      <h2>{t.components}</h2>
      <div className="database-architecture">
        <div className="database-identity"><code>USER</code><span>{t.identity}</span></div>
        <ArrowDown size={18} aria-hidden="true"/>
        <div className="database-columns">
          {t.systems.map(system => <div key={system.title}>
            <h3>{system.title}</h3>
            <p>{system.description}</p>
            <ul aria-label={system.title} className="database-entities">
              {system.entities.map(entity => <li key={entity}><code>{entity}</code></li>)}
            </ul>
          </div>)}
        </div>
      </div>
    </section>
    <section className="detail-section database-section">
      <h2>{t.modelling}</h2>
      <p>{t.diagramsIntro}</p>
      <div className="database-diagrams">{diagrams}</div>
      <div className="database-model-notes">
        <div><h3>{t.hierarchy}</h3><p>{t.hierarchyDetail}</p></div>
        <div><h3>{t.roles}</h3><p>{t.rolesDetail}</p></div>
      </div>
    </section>
    <section className="detail-section database-section">
      <h2>{t.normalization}</h2>
      <ol className="database-columns database-forms" role="list">
        {t.forms.map(form => <li key={form.name}>
          <span className="database-form-name">{form.name}</span>
          <h3>{form.title}</h3>
          <p>{form.description}</p>
          <p className="database-form-example">{form.example}</p>
        </li>)}
      </ol>
    </section>
    <section className="detail-section database-section">
      <h2>{t.sql}</h2>
      <dl className="database-sql">
        {t.operations.map(([term, description]) => <div key={term}>
          <dt>{term}</dt><dd>{description}</dd>
        </div>)}
      </dl>
      <p>{t.scope}</p>
    </section>
  </>
}
