import type { Certificate } from './documents'
import type { Localized } from './projects'

export interface WallCertificate extends Certificate {
  number: number
  caption: Localized
  wallIssuer: string
  description: Localized
  issued: Localized
  position: readonly [number, number, number]
  frame: string
  portal?: boolean
  credential?: { label: Localized; value: string }
}

export const wallCertificates: WallCertificate[] = [
  {
    number: 1, image: '/assets/certificates/duke.webp',
    name: { tr: "Programming Foundations with JavaScript, HTML and CSS", en: "Programming Foundations with JavaScript, HTML and CSS" },
    caption: { tr: "Programming Foundations", en: "Programming Foundations" },
    issuer: "Duke University · Coursera", wallIssuer: "Duke University · Coursera",
    issued: { tr: "19 Ağustos 2024 · Kurs sertifikası", en: "19 August 2024 · Course certificate" },
    description: { tr: "Duke University tarafından yetkilendirilen ve Coursera üzerinden sunulan çevrim içi, kredisiz kursun tamamlama belgesi.", en: "Certificate of completion for an online, non-credit course authorized by Duke University and offered through Coursera." },
    position: [44, 76, 504], frame: 'var(--navy)',
    verification: "https://coursera.org/verify/3TCW8LXI80KD",
    credential: { label: { tr: "DOĞRULAMA KODU", en: "Verification code" }, value: "3TCW8LXI80KD" },
  },
  {
    number: 2, image: '/assets/certificates/kriptoloji.webp',
    name: { tr: "Uygulama Destekli Kriptoloji Eğitimi", en: "Applied Cryptology Training" },
    caption: { tr: "Uygulama Destekli Kriptoloji", en: "Applied Cryptology" },
    issuer: "Udemy · Mustafa Küçükakarsu", wallIssuer: "Udemy · Mustafa Küçükakarsu",
    issued: { tr: "27 Şubat 2024 · 11,5 saat · Tamamlama belgesi", en: "27 February 2024 · 11.5 hours · Certificate of completion" },
    description: { tr: "Uygulama destekli kriptoloji alanındaki 11,5 saatlik eğitimin tamamlama belgesi.", en: "Certificate of completion for 11.5 hours of applied cryptology training." },
    position: [604, 116, 504], frame: 'var(--frame-deep)',
    verification: "https://ude.my/UC-2682dc77-079f-44f1-ae2b-9eaad4a6beb0",
    credential: { label: { tr: "YETERLİLİK KİMLİĞİ", en: "Credential ID" }, value: "UC-2682dc77-079f-44f1-ae2b-9eaad4a6beb0" },
  },
  {
    number: 3, image: '/assets/certificates/akbank.webp',
    name: { tr: "Yapay Zeka ve Veri Analitiği 101", en: "Artificial Intelligence and Data Analytics 101" },
    caption: { tr: "Yapay Zeka ve Veri Analitiği 101", en: "Artificial Intelligence and Data Analytics 101" },
    issuer: "Akbank Gençlik Akademisi · Microfon", wallIssuer: "Akbank Gençlik Akademisi · Microfon",
    issued: { tr: "30–31 Ocak 2024 · Katılım belgesi", en: "30–31 January 2024 · Certificate of participation" },
    description: { tr: "Akbank Gençlik Akademisi ve Microfon iş birliğiyle düzenlenen Yapay Zeka ve Veri Analitiği 101 eğitimine katılım belgesi.", en: "Certificate of participation in Artificial Intelligence and Data Analytics 101, organized by Akbank Gençlik Akademisi and Microfon." },
    position: [32, 1016, 244], frame: 'var(--frame-steel)',
  },
  {
    number: 4, image: '/assets/certificates/techcamp.webp',
    name: { tr: "TalentCoders TechCamp", en: "TalentCoders TechCamp" },
    caption: { tr: "TalentCoders TechCamp", en: "TalentCoders TechCamp" },
    issuer: "TalentCoders.co", wallIssuer: "TalentCoders.co",
    issued: { tr: "19–29 Ağustos 2024 · Katılım sertifikası", en: "19–29 August 2024 · Certificate of participation" },
    description: { tr: "TalentCoders TechCamp programında 20’den fazla teknik eğitime katılım belgesi. Belge üzerinde doğrulayan kuruluş Globallycheck olarak belirtilmiştir.", en: "Certificate of participation in more than 20 technical training sessions at TalentCoders TechCamp. The certificate lists Globallycheck as the verifying organization." },
    position: [312, 1052, 244], frame: 'var(--frame-steel)',
    credential: { label: { tr: "DOĞRULAMA KODU", en: "Verification code" }, value: "TTCD4B2D7D2" },
  },
  {
    number: 5, image: '/assets/certificates/canva.webp',
    name: { tr: "Canva Kariyer Zirvesi 2024", en: "Canva Career Summit 2024" },
    caption: { tr: "Canva Kariyer Zirvesi 2024", en: "Canva Career Summit 2024" },
    issuer: "Etkin Kampüs", wallIssuer: "Etkin Kampüs",
    issued: { tr: "24 Mart 2024 · Katılım belgesi", en: "24 March 2024 · Certificate of participation" },
    description: { tr: "Etkin Kampüs tarafından düzenlenen Canva Kariyer Zirvesi 2024 etkinliğine katılım belgesi.", en: "Certificate of participation in the Canva Career Summit 2024 organized by Etkin Kampüs." },
    position: [592, 1000, 244], frame: 'var(--frame-blue)',
    verification: "https://digicertify.net", portal: true,
  },
  {
    number: 6, image: '/assets/certificates/python101.webp',
    name: { tr: "Python Programlama 101", en: "Python Programming 101" },
    caption: { tr: "Python Programlama 101", en: "Python Programming 101" },
    issuer: "Turkcell Akademi · Geleceği Yazanlar", wallIssuer: "Turkcell · Geleceği Yazanlar",
    issued: { tr: "19 Kasım 2026 · Başarı belgesi", en: "19 November 2026 · Certificate of achievement" },
    description: { tr: "Geleceği Yazanlar Projesi kapsamında gerçekleştirilen Python Programlama 101 sınavının başarıyla tamamlandığını gösteren belge.", en: "Certificate of achievement for passing the Python Programming 101 exam as part of the Geleceği Yazanlar project." },
    position: [36, 608, 328], frame: 'var(--frame-steel)',
  },
  {
    number: 7, image: '/assets/certificates/python201.webp',
    name: { tr: "Python Programlama 201", en: "Python Programming 201" },
    caption: { tr: "Python Programlama 201", en: "Python Programming 201" },
    issuer: "Turkcell Akademi · Geleceği Yazanlar", wallIssuer: "Turkcell · Geleceği Yazanlar",
    issued: { tr: "19 Kasım 2026 · Başarı belgesi", en: "19 November 2026 · Certificate of achievement" },
    description: { tr: "Geleceği Yazanlar Projesi kapsamında gerçekleştirilen Python Programlama 201 sınavının başarıyla tamamlandığını gösteren belge.", en: "Certificate of achievement for passing the Python Programming 201 exam as part of the Geleceği Yazanlar project." },
    position: [412, 640, 328], frame: 'var(--frame-steel)',
  },
  {
    number: 8, image: '/assets/certificates/prompt.webp',
    name: { tr: "Prompt Mühendisliği", en: "Prompt Engineering" },
    caption: { tr: "Prompt Mühendisliği", en: "Prompt Engineering" },
    issuer: "Turkcell Akademi · Geleceği Yazanlar", wallIssuer: "Turkcell · Geleceği Yazanlar",
    issued: { tr: "19 Kasım 2026 · Başarı belgesi", en: "19 November 2026 · Certificate of achievement" },
    description: { tr: "Geleceği Yazanlar Projesi kapsamında gerçekleştirilen Prompt Mühendisliği sınavının başarıyla tamamlandığını gösteren belge.", en: "Certificate of achievement for passing the Prompt Engineering exam as part of the Geleceği Yazanlar project." },
    position: [788, 604, 328], frame: 'var(--frame-steel)',
  },
  {
    number: 9, image: '/assets/certificates/codegenius.webp',
    name: { tr: "Code Genius", en: "Code Genius" },
    caption: { tr: "Code Genius", en: "Code Genius" },
    issuer: "TalentCoders.co", wallIssuer: "TalentCoders.co",
    issued: { tr: "Katılım sertifikası", en: "Certificate of participation" },
    description: { tr: "Teknoloji firmalarından uzmanların öğrencilerle buluştuğu Code Genius etkinliğine katılım belgesi.", en: "Certificate of participation in Code Genius, an event bringing students together with professionals from technology companies." },
    position: [872, 1032, 244], frame: 'var(--frame-blue)',
    verification: "https://dogrulama.ogrencikariyeri.com", portal: true,
    credential: { label: { tr: "SERTİFİKA KODU", en: "Certificate code" }, value: "COG86AA791F" },
  },
]
