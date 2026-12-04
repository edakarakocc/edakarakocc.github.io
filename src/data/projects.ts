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
  software: bilingual('Yazılım ve görüntü işleme', 'Software and computer vision'),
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
  operatingStates?: { name: Localized; description: Localized }[]
  features?: Localized[]
  featureGroups?: { title: Localized; items: Localized[] }[]
  evaluation?: { notes: Localized[]; source: string }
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
  repositoryUrl?: string
  videoUrl?: string
  demoUrl?: string
  simulation?: { title: Localized; description: Localized; url: string; embedUrl: string }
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
        name: 'İlhan Kılıç',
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
    slug: 'deepfake-detection', year: 2026, name: bilingual('Deepfake Görüntü ve Video Tespiti', 'Deepfake Image and Video Detection'),
    cover: bilingual('covers/optimized/deepfake-detection-tr.webp', 'covers/optimized/deepfake-detection-en.webp'),
    flushCover: true,
    summary: bilingual('Görüntü ve videolarda yüz manipülasyonu tespiti.', 'Detecting facial manipulation in images and videos.'),
    detailSummary: bilingual(
      'Fotoğraf ve videolardaki yüz manipülasyonlarını inceleyen, yerel çalışan bir analiz stüdyosu.',
      'A locally running analysis studio for investigating facial manipulation in photos and videos.',
    ),
    overview: [
      bilingual(
        'Bu ekip projesi, fotoğraf ve video için iki ayrı model hattını Deepfake Analiz Studio’da bir araya getiriyor. Apple Silicon’da fotoğraf analizi ve Grad-CAM CPU’da çalışıyor. Depodaki video akışı Windows ve NVIDIA CUDA gerektiriyor.',
        'This team project brings separate photo and video pipelines into Deepfake Analysis Studio. Photo analysis and Grad-CAM run on the CPU on Apple Silicon. The repository’s video pipeline requires Windows and NVIDIA CUDA.',
      ),
      bilingual(
        'Mac’teki örnek çalıştırmada NASA’nın kamu malı Eileen Collins fotoğrafı GERÇEK olarak sınıflandırıldı. Studio, FAKE skorunu yuvarlayarak %0,0 gösterdi.',
        'In the sample Mac run, the model classified NASA’s public-domain Eileen Collins photo as REAL. Studio displayed a rounded FAKE score of 0.0%.',
      ),
      bilingual(
        'Galerideki video ekranları, Studio’nun deneysel CPU çalıştırmasında NASA Johnson’ın “NASA Astronauts” videosundan alınan bir kesiti gösteriyor. Özgün SBI ve RetinaFace ağırlıklarıyla geçerli 6 kare işlendi. Studio sonucu GERÇEK, FAKE skorunu ise yuvarlayarak %0,1 gösterdi.',
        'The video screenshots show a clip from NASA Johnson’s “NASA Astronauts” in an experimental CPU run of Studio. The original SBI and RetinaFace weights processed six valid frames. Studio displayed a REAL prediction and a rounded FAKE score of 0.1%.',
      ),
    ],
    features: [
      bilingual(
        'Fotoğraf: V3 Robust EfficientNet-B0, görüntünün tamamını 224 × 224 piksele ölçekleyip ImageNet normalizasyonuyla sınıflandırır.',
        'Photo: V3 Robust EfficientNet-B0 resizes the full image to 224 × 224 pixels and applies ImageNet normalization before classification.',
      ),
      bilingual(
        'Video: Celeb-DF üzerinde ince ayarlanan SBI EfficientNet-B4, RetinaFace ile algılanan yüzleri inceler. İlk altı karede eksik veri veya belirsiz skor varsa en fazla on iki kareye çıkar. Üçten az geçerli karede karar vermez.',
        'Video: SBI EfficientNet-B4, fine-tuned on Celeb-DF, analyzes faces detected by RetinaFace. It starts with six frames and expands to up to twelve when valid frames are missing or the score is uncertain. It abstains if fewer than three frames are valid.',
      ),
      bilingual(
        'Grad-CAM: Tahmin edilen sınıfa katkı veren bölgeleri son konvolüsyon katmanından görselleştirir. Isı haritası manipülasyon maskesi değildir ve model skoru kalibre edilmiş bir olasılık değildir.',
        'Grad-CAM: The final convolutional layer highlights regions that contribute to the predicted class. The heatmap does not segment manipulation, and the model score is not a calibrated probability.',
      ),
    ],
    evaluation: {
      notes: [
        bilingual(
          'V3 tarihsel CLEAN fotoğraf testi 20.000 örnekte %99,635 doğruluk verdi. Önceki test gözlemleri V3’ün veri artırma tasarımını etkilediği için bu bağımsız bir dış değerlendirme değildir.',
          'V3 achieved 99.635% accuracy on 20,000 photos in the historical CLEAN test. Earlier observations on that test informed V3’s data augmentation, so it is not an independent external evaluation.',
        ),
        bilingual(
          'SBI adaptif video hattı VIDEO-HOLDOUT kümesinde 518 videoda %97,4903 doğruluk verdi. Ayrım tam kişi bağımsızlığı sağlamaz. Fotoğraf ve video sonuçları farklı görev ve veri kümelerine aittir.',
          'The adaptive SBI video pipeline achieved 97.4903% accuracy on 518 VIDEO-HOLDOUT videos. The split is not fully identity independent. The photo and video figures describe different tasks and datasets.',
        ),
        bilingual(
          'Sekiz haricî face-swap çiftindeki sekiz sahte örneği de hem V3 hem de araştırma amaçlı SBI fotoğraf varyantı kaçırdı. Bu küçük dış test, geliştirilen yöntemlerin genelleme sınırını gösteriyor.',
          'Both V3 and the research-only SBI photo variant missed all eight manipulated images in an external test of eight face-swap pairs. This small test illustrates a limitation in generalization.',
        ),
      ],
      source: 'https://github.com/ilhanbuilds/deepfake-image-detection/blob/4361395f3934312a678671b29e652e9c50771afd/docs/ARASTIRMA_NOTLARI.md',
    },
    repositoryUrl: 'https://github.com/ilhanbuilds/deepfake-image-detection',
    categories: ['ai','security'],
    highlights: ['EfficientNet-B0', 'EfficientNet-B4', 'SBI', 'Grad-CAM'],
    stack: {
      languages: ['Python'],
      interface: ['HTML', 'CSS', 'JavaScript'],
      frameworks: ['PyTorch', 'torchvision', 'OpenCV'],
      models: ['V3 Robust EfficientNet-B0', 'SBI EfficientNet-B4', 'Grad-CAM'],
      vision: ['RetinaFace'],
      video: [bilingual('Adaptif 6→12 kare analizi', 'Adaptive 6→12 frame analysis')],
    },
    gallery: [
      { file: 'deepfake-studio/studio-home.webp', caption: bilingual('Deepfake Analiz Studio ana ekranı', 'Deepfake Analysis Studio home screen') },
      { file: 'deepfake-studio/photo-upload.webp', caption: bilingual('Yerel Studio’da NASA fotoğrafı yüklendi', 'NASA photo loaded in the local Studio') },
      { file: 'deepfake-studio/photo-result.webp', caption: bilingual('Mac CPU üzerinde alınan V3 Robust fotoğraf sonucu', 'V3 Robust photo result from the Mac CPU run') },
      { file: 'deepfake-studio/grad-cam.webp', caption: bilingual('Aynı fotoğraf için Studio’nun ürettiği Grad-CAM', 'Grad-CAM generated by Studio for the same photo') },
      { file: 'deepfake-studio/video-selected.webp', caption: bilingual('Studio’da video seçimi ve önizleme', 'Video selection and preview in Studio') },
      { file: 'deepfake-studio/video-processing.webp', caption: bilingual('Video analizi sırasında ilk 6 karenin işlenmesi', 'Processing the first six frames during video analysis') },
      { file: 'deepfake-studio/video-frames.webp', caption: bilingual('Analiz ayrıntıları: işlenen ve geçerli yüz bulunan kareler', 'Analysis details: processed frames and frames with valid faces') },
      { file: 'deepfake-studio/video-result.webp', caption: bilingual('Deneysel CPU çalıştırmasında alınan SBI video sonucu', 'SBI video result from the experimental CPU run') },
    ],
  },
  {
    slug: 'fzt-ece-karakoc', year: 2026,
    name: bilingual('Fzt. Ece Karakoç – Fizyoterapi Yönetim Sistemi', 'Fzt. Ece Karakoç – Physiotherapy Management System'),
    status: bilingual('Tamamlandı · Yayınlanmadı', 'Completed · Unreleased'),
    purpose: bilingual('Tek bir klinikte hasta, randevu ve ev egzersizi takibini aynı mobil uygulamada toplamak.', 'Bring patient, appointment and home exercise management together in one mobile app for a single clinic.'),
    cover: bilingual('covers/optimized/fzt-ece-karakoc-tr.webp', 'covers/optimized/fzt-ece-karakoc-en.webp'),
    flushCover: true,
    summary: bilingual(
      'Hasta kayıtları, randevular ve egzersiz programları için mobil fizyoterapi yönetimi.',
      'Mobile physiotherapy management for patient records, appointments and exercise programs.',
    ),
    overview: [
      bilingual(
        'Bu uygulamayı fizyoterapistin hasta kayıtlarını ve seansları yönetmesini, hastanın da kendi randevularını ve kendisine atanan egzersizleri takip etmesini kolaylaştırmak için geliştirdim.',
        'I built this application to help the physiotherapist manage patient records and sessions, and to help patients track their own appointments and prescribed exercises.',
      ),
      bilingual(
        'Geliştirme süreci tamamlanan proje, veritabanı altyapısına ilişkin sorunlar ve yasal yükümlülükler nedeniyle kullanıma açılmamıştır.',
        'Development is complete. The application was not released because of database infrastructure issues and legal obligations.',
      ),
      bilingual(
        'Mobil istemci React Native ve Expo ile geliştirildi. Expo Router, giriş sonrası fizyoterapist ve hasta için ayrı sekmeler açıyor. Express API e-posta ve şifreyle girişte bir JWT oturumu oluşturuyor. API, rolü ve ilgili hasta veya fizyoterapist kaydını kullanarak randevu ve programları filtreliyor. Prisma, ilişkisel verileri PostgreSQL’de saklıyor.',
        'The mobile client is built with React Native and Expo. Expo Router opens separate therapist and patient tabs after sign-in. The Express API creates a JWT session for email and password sign-in. It scopes appointments and programs to the user’s role and linked patient or therapist record. Prisma stores relational data in PostgreSQL.',
      ),
      bilingual(
        'Galerideki giriş, fizyoterapist ve hasta ekranları iOS simülatöründe, kurgusal kullanıcılar ve örnek klinik kayıtlarıyla kaydedildi.',
        'The sign-in, therapist and patient screens were captured in the iOS simulator using fictional users and sample clinic records.',
      ),
    ],
    featureGroups: [
      {
        title: bilingual('Fizyoterapist', 'Therapist'),
        items: [
          bilingual('Ana panelden hasta ve randevu özetlerine ulaşır, hasta listesini ve hasta profilini inceler.', 'Reviews patient and appointment summaries, and opens the patient list and individual profiles.'),
          bilingual('Takvimden randevuları takip eder ve hastaya egzersiz programı atar.', 'Tracks appointments in the calendar and assigns exercise programs to patients.'),
          bilingual('Aylık gelir, gider ve işlem kayıtlarını finans ekranından izler.', 'Reviews monthly income, expenses and transaction records in the finance view.'),
        ],
      },
      {
        title: bilingual('Hasta', 'Patient'),
        items: [
          bilingual('Yaklaşan randevularını ana ekrandan takip eder, yeni randevu veya değişiklik talebi oluşturabilir.', 'Tracks upcoming appointments from the home screen and can request a new appointment or a change.'),
          bilingual('Atanan programı, günlük egzersizleri ve set/tekrar sayılarını görür. Tamamladığı egzersizleri işaretleyebilir.', 'Views the assigned program, daily exercises, and set and repetition counts. Can mark exercises as completed.'),
          bilingual('Profilde hesap ve kişisel bilgilerini görüntüler.', 'Reviews account and personal information in the profile.'),
        ],
      },
    ],
    categories: ['web'],
    highlights: ['React Native', 'Expo', 'TypeScript', 'Express', 'PostgreSQL'],
    stack: {
      languages: ['TypeScript'],
      interface: ['React Native', 'Expo', 'Expo Router'],
      frameworks: ['Zustand', 'TanStack Query', 'Axios'],
      backend: ['Express', 'Prisma', 'PostgreSQL', 'JWT'],
    },
    gallery: [
      { file: 'fzt-ece-app/login.webp', caption: bilingual('Giriş ve marka alanı', 'Sign-in and branding') },
      { file: 'fzt-ece-app/therapist-dashboard.webp', caption: bilingual('Fizyoterapist · Ana panel', 'Therapist · Dashboard') },
      { file: 'fzt-ece-app/therapist-patients.webp', caption: bilingual('Fizyoterapist · Hasta listesi', 'Therapist · Patient list') },
      { file: 'fzt-ece-app/therapist-patient-detail.webp', caption: bilingual('Fizyoterapist · Hasta detayı', 'Therapist · Patient details') },
      { file: 'fzt-ece-app/therapist-calendar.webp', caption: bilingual('Fizyoterapist · Randevu takvimi', 'Therapist · Appointment calendar') },
      { file: 'fzt-ece-app/therapist-programs.webp', caption: bilingual('Fizyoterapist · Egzersiz programı detayı', 'Therapist · Exercise program details') },
      { file: 'fzt-ece-app/therapist-finance.webp', caption: bilingual('Fizyoterapist · Finans özeti', 'Therapist · Finance overview') },
      { file: 'fzt-ece-app/patient-dashboard.webp', caption: bilingual('Hasta · Ana ekran', 'Patient · Home screen') },
      { file: 'fzt-ece-app/patient-appointments.webp', caption: bilingual('Hasta · Randevular', 'Patient · Appointments') },
      { file: 'fzt-ece-app/patient-appointment-request.webp', caption: bilingual('Hasta · Randevu talebi', 'Patient · Appointment request') },
      { file: 'fzt-ece-app/patient-exercise-progress.webp', caption: bilingual('Hasta · Egzersiz listesi ve tamamlama', 'Patient · Exercise list and completion') },
      { file: 'fzt-ece-app/patient-profile.webp', caption: bilingual('Hasta · Profil ve ayarlar', 'Patient · Profile and settings') },
    ],
  },
  {
    slug: 'arduino-guvenlik', year: 2026, team: true,
    name: bilingual('Arduino Mega Tabanlı Akıllı Güvenlik Sistemi', 'Arduino Mega-Based Smart Security System'),
    cover: bilingual('covers/optimized/arduino-guvenlik-tr.webp', 'covers/optimized/arduino-guvenlik-en.webp'),
    flushCover: true,
    summary: bilingual(
      'Kamera tabanlı kişi tespiti ve Arduino Mega ile fiziksel erişim kontrolü.',
      'Camera-based person detection and physical access control with Arduino Mega.',
    ),
    overview: [
      bilingual(
        'Proje, bilgisayarın kamerasıyla kişi tespiti ve yüz tanımayı Arduino Mega 2560 üzerindeki fiziksel erişim kontrolüyle birleştirir. Kartın sınırlı RAM’i nedeniyle OpenCV kamera karelerini bilgisayarda okur, YOLOv8n kişileri tespit eder ve yüz tanıma katmanı algılanan yüzleri yetkili kayıtlarla karşılaştırır.',
        'The project combines person detection and face recognition from the computer’s webcam with physical access control on an Arduino Mega 2560. The board has limited RAM, so OpenCV captures frames on the computer, YOLOv8n detects people, and the face recognition layer compares detected faces with enrolled records.',
      ),
      bilingual(
        'Python tespit sonuçlarını seri bağlantıyla Arduino’ya iletir. Arduino bu bilgileri HC-SR04 mesafe ölçümüyle birleştirerek üç güvenlik durumundan birini seçer ve mesafe ile durum değişikliklerini bilgisayara geri gönderir. LED’leri, buzzer’ı, step motoru ve LCD’yi sürer, keypad girişini okur.',
        'Python sends detection results to the Arduino over a serial link. The Arduino combines them with HC-SR04 distance readings to select one of three security states and reports distance and state changes back to the computer. It drives the LEDs, buzzer, stepper motor and LCD, and reads keypad input.',
      ),
    ],
    operatingStates: [
      {
        name: bilingual('Güvenli Mod', 'Safe Mode'),
        description: bilingual('Yeşil LED yanar ve buzzer sessiz kalır. Sistem izlemeyi sürdürür. Yetkili bir yüz algılandığında yeni uyarı tetiklenmez.', 'The green LED lights up and the buzzer stays silent. Monitoring continues. An authorized face suppresses new warnings.'),
      },
      {
        name: bilingual('Uyarı Modu', 'Warning Mode'),
        description: bilingual('Yetki doğrulanmadan art arda kişi tespiti yapıldığında sarı LED yanar ve LCD uyarı gösterir. Mesafe ölçümü devam eder.', 'Consecutive person detections without authorization light the yellow LED and display a warning on the LCD. Distance monitoring continues.'),
      },
      {
        name: bilingual('Alarm Modu', 'Alarm Mode'),
        description: bilingual('Kişi tespiti sürerken kritik yakınlık veya Python’dan gelen alarm talebi, kırmızı LED’i ve buzzer’ı etkinleştirir. Step motor kilit konumuna geçer ve LCD PIN ister.', 'With sustained person detection, critical proximity or an alarm request from Python activates the red LED and buzzer. The stepper moves to the locked position, and the LCD prompts for a PIN.'),
      },
    ],
    features: [
      bilingual('Kamera okuma ve YOLO çıkarımı ayrı iş parçacıklarında yürütülür. Arduino’daki Timer1 kesmesi buzzer’ı ana döngüden bağımsız sürer.', 'Camera capture and YOLO inference run in separate threads. A Timer1 interrupt on the Arduino drives the buzzer independently of the main loop.'),
      bilingual('Doğru PIN alarmı kapatır ve motoru başlangıç konumuna getirir. Üç hatalı giriş, PIN girişini geçici olarak kilitler. Kullanıcı EEPROM’a yazılan olay kayıtlarını keypad üzerinden okuyabilir.', 'A correct PIN disarms the alarm and returns the motor to its starting position. Three incorrect entries temporarily lock PIN input. The user can review event logs stored in EEPROM from the keypad.'),
      bilingual('C tuşuyla açılan gece ayarı, yakınlık eşiklerini ve risk değerlendirmesini daha hassas hâle getirir. Mavi LED ayarın açık olduğunu gösterir.', 'The C key toggles the night setting, which increases the sensitivity of distance thresholds and risk scoring. The blue LED indicates that the setting is on.'),
    ],
    simulation: {
      title: bilingual('Etkileşimli Devre Simülasyonu', 'Interactive Circuit Simulation'),
      description: bilingual(
        'Wokwi’de simülasyonu başlatıp sanal mesafe sensörünü ve tuş takımını deneyebilirsin. Mesafe tehlike bölgesinde (Danger Zone), yani 20 cm veya altında 5 saniye kalırsa buzzer çalar ve LCD’de ALARM MODE görünür. Alarmı susturmak için tuş takımına simülasyonun demo şifresi olan 1982’yi gir. Wokwi prototipi servo motor kullanır. Son uygulamada step motor bulunur ve kamera analizi bilgisayarda çalışır.',
        'Start the simulation in Wokwi to try the virtual distance sensor and keypad. If the distance stays in the danger zone at 20 cm or less for 5 seconds, the buzzer sounds and the LCD shows ALARM MODE. Enter the simulation’s demo password, 1982, on the keypad to silence the alarm. The Wokwi prototype uses a servo. The final application uses a stepper motor and runs camera analysis on the computer.',
      ),
      url: 'https://wokwi.com/projects/466094045583355905',
      embedUrl: 'https://wokwi.com/projects/466094045583355905/embed',
    },
    categories: ['embedded'],
    highlights: ['Arduino Mega 2560', 'C++', 'Python', 'OpenCV', 'YOLOv8n'],
    stack: {
      hardware: [
        'Arduino Mega 2560', 'HC-SR04', '16×2 I2C LCD', '4×4 Keypad',
        bilingual('Step motor', 'Stepper motor'),
        'Buzzer', bilingual('LED’ler', 'LEDs'),
        bilingual('Bilgisayar kamerası', 'Computer webcam'),
      ],
      software: [
        'C++', 'Python', 'OpenCV', 'Ultralytics YOLOv8n', 'PyTorch', 'face_recognition', 'dlib', 'pySerial',
        'LiquidCrystal_I2C', 'Keypad', 'Stepper', 'Arduino IDE', 'Wokwi',
      ],
    },
  },
  {
    slug: 'akilli-kampus', year: 2026, name: bilingual('Akıllı Kampüs Duyuru Sistemi', 'Smart Campus Announcement System'),
    purpose: bilingual('Kampüs duyurularının farklı kullanıcı gruplarına nasıl ulaştırılabileceğini örnek bir web uygulamasında göstermek.', 'Demonstrate how campus announcements can reach different user groups in a sample web application.'),
    cover: bilingual('covers/optimized/akilli-kampus-tr.webp', 'covers/optimized/akilli-kampus-en.webp'),
    flushCover: true,
    gallery: [
      { file: 'evidence/akilli-kampus/01-dashboard-dark.webp', caption: bilingual('Koyu temada ana ekran ve duyuru akışı', 'Dashboard and announcement feed in dark mode') },
      { file: 'evidence/akilli-kampus/02-announcement-details.webp', caption: bilingual('Yayınlanan duyuruların tam metinleri ve filtreleri', 'Published announcements with full text and filters') },
      { file: 'evidence/akilli-kampus/03-announcement-form.webp', caption: bilingual('Tür, öncelik ve hedef kitle seçimiyle duyuru oluşturma', 'Creating an announcement by choosing its type, priority and audience') },
      { file: 'evidence/akilli-kampus/04-notification-panel.webp', caption: bilingual('Örnek alıcılar için simüle edilen bildirim kayıtları', 'Simulated notification records for sample recipients') },
    ],
    summary: bilingual('Kampüs duyurularını ve bildirim akışlarını simüle eden web uygulaması.', 'A web application that simulates campus announcements and notification flows.'),
    detailSummary: bilingual(
      'Kampüs duyurularının oluşturulmasını ve farklı kullanıcı gruplarına iletilmesini simüle eden akademik web prototipi.',
      'An academic web prototype that simulates creating campus announcements and notifying different user groups.',
    ),
    overview: [
      bilingual(
        'Yazılım Mimarisi ve Tasarımı dersi kapsamında geliştirdiğimiz bu prototipte, tasarım desenlerini bir duyuru ve bildirim akışında uyguladık. Kod geliştirme, hata ayıklama ve mimari seçenekleri değerlendirme aşamalarında yapay zekâ destekli araçlardan yararlandık.',
        'We built this prototype for the Software Architecture and Design course to apply design patterns to an announcement and notification workflow. We used AI-assisted tools to write code, debug and evaluate architectural alternatives.',
      ),
      bilingual(
        'Sunum katmanı arayüzü yönetir, uygulama katmanı duyuru yayınlama ve bildirim akışını yürütür, alan katmanı kullanıcı, duyuru ve bildirim modellerini tanımlar. Altyapı katmanı kullanıcıları, duyuruları, bildirim geçmişini ve işlem kayıtlarını tarayıcının LocalStorage alanında saklar. E-posta, SMS ve mobil bildirimler yerel kayıtlar olarak simüle edilir.',
        'The presentation layer manages the interface, the application layer handles publishing and notifications, and the domain layer defines users, announcements and notifications. The infrastructure layer stores users, announcements, notification history and logs in the browser’s LocalStorage. Email, SMS and push notifications are simulated as local records.',
      ),
      bilingual(
        'Observer deseniyle duyuru yayınlayıcısı ilgili öğrenci ve öğretmen gözlemcilerini bilgilendirir. Gözlemciler kullanıcıların seçtiği kanallarda bildirim kaydı oluşturulmasını tetikler. Factory deseni, duyuru kategorilerine, kullanıcı rollerine ve bildirim kanallarına ait nesnelerin oluşturulmasını merkezileştirir.',
        'With the Observer pattern, the announcement publisher notifies eligible student and teacher observers. The observers trigger notification records for each user’s chosen channels. Factories centralize the creation of objects for announcement categories, user roles and notification channels.',
      ),
      bilingual(
        'Singleton deseni, bildirim merkezi, işlem günlüğü ve veri yöneticisi için uygulama başına tek örnek sağlar. Sunum katmanındaki DOMManager, Mediator yaklaşımıyla ekran geçişlerini ve arayüz bileşenlerinin olaylara verdiği tepkileri koordine eder.',
        'The Singleton pattern gives the notification center, logger and storage manager one instance per application. In the presentation layer, DOMManager acts as a mediator by coordinating view changes and how UI components respond to events.',
      ),
    ],
    features: [
      bilingual('Sınav, yemekhane, seminer ve kütüphane duyuruları oluşturma, yayınlama ve silme.', 'Create, publish and delete exam, dining, seminar and library announcements.'),
      bilingual('Duyuruları tam metin görüntüleme, başlık ve içerikte arama, kategori ve önceliğe göre filtreleme.', 'Read full announcements, search titles and content, and filter by category and priority.'),
      bilingual('Öğrenci ve öğretmen kayıtlarını, hedef kitleleri ve bildirim kanalı tercihlerini yönetme.', 'Manage student and teacher records, target audiences and notification channel preferences.'),
      bilingual('Simüle edilen bildirimleri alıcı veya içeriğe göre arama ve kanala göre filtreleme.', 'Search simulated notifications by recipient or content and filter by channel.'),
      bilingual('Açık ve koyu tema arasında geçiş yapma ve tercihi tarayıcıda saklama.', 'Switch between light and dark themes and save the preference in the browser.'),
    ],
    categories: ['web', 'design'],
    highlights: ['HTML', 'CSS', 'JavaScript'],
    stack: {
      interface: ['HTML', 'CSS', 'JavaScript'],
      backend: ['LocalStorage'],
      concepts: [
        bilingual('Katmanlı mimari', 'Layered architecture'),
        bilingual('Observer deseni', 'Observer pattern'),
        bilingual('Factory deseni', 'Factory pattern'),
        bilingual('Singleton deseni', 'Singleton pattern'),
        bilingual('Mediator yaklaşımı', 'Mediator approach'),
      ],
    },
    repository: 'AkilliKampusDuyuruSistemi',
  },
  {
    slug: 'bert-crf', year: 2026, name: bilingual('BERT + CRF Tabanlı Varlık Tanıma', 'Named Entity Recognition with BERT + CRF'),
    cover: bilingual('covers/optimized/bert-crf-tr.webp', 'covers/optimized/bert-crf-en.webp'),
    flushCover: true,
    summary: bilingual('Metinlerde kişi, yer ve kurum adlarını tanıma.', 'Identifying people, places and organisations in text.'),
    detailSummary: bilingual(
      'CoNLL-2003 üzerinde BERT ile BERT + CRF modellerini karşılaştıran bir varlık tanıma deneyi.',
      'A named entity recognition experiment comparing BERT and BERT + CRF on CoNLL-2003.',
    ),
    overview: [
      bilingual(
        'CoNLL-2003 veri kümesindeki İngilizce haber metinlerinde kişi (PER), kurum (ORG), yer (LOC) ve diğer (MISC) varlıkları belirlemek için bir BERT taban modeli ve BERT + CRF hibriti geliştirdim. Kelime düzeyindeki BIO etiketlerini BERT’in alt sözcüklerine hizaladım. BIO biçiminde B bir varlığın başlangıcını, I devamını, O ise varlık dışındaki sözcükleri belirtir.',
        'I developed a BERT baseline and a BERT + CRF hybrid to recognise people (PER), organisations (ORG), locations (LOC) and miscellaneous entities (MISC) in English CoNLL-2003 news text. I aligned word-level BIO labels with BERT subwords. B marks the beginning of an entity, I its continuation and O a word outside an entity.',
      ),
      bilingual(
        'İki modeli de önceden eğitilmiş bert-base-cased ağırlıklarından başlatarak ayrı ayrı ince ayara aldım. Hibrit modelde BERT’in doğrusal etiket skorlarına bir CRF katmanı ekledim. Eğitim betikleri üç epoch, 8 örneklik batch ve 2 × 10⁻⁵ öğrenme oranı kullanıyor. Sonuçlar ayrı doğrulama ve test bölümlerinde varlık düzeyinde değerlendiriliyor.',
        'I fine-tuned both models separately from pretrained bert-base-cased weights. In the hybrid, a CRF layer follows BERT’s linear label scores. The scripts specify three epochs, a batch size of eight and a learning rate of 2 × 10⁻⁵. Entity-level scores are reported on separate validation and test splits.',
      ),
    ],
    categories: ['ai'],
    highlights: ['BERT', 'CRF', 'CoNLL-2003'],
    stack: {
      languages: ['Python'],
      models: ['bert-base-cased', 'CRF'],
      frameworks: ['PyTorch', 'Hugging Face Transformers', 'seqeval'],
      datasets: ['CoNLL-2003'],
      tools: ['NumPy', 'scikit-learn', 'Matplotlib', 'seaborn', 'Safetensors'],
    },
    repository: 'BERT-CRFNamedEntityRecognition',
  },
  {
    team: true, status: bilingual('Simülasyon', 'Simulation'),
    contribution: bilingual('Simülasyon çekirdeğini, komut satırı çalıştırıcısını ve Streamlit izleme panelini geliştirdim.', 'I developed the simulation core, the command-line runner and the Streamlit dashboard.'),
    gallery: [
      { file: 'evidence/hvac/01-zone-live.webp', caption: bilingual('Üretim bölgesinde etkin havalandırma ve anlık güvenlik uyarıları', 'Active ventilation and safety alerts in the production zone') },
      { file: 'evidence/hvac/02-zone-priority.webp', caption: bilingual('Paketleme bölgesinde havalandırma ihtiyacı ve diğer bölgelere verilen öncelik', 'Ventilation demand in packaging while other zones receive priority') },
      { file: 'evidence/hvac/03-factory-trends.webp', caption: bilingual('Fabrika genelinde sentetik sıcaklık, hedef sıcaklık ve hava kalitesi eğilimleri', 'Factory-wide trends in synthetic temperature, setpoint and air quality') },
      { file: 'evidence/hvac/04-factory-summary.webp', caption: bilingual('Bölge etkinleştirme sayaçları ve simüle edilen baret durumlarının özeti', 'Zone activation counts and a summary of simulated helmet events') },
    ],
    slug: 'hvac', year: 2026, name: bilingual('HVAC Sistem Simülasyonu', 'HVAC System Simulation'),
    cover: bilingual('covers/optimized/hvac-tr.webp', 'covers/optimized/hvac-en.webp'),
    flushCover: true,
    summary: bilingual('Sentetik ölçümlerle havalandırma kararlarının simülasyonu.', 'Simulating ventilation decisions using synthetic measurements.'),
    detailSummary: bilingual(
      'Fabrika doluluğu ve hava kalitesine göre havalandırmayı önceliklendiren, iş güvenliği uyarılarını aynı panelde gösteren bir ekip simülasyonu.',
      'A team simulation that prioritises factory ventilation based on occupancy and air quality, with safety alerts in the same dashboard.',
    ),
    overview: [
      bilingual(
        'Fabrika içinde doluluk ve hava kalitesi bölgeden bölgeye değişebilir. Enerji verimliliğini hedefleyen bu prototipte havalandırma, ihtiyacı daha yüksek bölgelere öncelik verir. İş güvenliği uyarıları aynı izleme panelinde takip edilir.',
        'Occupancy and air quality can vary across a factory. This prototype explores an energy-efficiency strategy that prioritises areas with higher ventilation demand. The same dashboard tracks occupational safety alerts.',
      ),
      bilingual(
        'Çalışma, Takım Çalışması dersi kapsamında beş kişilik multidisipliner bir ekip tarafından geliştirildi. Ekipte iki Endüstri Mühendisliği, bir Elektrik-Elektronik Mühendisliği, bir Biyomedikal Mühendisliği ve bir Bilgisayar Mühendisliği öğrencisi yer aldı.',
        'We developed the project in the Teamwork course as a multidisciplinary team of five students, with two from Industrial Engineering and one each from Electrical and Electronics Engineering, Biomedical Engineering and Computer Engineering.',
      ),
    ],
    categories: ['ai'],
    highlights: ['Python', 'Streamlit'],
    stack: {
      languages: ['Python'],
      frameworks: ['Streamlit'],
      models: [bilingual('Bulanık mantık', 'Fuzzy logic'), bilingual('Bölge önceliklendirme', 'Zone prioritisation')],
      datasets: [bilingual('Sentetik sensör ve doluluk verileri', 'Synthetic sensor and occupancy data')],
    },
    repository: 'HVACSistemSimulasyonu',
  },
  {
    slug: 'film-tavsiye', year: 2026, name: bilingual('Film Tavsiye Sistemi', 'Film Recommendation System'),
    team: true,
    cover: bilingual('covers/optimized/film-tavsiye-tr.webp', 'covers/optimized/film-tavsiye-en.webp'),
    flushCover: true,
    summary: bilingual('MovieLens 100K üzerinde film önerileri.', 'Movie recommendations using MovieLens 100K.'),
    detailSummary: bilingual(
      'MovieLens 100K üzerinde kullanıcı benzerliği, gizli faktörler ve film türleriyle puan tahmini yapan bir ekip projesi.',
      'A team project that predicts MovieLens 100K ratings using user similarity, latent factors and film genres.',
    ),
    overview: [
      bilingual(
        'Film seçimini kişiselleştirmek için bir kullanıcının henüz puanlamadığı bir filme kaç puan verebileceğini tahmin ettik. Ekip olarak MovieLens 100K üzerinde üç ayrı yöntemi ve bunların ağırlıklı birleşimini aynı test kümesinde karşılaştırdık.',
        'To personalise film selection, we estimated the rating a user might give to a film they had yet to rate. As a team, we compared three approaches and their weighted combination on the same MovieLens 100K test set.',
      ),
      bilingual(
        'Python betiği puan dağılımını, film türlerini ve kullanıcı–film matrisinin seyrekliğini inceler. Çalıştırıldığında konsolda test metriklerini gösterir ve analiz grafiklerini dosyaya kaydeder.',
        'The Python script explores rating distributions, film genres and the sparsity of the user–item matrix. It reports test metrics in the console and saves the analysis charts to files.',
      ),
    ],
    categories: ['ai'],
    highlights: ['Python', 'SVD', 'MovieLens 100K'],
    stack: {
      languages: ['Python'],
      frameworks: ['pandas', 'NumPy', 'SciPy', 'scikit-learn', 'Matplotlib'],
      datasets: ['MovieLens 100K'],
      models: [
        bilingual('Kullanıcı tabanlı iş birlikçi filtreleme', 'User-based collaborative filtering'),
        bilingual('Kısmi SVD', 'Truncated SVD'),
        bilingual('Tür tabanlı içerik filtresi', 'Genre-based content filtering'),
        bilingual('Ağırlıklı hibrit model', 'Weighted hybrid model'),
      ],
    },
  },
  {
    slug: 'veritabani-tasarimi', year: 2026, name: bilingual('Bütünleşik Veritabanı Tasarımı', 'Integrated Database Design'),
    team: true,
    cover: bilingual('covers/optimized/veritabani-tasarimi-tr.webp', 'covers/optimized/veritabani-tasarimi-en.webp'),
    flushCover: true,
    summary: bilingual('Sosyal medya, profesyonel ağ ve ödeme senaryolarında veri ilişkileri.', 'Data relationships in social networking, professional networking and payment scenarios.'),
    detailSummary: bilingual(
      'Instagram ve LinkedIn profilleri ile ödeme, abonelik ve faturalandırma kayıtlarını ortak kullanıcı yapısında buluşturan ilişkisel veritabanı tasarımı.',
      'A relational database design that connects Instagram and LinkedIn profiles, payments, subscriptions and invoices through a shared user model.',
    ),
    overview: [
      bilingual(
        'İzmir Bakırçay Üniversitesi Bilgisayar Mühendisliği Veritabanı dersi kapsamında iki kişilik bir ekip olarak geliştirdik. Amaç, sosyal profil, kariyer ve ödeme kayıtlarını ilişkilendirirken ortak hesap bilgilerini tek yerde tutmaktı.',
        'We developed this project as a team of two for the Database course in Computer Engineering at İzmir Bakırçay University. The goal was to connect social profiles, career records and payments while keeping shared account details in one place.',
      ),
      bilingual(
        'Kimlik ve hesap durumu için ortak USER varlığını kullandık. Modüller, profil bilgilerini ve ticari kayıtları kendi tablolarında tutarken ilgili kullanıcıya veya işverene yabancı anahtarlarla bağlanır. Böylece kullanıcı profilleri ve ilişkili abonelikler aynı şema üzerinden sorgulanabilir.',
        'We used a shared USER entity for identity and account status. Each module stores its own profile or billing records and connects them to the relevant user or employer through foreign keys. The resulting schema supports querying profiles and associated subscriptions together.',
      ),
    ],
    gallery: [
      { file: 'evidence/veritabani-tasarimi/er.webp', caption: bilingual('Bütünleşik ER diyagramı', 'Integrated ER diagram') },
      { file: 'evidence/veritabani-tasarimi/eer.webp', caption: bilingual('Rol bazlı EER diyagramı', 'Role-based EER diagram') },
    ],
    categories: ['design'],
    highlights: ['PostgreSQL', 'SQL', 'ER / EER'],
    stack: {
      backend: ['PostgreSQL', 'SQL', 'PL/pgSQL'],
      modelling: [
        bilingual('ER ve EER modelleme', 'ER and EER modelling'),
        bilingual('İlişkisel şema', 'Relational schema'),
        bilingual('1NF, 2NF ve 3NF', '1NF, 2NF and 3NF'),
        bilingual('İlişkisel cebir', 'Relational algebra'),
      ],
    },
  },
  {
    status: bilingual('Konsept ve tasarım', 'Concept and design'),
    slug: 'labverse', year: 2025, name: bilingual('LabVerse', 'LabVerse'),
    cover: bilingual('covers/optimized/labverse-tr.webp', 'covers/optimized/labverse-en.webp'),
    flushCover: true,
    summary: bilingual('Artırılmış gerçeklik destekli mühendislik laboratuvarı konsepti.', 'An augmented reality concept for engineering laboratories.'),
    detailSummary: bilingual(
      'AR ve yapay zekâ ile mühendislik laboratuvarı deneylerini daha erişilebilir, güvenli ve etkileşimli hâle getirmeyi amaçlayan bir platform konsepti.',
      'An AR and AI platform concept for making engineering lab experiments more accessible, safer and more interactive.',
    ),
    overview: [
      bilingual(
        'Sınırlı laboratuvar saatleri, pahalı ekipman ve güvenlik riskleri öğrencilerin devre deneylerini tekrar etmesini zorlaştırıyor. LabVerse, öğrencilerin AR veya VR ortamında 3B bileşenlerle devre kurup sanal ölçüm cihazlarıyla deney yapabilmesini hedefliyor.',
        'Limited lab time, expensive equipment and safety risks make it harder for students to repeat circuit experiments. LabVerse proposes an AR or VR environment where students could build circuits from 3D components and test them with virtual instruments.',
      ),
      bilingual(
        'Tasarlanan yapay zekâ asistanı hatalı bağlantıları işaretleyip öğrencinin seviyesine göre yönlendirme sunacak. Öğretim üyesi paneli deney atama, ilerleme takibi ve rapor değerlendirme için tasarlandı. Kurumların ölçeklenebilir bir bulut SaaS altyapısı üzerinden erişmesi planlandı.',
        'The proposed AI assistant would flag incorrect connections and tailor guidance to each student’s level. The instructor dashboard was designed for assigning experiments, tracking progress and reviewing reports. Institutions would access it through a scalable cloud SaaS platform.',
      ),
      bilingual(
        'Apple Vision Pro için ilk AR geliştirme denemesine teknik zorluklar nedeniyle ara verdik. Yazılım Gereksinim Analizi dersinde projeyi yeniden ele alıp kullanıcı ihtiyaçlarını, gereksinimleri, kullanım senaryolarını ve mimariyi belgelendirdik. Çalışma, sistem tasarımı ve Gemini destekli arayüz taslakları aşamasında kaldı.',
        'We paused an initial AR development attempt for Apple Vision Pro after running into technical challenges. We revisited the idea in our Software Requirements Analysis course and documented user needs, requirements, use cases and architecture. The work reached the system design and Gemini-assisted interface mockup stage.',
      ),
    ],
    gallery: [
      { file: 'evidence/labverse/student-dashboard.webp', caption: bilingual('Öğrenci paneli · Deneyler, ilerleme ve AR laboratuvarına giriş', 'Student dashboard · Experiments, progress and AR lab access') },
      { file: 'evidence/labverse/ar-components.webp', caption: bilingual('AR devre simülasyonu · Sanal bileşen seçimi ve yerleştirme', 'AR circuit simulation · Selecting and placing virtual components') },
      { file: 'evidence/labverse/fault-feedback.webp', caption: bilingual('Hata analizi · Hatalı bağlantının işaretlenmesi ve düzeltme önerisi', 'Fault analysis · A flagged connection and suggested correction') },
      { file: 'evidence/labverse/experiment-report.webp', caption: bilingual('Deney raporu · Ölçümler, grafikler ve PDF dışa aktarma', 'Experiment report · Measurements, charts and PDF export') },
      { file: 'evidence/labverse/instructor-dashboard.webp', caption: bilingual('Öğretim üyesi paneli · Sınıf ilerlemesi ve yaygın bağlantı hataları', 'Instructor dashboard · Class progress and common wiring errors') },
    ],
    categories: ['ai','design'], stack: { concepts: [bilingual('Artırılmış gerçeklik', 'Augmented reality'), bilingual('Yapay zekâ', 'Artificial intelligence')] },
  },
  {
    slug: 'sistem-modelleme', year: 2025, name: bilingual('Sistem Modelleme Çalışmaları', 'System Modelling Studies'),
    cover: bilingual('covers/optimized/sistem-modelleme-tr.webp', 'covers/optimized/sistem-modelleme-en.webp'),
    flushCover: true,
    summary: bilingual('Bir sistemin sınırlarını, davranışını ve bileşenlerini farklı diyagramlarla ifade etme.', 'Describing system boundaries, behaviour and components through diagrams.'),
    detailSummary: bilingual(
      'Üniversite Ders Kayıt Sistemi’nde dönemlik ders seçimini, danışman onayını ve öğrenci işleri süreçlerini ele alan bir analiz ve modelleme çalışması.',
      'An analysis and modelling study of a university course registration system covering semester course selection, advisor approval and registrar operations.',
    ),
    overview: [
      bilingual(
        'İzmir Bakırçay Üniversitesi Yazılım Mühendisliği dersi kapsamında bu çalışmayı bireysel olarak hazırladım. Öğrencinin dönemlik ders seçimini, danışmanın akademik uygunluk değerlendirmesini ve öğrenci işlerinin kayıt yönetimini tek süreçte modelledim.',
        'I completed this individual project for the Software Engineering course at İzmir Bakırçay University. I modelled how students select courses for a semester, advisors review their choices and the registrar manages enrolment.',
      ),
      bilingual(
        'Kapsam, ders seçimi sırasında kontenjan, ön koşul ve program çakışması gibi kontrollerin tanımlanmasından onay, ret ve ekle-bırak durumlarının modellenmesine kadar uzanıyor. Projenin çıktıları sistem analizi ve tasarım modelleridir.',
        'The scope runs from defining checks such as seat availability, prerequisites and timetable conflicts to modelling approval, rejection and add/drop states. The project produced system analysis and design models.',
      ),
    ],
    categories: ['design'], stack: { modelling: ['UML', 'DFD'] },
  },
  {
    slug: 'hangman', year: 2024, name: bilingual('Adam Asmaca Oyunu', 'Hangman Game'),
    cover: bilingual('covers/optimized/hangman-tr.webp', 'covers/optimized/hangman-en.webp'),
    flushCover: true,
    summary: bilingual(
      'C# ve .NET 7 ile geliştirilmiş bir konsol oyunu. Oyuncu, rastgele seçilen İngilizce kelimeyi altı farklı yanlış tahmine ulaşmadan harf harf bulmaya çalışır.',
      'A C# console game built with .NET 7. Players guess a randomly selected English word one letter at a time before making six distinct wrong guesses.',
    ),
    overview: [
      bilingual(
        'Oyun, bilgisayar ve yazılımla ilgili dokuz İngilizce kelimeden birini rastgele seçer ve her harfi bir alt çizgiyle gizler. Doğru bir tahmin, harfin kelimedeki bütün konumlarını açar. Her yeni yanlış harf listeye eklenir ve terminaldeki ASCII çizimini bir aşama ilerletir.',
        'The game chooses one of nine computing-related English words and displays an underscore for each hidden letter. A correct guess reveals every occurrence of that letter. Each new mistake is added to the list of incorrect letters and advances the ASCII drawing in the terminal.',
      ),
      bilingual(
        'Geçersiz girdilerde oyun yeni bir harf ister. Aynı yanlış harfin yeniden girilmesi sayacı artırmaz. Kelimenin tüm harfleri açıldığında oyuncu kazanır. Altıncı farklı yanlış harf oyunu bitirir.',
        'Invalid input prompts the player to try again. Repeating an incorrect letter leaves the mistake count unchanged. The player wins by revealing the entire word. The sixth distinct wrong guess ends the game.',
      ),
    ],
    purpose: bilingual(
      'Klasik adam asmaca kurallarını komut satırına aktararak C#’ta kullanıcı girdisini doğrulama, koleksiyonlarla oyun durumunu saklama ve oyun döngüsünü yönetme pratiği yapmak.',
      'Implement classic Hangman rules in a command-line game to practise input validation, collection-based state tracking and control flow in C#.',
    ),
    contribution: bilingual(
      'Karakter dizisiyle konum bazlı eşleştirmeyi, listelerle tahmin takibini ve girdi doğrulamayı tek bir oyun döngüsünde birleştirdim.',
      'I combined position-based character matching, collection-based guess tracking and input validation in a single game loop.',
    ),
    gallery: [
      { file: 'evidence/hangman/01-game-start.png', caption: bilingual('Başlangıç · Gizli kelime ve ilk tahmin istemi', 'Game start · Hidden word and first guess prompt') },
      { file: 'evidence/hangman/02-correct-guess.png', caption: bilingual('Doğru tahmin · Büyük A girdisi iki a konumunu açıyor', 'Correct guess · An uppercase A reveals both a positions') },
      { file: 'evidence/hangman/03-wrong-guess.png', caption: bilingual('Yanlış tahmin · ASCII çizimi ve hatalı harf listesi güncelleniyor', 'Wrong guess · The ASCII drawing and incorrect letter list are updated') },
      { file: 'evidence/hangman/04-winning-screen.png', caption: bilingual('Kazanma · Kelimenin tüm harfleri açılıyor', 'Winning screen · The entire word is revealed') },
      { file: 'evidence/hangman/05-game-over.png', caption: bilingual('Oyun sonu · Altıncı farklı yanlış tahmin', 'Game over · The sixth distinct wrong guess') },
    ],
    featureGroups: [
      {
        title: bilingual('Oynanış', 'Gameplay'),
        items: [
          bilingual('Dokuz kelimelik listeden rastgele seçim ve tek harfli tahmin.', 'Random selection from a nine-word list and single-letter guesses.'),
          bilingual('Doğru harfin tüm konumlarını açma, farklı yanlış harfleri listeleme ve ASCII çizimini güncelleme.', 'Reveals every occurrence of a correct letter, lists distinct wrong guesses and updates the ASCII drawing.'),
        ],
      },
      {
        title: bilingual('Oyun algoritması', 'Game algorithm'),
        items: [
          bilingual(
            'Random.Next ile seçilen kelime bir karakter dizisine dönüştürülür. Aynı uzunluktaki bir List<char>, doğru tahmin edilen konumları saklar.',
            'Random.Next selects the word, which is then converted to a character array. A same-length List<char> tracks the positions that have been revealed.',
          ),
          bilingual(
            'Girdi küçük harfe çevrilir. Uzunluk kontrolü ve char.IsLetter ile tek harf olduğu doğrulanır. Bir for döngüsü, kelimedeki bütün eşleşmeleri tek tahminde açar.',
            'Input is lowercased, then checked for length and char.IsLetter to accept exactly one letter. An indexed for loop reveals every matching position in one guess.',
          ),
          bilingual(
            'Yanlış harfler ayrı bir listede tutulur. Contains, tekrarları sayaca eklemeyi önler. DisplayHangman metodu bir switch ile yanlış tahmin sayısına karşılık gelen ASCII çizimini seçer.',
            'A separate list tracks wrong letters. Contains keeps duplicate misses from increasing the count. DisplayHangman uses a switch to select the ASCII drawing for the current mistake count.',
          ),
        ],
      },
    ],
    categories: ['design'],
    stack: {
      languages: ['C#'],
      frameworks: ['.NET 7'],
      interface: [bilingual('Konsol uygulaması', 'Console application')],
    },
    repository: 'HangmanGame',
  },
  {
    slug: 'ziyaretci-yonetim', year: 2024, name: bilingual('Ziyaretçi Yönetim Sistemi', 'Visitor Management System'),
    cover: bilingual('covers/optimized/ziyaretci-yonetim-tr.webp', 'covers/optimized/ziyaretci-yonetim-en.webp'),
    flushCover: true,
    summary: bilingual('Bir yazılım festivali için katılımcı kaydı ve giriş kodu yönetimi.', 'Attendee registration and entry codes for a software festival.'),
    detailSummary: bilingual(
      'Bir yazılım festivali için katılımcı kaydı, ID ile sorgulama ve örnek giriş kodu üretimini bir araya getiren Python konsol uygulaması.',
      'A Python command-line tool for registering software festival attendees, looking them up by ID and generating sample entry codes.',
    ),
    overview: [
      bilingual(
        'Komut satırı menüsünden katılımcının adı, soyadı, ID’si ve doğum ayı girilir. Uygulama kayıtları virgülle ayrılmış satırlar olarak saklar. Kayıt eklerken mevcut bir ID girilirse yeni bir ID ister.',
        'The command-line menu collects each attendee’s first name, last name, ID and birth month. The application stores each record as a comma-separated line and prompts for a different ID if the one entered is already in use.',
      ),
      bilingual(
        'Kayıtlı katılımcılar için üretilen tek giriş değeri, katılımcı ID’siyle birlikte ayrı bir metin dosyasına eklenir. Anlık üretimde değer doğrudan girilen bilgilerden hesaplanır ve terminalde gösterilir. Galerideki terminal görüntüleri örnek katılımcı verileriyle alınmıştır.',
        'For a registered attendee, the app generates one entry value and appends it alongside the attendee ID in a separate text file. The instant option derives and prints a value from the fields entered in the terminal. The gallery shows a session run with sample attendee data.',
      ),
    ],
    purpose: bilingual(
      'Festivalde katılımcı kaydı açmayı, ID ile kayıt bulmayı ve örnek giriş değeri üretmeyi tek bir menüde toplamak. Proje, Python’da dosya işlemleri ve modüler program yapısı üzerine bir eğitim çalışmasıdır.',
      'Bring together festival registration, ID-based lookup and sample entry-code generation in one menu. The project is an exercise in Python file handling and modular program structure.',
    ),
    featureGroups: [
      {
        title: bilingual('Katılımcı işlemleri', 'Attendee operations'),
        items: [
          bilingual('Yeni kayıt ekleme ve kullanılan bir ID için yeni değer isteme.', 'Adds attendee records and prompts for an alternative when an ID already exists.'),
          bilingual('ID ile tek bir kaydı görüntüleme ve eşleşme bulunamadığında kullanıcıya bilgi verme.', 'Looks up individual records by ID and reports when no match is found.'),
        ],
      },
      {
        title: bilingual('Menü ve dosya yapısı', 'Menu and file structure'),
        items: [
          bilingual(
            'main.py menüyü ve kullanıcı seçimlerini yönetir. islemler.py kayıt ekleme, sorgulama ve kod üretme işlemlerini içerir.',
            'main.py handles the menu and dispatches user choices. islemler.py implements registration, lookup and code generation.',
          ),
          bilingual(
            'Katılımcı ve kod dosyaları ayrı tutulur. ID sorgusu, katılımcı dosyasını satır satır okuyup virgülle ayrılmış alanları karşılaştırır.',
            'Attendee records and generated codes are kept in separate files. An ID lookup reads the attendee file line by line and compares the comma-separated ID field.',
          ),
        ],
      },
    ],
    gallery: [
      { file: 'evidence/ziyaretci-yonetim/01-ana-menu.png', caption: bilingual('Ana menü · Kayıt, sorgulama ve kod üretme seçenekleri', 'Main menu · Registration, lookup and code-generation options') },
      { file: 'evidence/ziyaretci-yonetim/02-katilimci-kaydi.png', caption: bilingual('Katılımcı kaydı · Örnek kaydın eklenmesi', 'Attendee registration · Adding a sample record') },
      { file: 'evidence/ziyaretci-yonetim/03-katilimci-sorgulama.png', caption: bilingual('Katılımcı sorgulama · ID ile bulunan kaydın ayrıntıları', 'Attendee lookup · Details of the record found by ID') },
      { file: 'evidence/ziyaretci-yonetim/04-kayitli-katilimci-kodu.png', caption: bilingual('Kayıtlı katılımcı · Örnek giriş değerinin dosyaya yazılması', 'Registered attendee · Saving a sample entry value to a file') },
      { file: 'evidence/ziyaretci-yonetim/05-anlik-kod.png', caption: bilingual('Anlık üretim · Girilen örnek bilgilerle hesaplanan değer', 'Instant generation · A value derived from sample input') },
    ],
    categories: ['design'],
    highlights: ['Python'],
    stack: {
      languages: ['Python'],
      interface: [bilingual('Komut satırı (CLI)', 'Command line (CLI)')],
      backend: [bilingual('Virgülle ayrılmış metin dosyaları', 'Comma-separated text files')],
    },
    repository: 'ZiyaretciYonetimSistemi',
  },
  {
    slug: 'hastane', year: 2024, name: bilingual('Hastane Yönetim Sistemi', 'Hospital Management System'),
    cover: bilingual('covers/optimized/hastane-tr.webp', 'covers/optimized/hastane-en.webp'),
    flushCover: true,
    summary: bilingual('Hasta ve hastane personeli kayıtlarının modellenmesi.', 'Modelling patient and hospital staff records.'),
    detailSummary: bilingual(
      'Örnek hasta, doktor, hemşire ve personel kayıtlarını nesne yönelimli Python sınıflarıyla modelleyen ve pandas ile özetleyen bir konsol uygulaması.',
      'A Python console application that models sample patient, doctor, nurse and staff records with classes and summarises them with pandas.',
    ),
    overview: [
      bilingual(
        'Program, çalıştırıldığında örnek hasta ve personel nesnelerini oluşturur. Nesneler önce Python listelerinde tutulur. Ana dosya, alanları erişim metotlarıyla okuyup demetlere dönüştürür ve bunları bellekte tek bir pandas DataFrame’de birleştirir.',
        'On startup, the program creates sample patient and staff objects and holds them in Python lists. The entry script reads their fields through getters, converts them to tuples and combines them in an in-memory pandas DataFrame.',
      ),
      bilingual(
        'Birleşik tablo ve veri özetleri terminale yazdırılır. Çıktılar arasında uzmanlık başına doktor sayısı, deneyim özeti, maaş ve doğum yılı filtreleri ile seçili sütunlardan oluşturulan bir tablo yer alır. Galerideki çıktılar örnek verilerle yapılan çalıştırmadan alınmıştır.',
        'The program prints the combined table and summaries to the terminal. It includes doctor counts by specialty, an experience summary, salary and birth-year filters, and a table of selected columns. The gallery shows output captured from a run with sample data.',
      ),
    ],
    purpose: bilingual(
      'Hastane senaryosu üzerinden kalıtım ve kapsüllemeyi uygulamak, farklı sınıflardaki bilgileri ortak bir tabloya dönüştürmek ve pandas ile gruplama, sıralama ve filtreleme pratiği yapmak.',
      'Practise inheritance and encapsulation in a hospital scenario, convert fields from different classes into a shared table, and use pandas to group, sort and filter the records.',
    ),
    featureGroups: [
      {
        title: bilingual('Nesne yönelimli model', 'Object-oriented model'),
        items: [
          bilingual(
            'Doktor ve Hemsire, Personel sınıfından türetilir ve ortak alanlarını super() ile başlatır. Hasta ayrı bir sınıftır ve doktor ile hemşire bilgileri için alanlar tanımlar.',
            'Doktor and Hemsire inherit from Personel and initialise shared fields through super(). Hasta is a separate class with fields for doctor and nurse information.',
          ),
          bilingual(
            'Sınıflar, çift alt çizgili alanları getter ve setter metotlarıyla kapsüller. Doktor ve hemşire sınıfları __str__ metodunu yeniden tanımlar. Böylece aynı str() çağrısı, nesnenin türüne göre farklı alanlar gösterir.',
            'The classes encapsulate double-underscore attributes through getters and setters. Doctor and nurse classes override __str__, so the same str() call returns the fields specific to each object’s type.',
          ),
        ],
      },
      {
        title: bilingual('Tablo işlemleri ve özetler', 'Table operations and summaries'),
        items: [
          bilingual(
            'groupby ve size ile uzmanlık başına doktor sayısı hesaplanır. Ayrı bir filtre, beş yıldan fazla deneyimi olan doktorları sayar.',
            'The script uses groupby and size to count doctors by specialty. A separate filter counts doctors with more than five years of experience.',
          ),
          bilingual(
            'Birleşik tablo ada göre sıralanır. Maaşı 7.000 TL’nin üzerinde olan kayıtlar ve doğum yılı 1990 veya sonrasındaki hasta kayıtları ayrı çıktılarda gösterilir.',
            'The combined table is sorted by first name. Records with a salary above TRY 7,000 and patients born in or after 1990 are printed separately.',
          ),
        ],
      },
    ],
    gallery: [
      { file: 'evidence/hastane/01-birlesik-kayit-tablosu.png', caption: bilingual('Birleşik kayıt tablosu · Örnek hasta ve personel nesnelerinden oluşturulan DataFrame', 'Combined records · DataFrame built from sample patient and staff objects') },
      { file: 'evidence/hastane/02-doktor-ozeti.png', caption: bilingual('Doktor özeti · Uzmanlığa göre gruplama ve deneyim sayımı', 'Doctor summary · Counts by specialty and experience') },
      { file: 'evidence/hastane/03-maas-filtresi.png', caption: bilingual('Maaş filtresi · 7.000 TL’nin üzerindeki örnek kayıtlar', 'Salary filter · Sample records above TRY 7,000') },
      { file: 'evidence/hastane/04-dogum-yili-filtresi.png', caption: bilingual('Doğum yılı filtresi · 1990 ve sonrasında doğan örnek hastalar', 'Birth-year filter · Sample patients born in or after 1990') },
      { file: 'evidence/hastane/05-secilmis-sutunlar.png', caption: bilingual('Seçili sütunlar · Birleşik veriden oluşturulan özet tablo', 'Selected columns · A summary table from the combined records') },
    ],
    categories: ['design'],
    highlights: ['Python'],
    stack: {
      languages: ['Python'],
      frameworks: ['pandas'],
      interface: [bilingual('Terminal çıktısı', 'Terminal output')],
      modelling: [bilingual('Kalıtım', 'Inheritance'), bilingual('Kapsülleme', 'Encapsulation'), bilingual('Polimorfizm', 'Polymorphism')],
    },
    repository: 'HastaneYonetimSistemi',
  },
  {
    slug: 'kutuphane', year: 2024, name: bilingual('Kütüphane Envanter Sistemi', 'Library Inventory System'),
    cover: bilingual('covers/optimized/kutuphane-tr.webp', 'covers/optimized/kutuphane-en.webp'),
    flushCover: true,
    summary: bilingual(
      'Kitap envanteri, öğrenci üyeliği ve ödünç kayıtları için bir Python uygulaması.',
      'A Python application for managing book inventory, student memberships and loans.',
    ),
    detailSummary: bilingual(
      'Personelin kitap envanterini yönetmesini, öğrencilerin türe göre kitap bulmasını, ödünç almasını ve iade etmesini sağlayan bir Python komut satırı uygulaması.',
      'A Python command-line application for staff to manage book records and for students to find books by genre, borrow them and return them.',
    ),
    purpose: bilingual(
      'Kitap kayıtlarını ve ödünç işlemlerini tek yerde toplamak, bu senaryo üzerinden Python’da kullanıcı girdisi ve dosya işlemlerini uygulamak.',
      'Bring book records and lending together while practising user input and file handling in Python.',
    ),
    overview: [
      bilingual(
        'Üniversitenin ilk yılında geliştirdiğim uygulama, personel ve öğrencilere ayrı menüler sunar. Kitap kayıtlarında başlık, yazar, ISBN, yayınevi, yayın yılı, tür ve ödünç durumu tutulur.',
        'I built this application in my first year at university. It offers separate menus for staff and students. Book records include the title, author, ISBN, publisher, publication year, genre and loan status.',
      ),
      bilingual(
        'Ana menü, kayıt oluşturma ve doğrulama işlevlerini ayrı Python modüllerinden çağırır. Kitap, personel, öğrenci ve ödünç kayıtları ayrı metin dosyalarında virgülle ayrılmış satırlar olarak saklanır.',
        'The main menu calls functions from separate Python modules to register and verify users. Book, staff, student and loan records are stored as comma-separated lines in separate text files.',
      ),
    ],
    featureGroups: [
      {
        title: bilingual('Personel ve envanter', 'Staff and inventory'),
        items: [
          bilingual(
            'Personel yeni kitap ekleyebilir, mevcut kitabı başlığına göre bulup seçtiği alanı güncelleyebilir veya kaydı silebilir.',
            'Staff can add books, look up an existing book by title to update a selected field, or delete its record.',
          ),
        ],
      },
      {
        title: bilingual('Öğrenci ve ödünç işlemleri', 'Students and lending'),
        items: [
          bilingual(
            'Öğrenciler kayıt oluşturabilir ve girdikleri türle eşleşen kitap başlıklarını listeleyebilir.',
            'Students can register and list book titles that match a genre they enter.',
          ),
          bilingual(
            'Ödünç alma işlemi, kitabın uygunluğunu ve öğrenci kaydını kontrol eder. İade edildiğinde ödünç kaydı işaretlenir ve kitap tekrar ödünç alınabilir duruma gelir.',
            'The borrowing flow checks book availability and looks up the student record. On return, the loan is marked as returned and the book becomes available again.',
          ),
        ],
      },
    ],
    categories: ['design'],
    stack: {
      languages: ['Python'],
      interface: [bilingual('Komut satırı (CLI)', 'Command-line interface (CLI)')],
      backend: [bilingual('Metin dosyaları', 'Plain text files')],
    },
    repository: 'KutuphaneEnvanterSistemi',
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
