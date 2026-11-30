export type Localized = { tr: string; en: string }
export const bilingual = (tr: string, en: string): Localized => ({ tr, en })

export const categories = {
  ai: bilingual('Yapay Zekâ ve Veri Bilimi', 'AI and Data Science'),
  web: bilingual('Mobil ve Web Geliştirme', 'Mobile and Web Development'),
  security: bilingual('Siber Güvenlik', 'Cybersecurity'),
  embedded: bilingual('Gömülü Sistemler', 'Embedded Systems'),
  design: bilingual('Yazılım Tasarımı ve Veritabanı', 'Software Design and Databases'),
}
export type Category = keyof typeof categories
const stackLabels = {
  languages: bilingual('Diller', 'Languages'),
  interface: bilingual('Arayüz', 'Interface'),
  frameworks: bilingual('Framework ve kütüphaneler', 'Frameworks and libraries'),
  backend: bilingual('Backend ve veri', 'Backend and data'),
  tools: bilingual('Geliştirme araçları', 'Development tools'),
  models: bilingual('Modeller ve yöntemler', 'Models and methods'),
  datasets: bilingual('Veri kümeleri', 'Datasets'),
  hardware: bilingual('Donanım', 'Hardware'),
  modelling: bilingual('Modelleme', 'Modelling'),
  concepts: bilingual('Tasarım kapsamı', 'Design scope'),
}
type Stack = Partial<Record<keyof typeof stackLabels, (string | Localized)[]>>
export type Project = {
  slug: string
  name: Localized
  summary: Localized
  detail?: Localized
  categories: Category[]
  stack: Stack
  year: number
  contribution?: Localized
  purpose?: Localized
  gallery?: { file: string; caption: Localized }[]
  cover: Localized
  team?: boolean
  status?: Localized
  repository?: string
  videoUrl?: string
  demoUrl?: string
}
// Within each year, entries follow the supplied chronology, with ongoing work first.
export const projects: Project[] = [
  {
    team: true, status: bilingual('Geliştiriliyor', 'In development'),
    purpose: bilingual('Bir videoyu paylaşırken kadrajdaki kişilerin kimliğini korumak.', 'Protect the identities of people appearing in shared footage.'),
    gallery: [{ file: 'evidence/secureface.webp', caption: bilingual('SecureFace prototipinde video seçimi. Yerel uygulamadan alınan ekran görüntüsü.', 'Video selection in the SecureFace prototype, captured from the local application.') }],
    slug: 'secureface', year: 2026, name: bilingual('SecureFace', 'SecureFace'),
    cover: bilingual('covers/secureface-tr.webp', 'covers/secureface-en.webp'),
    summary: bilingual('Video ve görüntülerde yüz gizliliği.', 'Facial privacy in images and video.'),
    detail: bilingual('Mevcut prototipte video seçilebiliyor, önizlenebiliyor ve işlenecek aralık belirlenebiliyor. Yüz bulanıklaştırma ve şifreleme, prototipe daha sonra bağlanacak işlemler arasında.', 'The current prototype lets users select and preview a video and choose a segment to process. Face blurring and encryption are planned integrations.'),
    categories: ['security', 'ai'], stack: { interface: ['React'], languages: ['TypeScript'], backend: ['FastAPI'] },
  },
  {
    slug: 'didik', year: 2026, name: bilingual('Didik', 'Didik'),
    purpose: bilingual('Alışveriş sırasında paketli gıdaların içindekiler bilgisini anlamayı kolaylaştırmak.', 'Make packaged food ingredients easier to understand while shopping.'),
    cover: bilingual('covers/didik-tr.webp', 'covers/didik-en.webp'),
    summary: bilingual('Paketli gıdaların içeriğini anlamaya yönelik mobil uygulama prototipi.', 'A mobile prototype for understanding the ingredients in packaged foods.'),
    detail: bilingual('Didik’in hedefi paketli gıdaları barkod veya fotoğraf üzerinden incelemek. Mevcut prototipte açılış ekranı, ilk açılış durumunun saklanması ve ekranlar arası yönlendirme bulunuyor. Tarama işlevi planlanan kapsamda.', 'Didik is designed to help people explore packaged foods using a barcode or a photo. The current prototype includes a splash screen, persisted onboarding state and navigation. Scanning is planned.'),
    contribution: bilingual('Açılış ekranını, başlangıç rotasının seçimini ve ilk açılış bilgisini saklayan servisi testleriyle geliştirdim.', 'I implemented the splash screen, initial route selection and the tested onboarding storage service.'),
    status: bilingual('Geliştiriliyor', 'In development'), stack: { interface: ['React Native'], languages: ['TypeScript'], tools: ['Expo Router', 'Jest'] }, categories: ['web'],
    gallery: [{ file: 'didik.webp', caption: bilingual('Didik’in kendi görsel arşivinden karşılama maskotu.', 'Onboarding mascot from Didik’s original artwork.') }],
  },
  {
    team: true,
    purpose: bilingual('Fotoğraf ve videolardaki yüz manipülasyonlarını incelemek ve model kararlarını yorumlamak.', 'Study facial manipulation in photos and videos and interpret model decisions.'),
    slug: 'deepfake-detection', year: 2026, name: bilingual('Deepfake Detection', 'Deepfake Detection'),
    cover: bilingual('covers/deepfake-detection-tr.webp', 'covers/deepfake-detection-en.webp'),
    summary: bilingual('Görüntü ve videolarda yüz manipülasyonu tespiti.', 'Detecting facial manipulation in images and videos.'),
    detail: bilingual('Bu ekip çalışmasında gerçek ve manipüle edilmiş yüzleri ayırt etmek için derin öğrenme yaklaşımlarını inceliyoruz. Proje, EfficientNet modellerini, SBI, Grad-CAM ve videolar için adaptif kare analizini kapsıyor.', 'In this team project, we study deep learning approaches to distinguishing real faces from manipulated ones. The work covers EfficientNet models, SBI, Grad-CAM and adaptive frame analysis for video.'),
    categories: ['ai','security'], stack: { models: ['EfficientNet-B0', 'EfficientNet-B4', 'SBI', 'Grad-CAM'] },
  },
  {
    slug: 'fzt-ece-karakoc', year: 2026, name: bilingual('Fzt. Ece Karakoç', 'Fzt. Ece Karakoç'),
    purpose: bilingual('Fizyoterapi sürecinin takibi için fizyoterapist ve hastaya ortak bir mobil araç sunmak.', 'Give the physiotherapist and patient a shared mobile tool for tracking care.'),
    cover: bilingual('covers/fzt-ece-karakoc-tr.webp', 'covers/fzt-ece-karakoc-en.webp'),
    summary: bilingual('Fizyoterapist ve hastaları için mobil fizyoterapi takip uygulaması.', 'A mobile application for a physiotherapist and her patients.'),
    detail: bilingual('Bu uygulamayı fizyoterapist ve hastalarının süreçlerini yönetmek için geliştirdim. Mobil arayüzde React Native, Expo ve TypeScript kullandım. Veri katmanında Supabase ile çalıştım.', 'I developed this application to help a physiotherapist and her patients manage their care workflow. I used React Native, Expo and TypeScript for the mobile interface and Supabase for the data layer.'),
    categories: ['web'], stack: { frameworks: ['React Native', 'Expo'], languages: ['TypeScript'], backend: ['Supabase'] },
  },
  {
    slug: 'arduino-guvenlik', year: 2026, name: bilingual('Arduino Mega ile Akıllı Güvenlik Sistemi', 'Smart Security System with Arduino Mega'),
    purpose: bilingual('Sensör ve kamera verileriyle yaklaşan kişiyi algılayıp parola kontrolünü bir mikrodenetleyici üzerinde uygulamak.', 'Use sensor and camera input to detect an approaching person and check access credentials on a microcontroller.'),
    cover: bilingual('covers/arduino-guvenlik-tr.webp', 'covers/arduino-guvenlik-en.webp'),
    summary: bilingual('Sensör ve parola kontrolüyle erişim izleme.', 'Monitoring access with a distance sensor and password checks.'),
    detail: bilingual('Arduino Mega tabanlı çalışmada mesafe sensörüyle yaklaşma durumu değerlendirilir. Keypad üzerinden parola kontrolü yapılır. Sistem LCD, buzzer, motor ve bilgisayar kamerasını içerir.', 'This Arduino Mega project uses a distance sensor to evaluate an approaching visitor and a keypad to check a password. It incorporates an LCD, buzzer, motor and computer camera.'),
    categories: ['embedded'], stack: { hardware: ['Arduino Mega'], languages: ['C++', 'Python'], frameworks: ['OpenCV'] },
  },
  {
    gallery: [{ file: 'evidence/akilli-kampus.webp', caption: bilingual('Yerel web uygulamasının örnek kampüs verileriyle açılış görünümü.', 'The local web application at startup with its sample campus records.') }],
    slug: 'akilli-kampus', year: 2026, name: bilingual('Akıllı Kampüs Duyuru Sistemi', 'Smart Campus Announcement System'),
    purpose: bilingual('Kampüs duyurularının farklı kullanıcı gruplarına nasıl ulaştırılabileceğini örnek bir web uygulamasında göstermek.', 'Demonstrate how campus announcements can reach different user groups in a sample web application.'),
    cover: bilingual('covers/akilli-kampus-tr.webp', 'covers/akilli-kampus-en.webp'),
    summary: bilingual('Kampüs duyurularını ve bildirim akışlarını simüle eden web uygulaması.', 'A web application that simulates campus announcements and notification flows.'),
    detail: bilingual('Duyuru ve bildirim akışını katmanlı bir mimaride modelledim. Tarayıcıda saklanan verilerle çalışan uygulamada Observer, Factory, Singleton ve Mediator desenleri kullanılıyor.', 'I modelled announcement and notification flows with a layered architecture. The application stores data in the browser and uses Observer, Factory, Singleton and Mediator patterns.'),
    categories: ['web', 'design'], stack: { languages: ['HTML', 'CSS', 'JavaScript'] }, repository: 'AkilliKampusDuyuruSistemi',
  },
  {
    purpose: bilingual('Bir CRF katmanı, BERT’in metindeki varlıkları etiketlemesini nasıl etkiler?', 'How does a CRF layer affect named entity labelling with BERT?'),
    gallery: [{ file: 'evidence/bert-comparison.png', caption: bilingual('BERT ve BERT+CRF karşılaştırması. Proje deposundaki değerlendirme çıktısı.', 'BERT and BERT+CRF comparison from the project’s evaluation outputs.') }],
    slug: 'bert-crf', year: 2026, name: bilingual('BERT + CRF ile Varlık Tanıma', 'Named Entity Recognition with BERT + CRF'),
    cover: bilingual('covers/bert-crf-tr.webp', 'covers/bert-crf-en.webp'),
    summary: bilingual('Metinlerde kişi, yer ve kurum adlarını tanıma.', 'Identifying people, places and organisations in text.'),
    detail: bilingual('CoNLL-2003 veri kümesinde BERT ve BERT+CRF modellerini karşılaştırdım. CRF katmanının ardışık etiketler arasındaki ilişkiyi modellemesinin sonuçlarını kesinlik, duyarlılık ve F1 ölçütleriyle inceledim.', 'I compared BERT and BERT+CRF on the CoNLL-2003 dataset. I examined how modelling relationships between consecutive labels with a CRF layer affects precision, recall and F1.'),
    categories: ['ai'], stack: { models: ['BERT', 'CRF'], datasets: ['CoNLL-2003'] }, repository: 'BERT-CRFNamedEntityRecognition',
  },
  {
    team: true, status: bilingual('Simülasyon', 'Simulation'),
    contribution: bilingual('Simülasyon çekirdeğini, komut satırı çalıştırıcısını ve Streamlit izleme panelini geliştirdim.', 'I developed the simulation core, the command-line runner and the Streamlit dashboard.'),
    gallery: [{ file: 'evidence/hvac.webp', caption: bilingual('Simülasyon çalışırken Streamlit panelinde bir bölgenin havalandırma kararı ve sentetik sensör uyarıları.', 'Ventilation decision and synthetic sensor alerts for one zone in the running Streamlit simulation.') }],
    slug: 'hvac', year: 2026, name: bilingual('HVAC Sistem Simülasyonu', 'HVAC System Simulation'),
    purpose: bilingual('Doluluk ve hava kalitesi değiştiğinde bir fabrikanın havalandırma ihtiyacını sentetik ölçümlerle değerlendirmek.', 'Use synthetic readings to assess a factory’s ventilation needs as occupancy and air quality change.'),
    cover: bilingual('covers/hvac-tr.webp', 'covers/hvac-en.webp'),
    summary: bilingual('Sentetik ölçümlerle havalandırma kararlarının simülasyonu.', 'Simulating ventilation decisions using synthetic measurements.'),
    detail: bilingual('Bu ekip prototipinde doluluk, CO₂ ve hava kalitesi ölçümleri simüle ediliyor. Bulanık mantık denetleyicisi havalandırma ihtiyacını hesaplıyor. Dört bölgenin durumu ve güvenlik uyarıları Streamlit panelinden izlenebiliyor.', 'This team prototype simulates occupancy, CO₂ and air quality readings. A fuzzy logic controller estimates ventilation demand, and a Streamlit dashboard shows the status of four zones alongside safety alerts.'),
    categories: ['ai'], stack: { languages: ['Python'], frameworks: ['Streamlit'] }, repository: 'HVACSistemSimulasyonu',
  },
  {
    slug: 'film-tavsiye', year: 2026, name: bilingual('Film Tavsiye Sistemi', 'Film Recommendation System'),
    purpose: bilingual('Kullanıcıların daha önce verdikleri puanlardan hareketle ilgi duyabilecekleri filmleri önermek.', 'Recommend films users might enjoy based on their previous ratings.'),
    cover: bilingual('covers/film-tavsiye-tr.webp', 'covers/film-tavsiye-en.webp'),
    summary: bilingual('MovieLens 100K üzerinde film önerileri.', 'Movie recommendations using MovieLens 100K.'),
    detail: bilingual('MovieLens 100K veri kümesindeki film değerlendirmelerini kullanarak bir öneri sistemi geliştirdim. Çalışmanın odağı, kullanıcı puanlarını film tavsiyelerine dönüştürmekti.', 'I built a recommendation system using movie ratings from MovieLens 100K. The project focused on turning user ratings into film suggestions.'),
    categories: ['ai'], stack: { datasets: ['MovieLens 100K'] },
  },
  {
    slug: 'veritabani-tasarimi', year: 2026, name: bilingual('Veritabanı Tasarımı Çalışması', 'Database Design Study'),
    purpose: bilingual('Farklı ürün senaryolarında verinin nasıl ilişkilendirileceğini ve SQL ile nasıl sorgulanacağını incelemek.', 'Explore how to relate data and query it with SQL across different product scenarios.'),
    cover: bilingual('covers/veritabani-tasarimi-tr.webp', 'covers/veritabani-tasarimi-en.webp'),
    summary: bilingual('Sosyal medya, profesyonel ağ ve ödeme senaryolarında veri ilişkileri.', 'Data relationships in social networking, professional networking and payment scenarios.'),
    detail: bilingual('Senaryolardaki varlıkları ve ilişkileri ER diyagramlarıyla modelledim. Bu modeller üzerinden ilişkisel veritabanı tasarımı ve SQL sorguları üzerine çalıştım.', 'I modelled the entities and relationships in each scenario using ER diagrams, then worked on relational schema design and SQL queries.'),
    categories: ['design'], stack: { backend: ['SQL'], modelling: [bilingual('ER diyagramları', 'ER diagrams')] },
  },
  {
    status: bilingual('Konsept ve tasarım', 'Concept and design'),
    contribution: bilingual('Gereksinim dokümanını hazırladım, kullanım senaryolarını ve sistem mimarisini UML ile modelledim. Öğrenci arayüzlerini tasarladım.', 'I documented the requirements, modelled the use cases and system architecture in UML, and designed the student interfaces.'),
    slug: 'labverse', year: 2025, name: bilingual('LabVerse', 'LabVerse'),
    purpose: bilingual('Mühendislik öğrencilerinin laboratuvar deneylerini dijital ortamda inceleyebileceği bir platform tasarlamak.', 'Design a platform that lets engineering students explore lab experiments in a digital environment.'),
    cover: bilingual('covers/labverse-tr.webp', 'covers/labverse-en.webp'),
    summary: bilingual('Artırılmış gerçeklik destekli mühendislik laboratuvarı konsepti.', 'An augmented reality concept for engineering laboratories.'),
    detail: bilingual('LabVerse için artırılmış gerçeklik ve yapay zekâ destekli bir mühendislik laboratuvarı platformunun konsept ve tasarımı üzerinde çalıştım. Proje tasarım aşamasında.', 'For LabVerse, I worked on the concept and design of an engineering laboratory platform that combines augmented reality and AI. The project is at the design stage.'),
    categories: ['ai','design'], stack: { concepts: [bilingual('Artırılmış gerçeklik', 'Augmented reality'), bilingual('Yapay zekâ', 'Artificial intelligence')] },
  },
  {
    slug: 'sistem-modelleme', year: 2025, name: bilingual('Sistem Modelleme Çalışmaları', 'System Modelling Studies'),
    purpose: bilingual('Bir yazılımın gereksinimlerini, veri akışını ve davranışını farklı paydaşlara uygun diyagramlarla açıklamak.', 'Explain software requirements, data flow and behaviour with diagrams suited to different stakeholders.'),
    cover: bilingual('covers/sistem-modelleme-tr.webp', 'covers/sistem-modelleme-en.webp'),
    summary: bilingual('Bir sistemin sınırlarını, davranışını ve bileşenlerini farklı diyagramlarla ifade etme.', 'Describing system boundaries, behaviour and components through diagrams.'),
    detail: bilingual('Bağlam ve veri akış diyagramlarıyla sistem sınırlarını ve bilgi hareketini çalıştım. Kullanım durumu, etkinlik, sıra, sınıf ve durum diyagramlarıyla bir sistemin farklı görünümlerini modelledim.', 'I studied system boundaries and information movement through context and data flow diagrams. I modelled different views of a system using use case, activity, sequence, class and state diagrams.'),
    categories: ['design'], stack: { modelling: ['UML', 'DFD'] },
  },
  {
    slug: 'hangman', year: 2024, name: bilingual('Hangman Oyunu', 'Hangman Game'),
    purpose: bilingual('Klasik kelime tahmin oyununu temel web teknolojileriyle tarayıcıya taşımak.', 'Bring the classic word-guessing game to the browser using core web technologies.'),
    cover: bilingual('covers/hangman-tr.webp', 'covers/hangman-en.webp'),
    summary: bilingual('Tarayıcıda oynanan kelime tahmin oyunu.', 'A word guessing game for the browser.'),
    detail: bilingual('Kelime tahmin oyununu HTML, CSS ve JavaScript kullanarak web için geliştirdim. Oyuncu harfleri seçerek kelimeyi bulmaya çalışıyor.', 'I built this word guessing game for the web with HTML, CSS and JavaScript. The player guesses letters to reveal the word.'),
    categories: ['web'], stack: { languages: ['HTML', 'CSS', 'JavaScript'] },
  },
  {
    slug: 'ziyaretci-yonetim', year: 2024, name: bilingual('Ziyaretçi Yönetim Sistemi', 'Visitor Management System'),
    purpose: bilingual('Bir yazılım festivalindeki kayıt ve giriş kodu işlemlerini tek bir komut satırı aracında toplamak.', 'Bring software festival registration and entry-code operations together in a single command-line tool.'),
    cover: bilingual('covers/ziyaretci-yonetim-tr.webp', 'covers/ziyaretci-yonetim-en.webp'),
    summary: bilingual('Bir yazılım festivali için katılımcı kaydı ve giriş kodu yönetimi.', 'Attendee registration and entry codes for a software festival.'),
    detail: bilingual('Komut satırı menüsünden yeni katılımcı eklenebiliyor ve kayıtlar kimlik numarasıyla sorgulanabiliyor. Uygulama, kayıtlı katılımcılar için giriş kodu ve parola üretiyor. Kayıtlar metin dosyalarında saklanıyor.', 'The command-line menu supports attendee registration and lookup by ID. The application generates an entry code and password for registered attendees and stores records in text files.'),
    categories: ['design'], stack: { languages: ['Python'] }, repository: 'ZiyaretciYonetimSistemi',
  },
  {
    slug: 'hastane', year: 2024, name: bilingual('Hastane Yönetim Sistemi', 'Hospital Management System'),
    purpose: bilingual('Bir hastanedeki farklı rollerin bilgilerini nesne yönelimli bir uygulamada modellemek.', 'Model the information associated with different hospital roles in an object-oriented application.'),
    cover: bilingual('covers/hastane-tr.webp', 'covers/hastane-en.webp'),
    summary: bilingual('Hasta ve hastane personeli kayıtlarının modellenmesi.', 'Modelling patient and hospital staff records.'),
    detail: bilingual('Hasta, doktor, hemşire ve diğer personelin yönetimini bir Python uygulamasında modelledim. Çalışma, hastane yönetimi senaryosu üzerinden yazılım geliştirme pratiği sunuyor.', 'I modelled the management of patients, doctors, nurses and other staff in Python, using a hospital scenario to practise software development.'),
    categories: ['design'], stack: { languages: ['Python'] }, repository: 'HastaneYonetimSistemi',
  },
  {
    slug: 'kutuphane', year: 2024, name: bilingual('Kütüphane Envanter Sistemi', 'Library Inventory System'),
    purpose: bilingual('Kütüphanede kitap ekleme, güncelleme ve üye kaydı gibi temel işlemleri bir araya getirmek.', 'Bring together basic library tasks such as adding and updating books and registering members.'),
    cover: bilingual('covers/kutuphane-tr.webp', 'covers/kutuphane-en.webp'),
    summary: bilingual('Kitap ve üye kayıtlarının yönetimi.', 'Managing book and member records.'),
    detail: bilingual('Üniversitenin ilk yılında geliştirdiğim Python uygulamasında personel menüsünden kitap ekleme, güncelleme ve silme işlemleri yapılabiliyor.', 'I built this Python application in my first year at university. Its staff menu supports adding, updating and deleting book records.'),
    categories: ['design'], stack: { languages: ['Python'] }, repository: 'KutuphaneEnvanterSistemi',
  },
]
const featuredSlugs = ['secureface', 'fzt-ece-karakoc', 'bert-crf']
export const featured = projects.filter(project => featuredSlugs.includes(project.slug))
export function projectPath(p: Project) { return '/projeler/' + p.slug + '/' }

export function projectStack(project: Project, lang: keyof Localized) {
  return (Object.keys(project.stack) as (keyof Stack)[]).map(key => ({
    label: stackLabels[key][lang],
    items: (project.stack[key] ?? []).map(item => typeof item === 'string' ? item : item[lang]),
  })).filter(group => group.items.length > 0)
}

export function projectMethods(project: Project, lang: keyof Localized) {
  return projectStack(project, lang).flatMap(group => group.items)
}
