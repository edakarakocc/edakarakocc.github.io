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
  vision: bilingual('Görüntü işleme ve yüz tespiti', 'Computer vision and face detection'),
  video: bilingual('Video işleme', 'Video processing'),
  cryptography: bilingual('Kriptografi', 'Cryptography'),
  optionalModels: bilingual('İsteğe bağlı modeller', 'Optional models'),
}
type Stack = Partial<Record<keyof typeof stackLabels, (string | Localized)[]>>
export type Project = {
  slug: string
  name: Localized
  summary: Localized
  detailSummary?: Localized
  detail?: Localized
  overview?: Localized[]
  features?: Localized[]
  highlights?: string[]
  categories: Category[]
  stack: Stack
  year: number
  contribution?: Localized
  purpose?: Localized
  gallery?: { file: string; caption: Localized }[]
  cover: Localized
  flushCover?: boolean
  team?: boolean
  members?: { name: string; contribution: Localized; github: string; portfolio: string }[]
  status?: Localized
  repository?: string
  videoUrl?: string
  demoUrl?: string
}
// Within each year, entries follow the supplied chronology, with ongoing work first.
export const projects: Project[] = [
  {
    team: true, status: bilingual('Geliştiriliyor', 'In development'),
    slug: 'secureface', year: 2026, name: bilingual('SecureFace', 'SecureFace'),
    cover: bilingual('covers/optimized/secureface-tr.webp', 'covers/optimized/secureface-en.webp'),
    flushCover: true,
    gallery: [
      { file: 'evidence/secureface/01-ana-ekran.webp', caption: bilingual('SecureFace ana ekranı', 'SecureFace home screen') },
      { file: 'evidence/secureface/02-video-ice-aktarma.webp', caption: bilingual('Sentetik videoyu içe aktarma ve aralık seçimi', 'Synthetic video import and segment selection') },
      { file: 'evidence/secureface/03-yuz-tespiti.webp', caption: bilingual('Tespit edilen iki yüz ve kişi grupları', 'Two detected faces and their person groups') },
      { file: 'evidence/secureface/04-yuzleri-inceleme.webp', caption: bilingual('Seçilen yüz grubunu inceleme', 'Reviewing the selected face group') },
      { file: 'evidence/secureface/05-bulaniklastirma.webp', caption: bilingual('Bulanıklaştırılmış video önizlemesi', 'Blurred video preview') },
      { file: 'evidence/secureface/sifreleme-parolasi.webp', caption: bilingual('Şifreleme için paket parolası belirleme', 'Setting a password to encrypt the package') },
      { file: 'evidence/secureface/06-sifreli-paket-ve-indirme.webp', caption: bilingual('Şifreli yüz kayıtlarını içeren ZIP paketinin indirilmesi', 'Downloading the ZIP package containing encrypted face records') },
      { file: 'evidence/secureface/sifreli-paket-acma.webp', caption: bilingual('Şifre çözme ekranında ZIP paketi seçimi', 'Selecting a ZIP package on the decryption screen') },
      { file: 'evidence/secureface/07-secici-geri-yukleme.webp', caption: bilingual('Seçili yüzün geri yüklenmesi ve MP4 indirme ekranı', 'Selected face restored with the MP4 download option') },
    ],
    detailSummary: bilingual(
      'Videolardaki yüzleri cihaz üzerinde bulanıklaştıran, özgün yüz kayıtlarını şifreleyen ve yetkili kullanıcılara seçici geri yükleme sunan bir gizlilik uygulaması.',
      'A privacy application that blurs faces in videos locally, encrypts the original face records and lets authorized users restore selected faces.',
    ),
    summary: bilingual(
      'Videolardaki yüzleri anonimleştiren ve özgün yüz kayıtlarını şifreleyerek koruyan bir gizlilik sistemi.',
      'A privacy system that anonymizes faces in videos and encrypts the original face records.',
    ),
    categories: ['security', 'ai'],
    highlights: ['React', 'TypeScript', 'FastAPI', 'OpenCV', 'FFmpeg', 'AES-256-GCM'],
    overview: [
      bilingual(
        'SecureFace, paylaşılacak videolardaki yüzleri kullanıcının cihazında işler. OpenCV ve YuNet ile tespit edilen yüzler kareler arasında takip edilir. Kullanıcı hangi yüzlerin gizleneceğini seçer ve bulanıklaştırmayı önizler.',
        'SecureFace processes faces in video on the user’s device before sharing. It detects faces with OpenCV and YuNet and tracks them across frames. Users choose which faces to hide and preview the blur.',
      ),
      bilingual(
        'Bulanıklaştırılmış video, AES-256-GCM ile şifrelenen özgün yüz kayıtlarıyla birlikte ZIP olarak dışa aktarılır. Paketi açan yetkili kullanıcı, erişim izni olan yüz kayıtlarından istediğini geri yükleyip sonucu MP4 olarak indirebilir.',
        'The ZIP export contains the blurred video and the original face regions encrypted with AES-256-GCM. An authorized user can restore selected face records they have access to and download the result as an MP4.',
      ),
      bilingual(
        'Uygulama şu anda kayıtlı videoları işliyor. Gerçek zamanlı işleme geliştirme hedeflerimiz arasında. SecureFace için TÜBİTAK 2209-A programına başvurduk.',
        'The application currently processes recorded video. Real-time processing is a development goal. We applied to the TÜBİTAK 2209-A programme with SecureFace.',
      ),
    ],
    features: [
      bilingual('Video aralığı seçimi ve bulanıklaştırma önizlemesi', 'Video segment selection and blur preview'),
      bilingual('Yüz tespiti, kareler arası takip ve kişi gruplarını düzenleme', 'Face detection, tracking across frames and person-group editing'),
      bilingual('Şifreli yüz kayıtlarıyla ZIP dışa aktarma', 'ZIP export with encrypted face records'),
      bilingual('Seçilen yüzleri geri yükleme ve MP4 indirme', 'Selected face restoration and MP4 download'),
    ],
    stack: {
      interface: ['React', 'Vite'],
      languages: ['TypeScript', 'Python'],
      backend: ['FastAPI', 'SQLite'],
      vision: ['OpenCV', 'YuNet'],
      video: ['FFmpeg', 'FFprobe', 'PyAV'],
      cryptography: ['AES-256-GCM', 'Argon2id'],
      optionalModels: ['SFace', 'MediaPipe Face Landmarker'],
    },
    members: [
      {
        name: 'Eda Karakoç',
        contribution: bilingual(
          'Projeyi başlattı ve ilk uygulama ile arayüzü geliştirdi. Depo sahibi olarak ürün geliştirmeye devam ediyor.',
          'Started the project and built the initial application and interface. Owns the repository and continues product development.',
        ),
        github: 'https://github.com/edakarakocc',
        portfolio: 'https://edakarakocc.github.io/',
      },
      {
        name: 'İlhan',
        contribution: bilingual(
          'Video işleme, yüz koruma ve seçici geri yükleme üzerinde çalıştı. Güvenlik, test ve kararlılığa katkı sağladı.',
          'Worked on video processing, face protection and selective restoration. Contributed to security, testing and stability.',
        ),
        github: 'https://github.com/ilhanbuilds',
        portfolio: 'https://ilhanbuilds.github.io/',
      },
    ],
  },
  {
    slug: 'didik', year: 2026, name: bilingual('Didik', 'Didik'),
    purpose: bilingual('Alışveriş sırasında paketli gıdaların içindekiler bilgisini anlamayı kolaylaştırmak.', 'Make packaged food ingredients easier to understand while shopping.'),
    cover: bilingual('covers/optimized/didik-tr.webp', 'covers/optimized/didik-en.webp'),
    flushCover: true,
    summary: bilingual('Paketli gıdaların içeriğini anlamaya yönelik mobil uygulama prototipi.', 'A mobile prototype for understanding the ingredients in packaged foods.'),
    detailSummary: bilingual(
      'Paketli gıda içeriklerini kişisel tercihlere göre değerlendirmeyi amaçlayan, UI/UX tasarım aşamasındaki bir mobil uygulama fikri.',
      'A mobile app concept for evaluating packaged food ingredients against personal preferences, currently in the UI/UX design phase.',
    ),
    detail: bilingual(
      'Didik, paketli gıdaların içeriklerini daha kolay anlamayı ve kişisel tercihlere göre değerlendirmeyi amaçlayan bir mobil uygulama fikridir. Kullanıcıların ürün içeriklerini inceleyebilmesini ve şeker oranı, vegan içerik veya palm yağı gibi kriterlere göre seçim yapabilmesini hedefler. Proje şu anda kullanıcı deneyimi ve arayüz tasarımı aşamasındadır.',
      'Didik is a mobile app concept that aims to make packaged food ingredients easier to understand and evaluate based on personal preferences. It is designed to help people review ingredients and make choices based on criteria such as sugar content, vegan ingredients, or the presence of palm oil. The project is currently in the user experience and interface design phase.',
    ),
    contribution: bilingual(
      'Erken teknik prototipte açılış ekranını, başlangıç yönlendirmesini ve ilk açılış bilgisini saklayan servisi testleriyle hazırladım. Galerideki ekranlar Figma tasarımlarını gösteriyor.',
      'For the early technical prototype, I built the splash screen, initial navigation, and a tested service for storing first-launch state. The gallery shows the Figma designs.',
    ),
    status: bilingual('Geliştiriliyor', 'In development'), stack: { interface: ['React Native'], languages: ['TypeScript'], tools: ['Expo Router', 'Jest'] }, categories: ['web'],
    gallery: [
      { file: 'didik-ui/splash.jpg', caption: bilingual('Açılış ekranı', 'Splash screen') },
      { file: 'didik-ui/welcome.jpg', caption: bilingual('Karşılama ekranı', 'Welcome screen') },
      { file: 'didik-ui/how-it-works.jpg', caption: bilingual('İlk kullanım: Didik nasıl çalışır?', 'Onboarding: How Didik works') },
      { file: 'didik-ui/nutrition-preferences.jpg', caption: bilingual('Beslenme hedefleri ve içerik tercihleri', 'Nutrition goals and ingredient preferences') },
      { file: 'didik-ui/diet-style.jpg', caption: bilingual('Beslenme biçimi ve ürün tercihleri', 'Dietary style and product preferences') },
      { file: 'didik-ui/preferences-transition.jpg', caption: bilingual('Tercihler kaydedilirken geçiş görünümü', 'Transition while saving preferences') },
      { file: 'didik-ui/personalization-loading.jpg', caption: bilingual('Kişiselleştirme yükleme ekranı', 'Personalization loading screen') },
      { file: 'didik-ui/home.jpg', caption: bilingual('Didik ana ekran tasarımı', 'Didik home screen design') },
      { file: 'didik-ui/history.jpg', caption: bilingual('Geçmiş ürün incelemeleri', 'Product review history') },
      { file: 'didik-ui/barcode-scan.jpg', caption: bilingual('Barkod tarama ekran tasarımı', 'Barcode scanning screen design') },
      { file: 'didik-ui/result-positive.jpg', caption: bilingual('Ürün değerlendirmesi: olumlu sonuç', 'Product assessment: positive result') },
      { file: 'didik-ui/result-mixed.jpg', caption: bilingual('Ürün değerlendirmesi: orta puanlı sonuç', 'Product assessment: mid-score result') },
      { file: 'didik-ui/product-result.jpg', caption: bilingual('Ürün değerlendirmesi: olumsuz sonuç', 'Product assessment: negative result') },
      { file: 'didik-ui/product-alternatives.jpg', caption: bilingual('Alternatif ürünler', 'Alternative products') },
      { file: 'didik-ui/ingredient-details.jpg', caption: bilingual('Ürün içindekiler listesi', 'Product ingredient list') },
      { file: 'didik-ui/nutrition-details.jpg', caption: bilingual('Besin değerleri ekranı', 'Nutrition facts screen') },
      { file: 'didik-ui/product-information.jpg', caption: bilingual('Ürün hakkında ekranı', 'About the product screen') },
      { file: 'didik-ui/favorites.jpg', caption: bilingual('Favoriler ekranı', 'Favorites screen') },
      { file: 'didik-ui/profile.jpg', caption: bilingual('Profil ve ayarlar', 'Profile and settings') },
    ],
  },
  {
    team: true,
    purpose: bilingual('Fotoğraf ve videolardaki yüz manipülasyonlarını incelemek ve model kararlarını yorumlamak.', 'Study facial manipulation in photos and videos and interpret model decisions.'),
    slug: 'deepfake-detection', year: 2026, name: bilingual('Deepfake Detection', 'Deepfake Detection'),
    cover: bilingual('covers/optimized/deepfake-detection-tr.webp', 'covers/optimized/deepfake-detection-en.webp'),
    flushCover: true,
    summary: bilingual('Görüntü ve videolarda yüz manipülasyonu tespiti.', 'Detecting facial manipulation in images and videos.'),
    detail: bilingual('Bu ekip çalışmasında gerçek ve manipüle edilmiş yüzleri ayırt etmek için derin öğrenme yaklaşımlarını inceliyoruz. Proje, EfficientNet modellerini, SBI, Grad-CAM ve videolar için adaptif kare analizini kapsıyor.', 'In this team project, we study deep learning approaches to distinguishing real faces from manipulated ones. The work covers EfficientNet models, SBI, Grad-CAM and adaptive frame analysis for video.'),
    categories: ['ai','security'], stack: { models: ['EfficientNet-B0', 'EfficientNet-B4', 'SBI', 'Grad-CAM'] },
  },
  {
    slug: 'fzt-ece-karakoc', year: 2026, name: bilingual('Fzt. Ece Karakoç', 'Fzt. Ece Karakoç'),
    purpose: bilingual('Fizyoterapi sürecinin takibi için fizyoterapist ve hastaya ortak bir mobil araç sunmak.', 'Give the physiotherapist and patient a shared mobile tool for tracking care.'),
    cover: bilingual('covers/optimized/fzt-ece-karakoc-tr.webp', 'covers/optimized/fzt-ece-karakoc-en.webp'),
    flushCover: true,
    summary: bilingual('Fizyoterapist ve hastaları için mobil fizyoterapi takip uygulaması.', 'A mobile application for a physiotherapist and her patients.'),
    detail: bilingual('Bu uygulamayı fizyoterapist ve hastalarının süreçlerini yönetmek için geliştirdim. Mobil arayüzde React Native, Expo ve TypeScript kullandım. Veri katmanında Supabase ile çalıştım.', 'I developed this application to help a physiotherapist and her patients manage their care workflow. I used React Native, Expo and TypeScript for the mobile interface and Supabase for the data layer.'),
    categories: ['web'], stack: { frameworks: ['React Native', 'Expo'], languages: ['TypeScript'], backend: ['Supabase'] },
  },
  {
    slug: 'arduino-guvenlik', year: 2026, name: bilingual('Arduino Mega ile Akıllı Güvenlik Sistemi', 'Smart Security System with Arduino Mega'),
    purpose: bilingual('Sensör ve kamera verileriyle yaklaşan kişiyi algılayıp parola kontrolünü bir mikrodenetleyici üzerinde uygulamak.', 'Use sensor and camera input to detect an approaching person and check access credentials on a microcontroller.'),
    cover: bilingual('covers/optimized/arduino-guvenlik-tr.webp', 'covers/optimized/arduino-guvenlik-en.webp'),
    flushCover: true,
    summary: bilingual('Sensör ve parola kontrolüyle erişim izleme.', 'Monitoring access with a distance sensor and password checks.'),
    detail: bilingual('Arduino Mega tabanlı çalışmada mesafe sensörüyle yaklaşma durumu değerlendirilir. Keypad üzerinden parola kontrolü yapılır. Sistem LCD, buzzer, motor ve bilgisayar kamerasını içerir.', 'This Arduino Mega project uses a distance sensor to evaluate an approaching visitor and a keypad to check a password. It incorporates an LCD, buzzer, motor and computer camera.'),
    categories: ['embedded'], stack: { hardware: ['Arduino Mega'], languages: ['C++', 'Python'], frameworks: ['OpenCV'] },
  },
  {
    gallery: [{ file: 'evidence/akilli-kampus.webp', caption: bilingual('Yerel web uygulamasının örnek kampüs verileriyle açılış görünümü.', 'The local web application at startup with its sample campus records.') }],
    slug: 'akilli-kampus', year: 2026, name: bilingual('Akıllı Kampüs Duyuru Sistemi', 'Smart Campus Announcement System'),
    purpose: bilingual('Kampüs duyurularının farklı kullanıcı gruplarına nasıl ulaştırılabileceğini örnek bir web uygulamasında göstermek.', 'Demonstrate how campus announcements can reach different user groups in a sample web application.'),
    cover: bilingual('covers/optimized/akilli-kampus-tr.webp', 'covers/optimized/akilli-kampus-en.webp'),
    flushCover: true,
    summary: bilingual('Kampüs duyurularını ve bildirim akışlarını simüle eden web uygulaması.', 'A web application that simulates campus announcements and notification flows.'),
    detail: bilingual('Duyuru ve bildirim akışını katmanlı bir mimaride modelledim. Tarayıcıda saklanan verilerle çalışan uygulamada Observer, Factory, Singleton ve Mediator desenleri kullanılıyor.', 'I modelled announcement and notification flows with a layered architecture. The application stores data in the browser and uses Observer, Factory, Singleton and Mediator patterns.'),
    categories: ['web', 'design'], stack: { languages: ['HTML', 'CSS', 'JavaScript'] }, repository: 'AkilliKampusDuyuruSistemi',
  },
  {
    purpose: bilingual('Bir CRF katmanı, BERT’in metindeki varlıkları etiketlemesini nasıl etkiler?', 'How does a CRF layer affect named entity labelling with BERT?'),
    gallery: [{ file: 'evidence/bert-comparison.png', caption: bilingual('BERT ve BERT+CRF karşılaştırması. Proje deposundaki değerlendirme çıktısı.', 'BERT and BERT+CRF comparison from the project’s evaluation outputs.') }],
    slug: 'bert-crf', year: 2026, name: bilingual('BERT + CRF ile Varlık Tanıma', 'Named Entity Recognition with BERT + CRF'),
    cover: bilingual('covers/optimized/bert-crf-tr.webp', 'covers/optimized/bert-crf-en.webp'),
    flushCover: true,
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
    cover: bilingual('covers/optimized/hvac-tr.webp', 'covers/optimized/hvac-en.webp'),
    flushCover: true,
    summary: bilingual('Sentetik ölçümlerle havalandırma kararlarının simülasyonu.', 'Simulating ventilation decisions using synthetic measurements.'),
    detail: bilingual('Bu ekip prototipinde doluluk, CO₂ ve hava kalitesi ölçümleri simüle ediliyor. Bulanık mantık denetleyicisi havalandırma ihtiyacını hesaplıyor. Dört bölgenin durumu ve güvenlik uyarıları Streamlit panelinden izlenebiliyor.', 'This team prototype simulates occupancy, CO₂ and air quality readings. A fuzzy logic controller estimates ventilation demand, and a Streamlit dashboard shows the status of four zones alongside safety alerts.'),
    categories: ['ai'], stack: { languages: ['Python'], frameworks: ['Streamlit'] }, repository: 'HVACSistemSimulasyonu',
  },
  {
    slug: 'film-tavsiye', year: 2026, name: bilingual('Film Tavsiye Sistemi', 'Film Recommendation System'),
    purpose: bilingual('Kullanıcıların daha önce verdikleri puanlardan hareketle ilgi duyabilecekleri filmleri önermek.', 'Recommend films users might enjoy based on their previous ratings.'),
    cover: bilingual('covers/optimized/film-tavsiye-tr.webp', 'covers/optimized/film-tavsiye-en.webp'),
    flushCover: true,
    summary: bilingual('MovieLens 100K üzerinde film önerileri.', 'Movie recommendations using MovieLens 100K.'),
    detail: bilingual('MovieLens 100K veri kümesindeki film değerlendirmelerini kullanarak bir öneri sistemi geliştirdim. Çalışmanın odağı, kullanıcı puanlarını film tavsiyelerine dönüştürmekti.', 'I built a recommendation system using movie ratings from MovieLens 100K. The project focused on turning user ratings into film suggestions.'),
    categories: ['ai'], stack: { datasets: ['MovieLens 100K'] },
  },
  {
    slug: 'veritabani-tasarimi', year: 2026, name: bilingual('Veritabanı Tasarımı Çalışması', 'Database Design Study'),
    purpose: bilingual('Farklı ürün senaryolarında verinin nasıl ilişkilendirileceğini ve SQL ile nasıl sorgulanacağını incelemek.', 'Explore how to relate data and query it with SQL across different product scenarios.'),
    cover: bilingual('covers/optimized/veritabani-tasarimi-tr.webp', 'covers/optimized/veritabani-tasarimi-en.webp'),
    flushCover: true,
    summary: bilingual('Sosyal medya, profesyonel ağ ve ödeme senaryolarında veri ilişkileri.', 'Data relationships in social networking, professional networking and payment scenarios.'),
    detail: bilingual('Senaryolardaki varlıkları ve ilişkileri ER diyagramlarıyla modelledim. Bu modeller üzerinden ilişkisel veritabanı tasarımı ve SQL sorguları üzerine çalıştım.', 'I modelled the entities and relationships in each scenario using ER diagrams, then worked on relational schema design and SQL queries.'),
    categories: ['design'], stack: { backend: ['SQL'], modelling: [bilingual('ER diyagramları', 'ER diagrams')] },
  },
  {
    status: bilingual('Konsept ve tasarım', 'Concept and design'),
    contribution: bilingual('Gereksinim dokümanını hazırladım, kullanım senaryolarını ve sistem mimarisini UML ile modelledim. Öğrenci arayüzlerini tasarladım.', 'I documented the requirements, modelled the use cases and system architecture in UML, and designed the student interfaces.'),
    slug: 'labverse', year: 2025, name: bilingual('LabVerse', 'LabVerse'),
    purpose: bilingual('Mühendislik öğrencilerinin laboratuvar deneylerini dijital ortamda inceleyebileceği bir platform tasarlamak.', 'Design a platform that lets engineering students explore lab experiments in a digital environment.'),
    cover: bilingual('covers/optimized/labverse-tr.webp', 'covers/optimized/labverse-en.webp'),
    flushCover: true,
    summary: bilingual('Artırılmış gerçeklik destekli mühendislik laboratuvarı konsepti.', 'An augmented reality concept for engineering laboratories.'),
    detail: bilingual('LabVerse için artırılmış gerçeklik ve yapay zekâ destekli bir mühendislik laboratuvarı platformunun konsept ve tasarımı üzerinde çalıştım. Proje tasarım aşamasında.', 'For LabVerse, I worked on the concept and design of an engineering laboratory platform that combines augmented reality and AI. The project is at the design stage.'),
    categories: ['ai','design'], stack: { concepts: [bilingual('Artırılmış gerçeklik', 'Augmented reality'), bilingual('Yapay zekâ', 'Artificial intelligence')] },
  },
  {
    slug: 'sistem-modelleme', year: 2025, name: bilingual('Sistem Modelleme Çalışmaları', 'System Modelling Studies'),
    purpose: bilingual('Bir yazılımın gereksinimlerini, veri akışını ve davranışını farklı paydaşlara uygun diyagramlarla açıklamak.', 'Explain software requirements, data flow and behaviour with diagrams suited to different stakeholders.'),
    cover: bilingual('covers/optimized/sistem-modelleme-tr.webp', 'covers/optimized/sistem-modelleme-en.webp'),
    flushCover: true,
    summary: bilingual('Bir sistemin sınırlarını, davranışını ve bileşenlerini farklı diyagramlarla ifade etme.', 'Describing system boundaries, behaviour and components through diagrams.'),
    detail: bilingual('Bağlam ve veri akış diyagramlarıyla sistem sınırlarını ve bilgi hareketini çalıştım. Kullanım durumu, etkinlik, sıra, sınıf ve durum diyagramlarıyla bir sistemin farklı görünümlerini modelledim.', 'I studied system boundaries and information movement through context and data flow diagrams. I modelled different views of a system using use case, activity, sequence, class and state diagrams.'),
    categories: ['design'], stack: { modelling: ['UML', 'DFD'] },
  },
  {
    slug: 'hangman', year: 2024, name: bilingual('Hangman Oyunu', 'Hangman Game'),
    purpose: bilingual('Klasik kelime tahmin oyununu temel web teknolojileriyle tarayıcıya taşımak.', 'Bring the classic word-guessing game to the browser using core web technologies.'),
    cover: bilingual('covers/optimized/hangman-tr.webp', 'covers/optimized/hangman-en.webp'),
    flushCover: true,
    summary: bilingual('Tarayıcıda oynanan kelime tahmin oyunu.', 'A word guessing game for the browser.'),
    detail: bilingual('Kelime tahmin oyununu HTML, CSS ve JavaScript kullanarak web için geliştirdim. Oyuncu harfleri seçerek kelimeyi bulmaya çalışıyor.', 'I built this word guessing game for the web with HTML, CSS and JavaScript. The player guesses letters to reveal the word.'),
    categories: ['web'], stack: { languages: ['HTML', 'CSS', 'JavaScript'] },
  },
  {
    slug: 'ziyaretci-yonetim', year: 2024, name: bilingual('Ziyaretçi Yönetim Sistemi', 'Visitor Management System'),
    purpose: bilingual('Bir yazılım festivalindeki kayıt ve giriş kodu işlemlerini tek bir komut satırı aracında toplamak.', 'Bring software festival registration and entry-code operations together in a single command-line tool.'),
    cover: bilingual('covers/optimized/ziyaretci-yonetim-tr.webp', 'covers/optimized/ziyaretci-yonetim-en.webp'),
    flushCover: true,
    summary: bilingual('Bir yazılım festivali için katılımcı kaydı ve giriş kodu yönetimi.', 'Attendee registration and entry codes for a software festival.'),
    detail: bilingual('Komut satırı menüsünden yeni katılımcı eklenebiliyor ve kayıtlar kimlik numarasıyla sorgulanabiliyor. Uygulama, kayıtlı katılımcılar için giriş kodu ve parola üretiyor. Kayıtlar metin dosyalarında saklanıyor.', 'The command-line menu supports attendee registration and lookup by ID. The application generates an entry code and password for registered attendees and stores records in text files.'),
    categories: ['design'], stack: { languages: ['Python'] }, repository: 'ZiyaretciYonetimSistemi',
  },
  {
    slug: 'hastane', year: 2024, name: bilingual('Hastane Yönetim Sistemi', 'Hospital Management System'),
    purpose: bilingual('Bir hastanedeki farklı rollerin bilgilerini nesne yönelimli bir uygulamada modellemek.', 'Model the information associated with different hospital roles in an object-oriented application.'),
    cover: bilingual('covers/optimized/hastane-tr.webp', 'covers/optimized/hastane-en.webp'),
    flushCover: true,
    summary: bilingual('Hasta ve hastane personeli kayıtlarının modellenmesi.', 'Modelling patient and hospital staff records.'),
    detail: bilingual('Hasta, doktor, hemşire ve diğer personelin yönetimini bir Python uygulamasında modelledim. Çalışma, hastane yönetimi senaryosu üzerinden yazılım geliştirme pratiği sunuyor.', 'I modelled the management of patients, doctors, nurses and other staff in Python, using a hospital scenario to practise software development.'),
    categories: ['design'], stack: { languages: ['Python'] }, repository: 'HastaneYonetimSistemi',
  },
  {
    slug: 'kutuphane', year: 2024, name: bilingual('Kütüphane Envanter Sistemi', 'Library Inventory System'),
    purpose: bilingual('Kütüphanede kitap ekleme, güncelleme ve üye kaydı gibi temel işlemleri bir araya getirmek.', 'Bring together basic library tasks such as adding and updating books and registering members.'),
    cover: bilingual('covers/optimized/kutuphane-tr.webp', 'covers/optimized/kutuphane-en.webp'),
    flushCover: true,
    summary: bilingual('Kitap ve üye kayıtlarının yönetimi.', 'Managing book and member records.'),
    detail: bilingual('Üniversitenin ilk yılında geliştirdiğim Python uygulamasında personel menüsünden kitap ekleme, güncelleme ve silme işlemleri yapılabiliyor.', 'I built this Python application in my first year at university. Its staff menu supports adding, updating and deleting book records.'),
    categories: ['design'], stack: { languages: ['Python'] }, repository: 'KutuphaneEnvanterSistemi',
  },
]
const featuredSlugs = ['secureface', 'fzt-ece-karakoc', 'bert-crf']
export const featured = projects.filter(project => featuredSlugs.includes(project.slug))
export function projectPath(p: Project) { return '/projeler/' + p.slug + '/' }

export function projectCategories(project: Project, lang: keyof Localized) {
  return project.categories.map(category => categories[category][lang]).join(' · ')
}

export function projectStack(project: Project, lang: keyof Localized) {
  return (Object.keys(project.stack) as (keyof Stack)[]).map(key => ({
    label: stackLabels[key][lang],
    items: (project.stack[key] ?? []).map(item => typeof item === 'string' ? item : item[lang]),
  })).filter(group => group.items.length > 0)
}

export function projectMethods(project: Project, lang: keyof Localized) {
  return project.highlights ?? projectStack(project, lang).flatMap(group => group.items)
}
