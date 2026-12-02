export const sectionIds = ['ana-sayfa', 'projeler', 'deneyim', 'egitim', 'sertifikalar', 'ozgecmis'] as const
export type Section = typeof sectionIds[number]
export type Language = 'tr' | 'en'

export const copy = {
  tr: {
    nav: ['Ana Sayfa', 'Projeler', 'Deneyim', 'Eğitim', 'Sertifikalar', 'Özgeçmiş'],
    location: 'İzmir, Türkiye',
    role: 'Bilgisayar Mühendisliği Öğrencisi',
    bio: 'İzmir Bakırçay Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisiyim. Mobil ve web geliştirme, veri bilimi, makine öğrenmesi ve siber güvenlik alanlarında çalışmalar yürütüyorum.',
    projects: 'Projelerimi İncele', cv: 'Özgeçmişimi Görüntüle', email: 'E-posta',
    skip: 'İçeriğe geç', menu: 'Menüyü aç', close: 'Menüyü kapat', navigation: 'Ana menü',
    light: 'Açık temaya geç', dark: 'Koyu temaya geç', language: 'Arayüz dili',
    portrait: 'Eda Karakoç’un portresi', contact: 'İletişim',
    contactIntro: 'Staj fırsatları, iş birlikleri ve yeni projeler için iletişime açığım. Fikirlerinizi paylaşmak veya birlikte çalışabileceğimiz fırsatları değerlendirmek için bana ulaşabilirsiniz.',
    emailAction: 'Bana e-posta gönder', linkedinAction: 'Profesyonel profilim', githubAction: 'Projelerimi incele',
    copyEmail: 'E-posta adresini kopyala', emailCopied: 'Adres kopyalandı.',
    emailCopyError: 'Kopyalama başarısız oldu. Adresi seçip kopyalayabilirsin.',
    university: 'İzmir Bakırçay Üniversitesi', degree: 'Bilgisayar Mühendisliği', year: '4. sınıf', gpa: 'Genel akademik ortalama',
    studies: 'Teknik çalışmalar', skills: 'Sistem modelleme, ilişkisel veritabanı tasarımı ve SQL',
    certificateNote: 'Sertifika belgeleri henüz eklenmedi.', cvNote: 'Türkçe özgeçmiş dosyası henüz eklenmedi.',
    source: 'Kaynak kodu', back: 'Başa dön',
  },
  en: {
    nav: ['Home', 'Projects', 'Experience', 'Education', 'Certificates', 'Résumé'],
    location: 'Izmir, Türkiye',
    role: 'Computer Engineering Student',
    bio: 'I’m a fourth-year computer engineering student at İzmir Bakırçay University. My work spans mobile and web development, data science, machine learning, and cybersecurity.',
    projects: 'Explore my projects', cv: 'View my résumé', email: 'Email',
    skip: 'Skip to content', menu: 'Open menu', close: 'Close menu', navigation: 'Main navigation',
    light: 'Switch to light theme', dark: 'Switch to dark theme', language: 'Interface language',
    portrait: 'Portrait of Eda Karakoç', contact: 'Contact',
    contactIntro: 'I’m open to internships, collaborations, and new projects. Feel free to get in touch to share your ideas or explore ways we could work together.',
    emailAction: 'Send me an email', linkedinAction: 'My professional profile', githubAction: 'Explore my projects',
    copyEmail: 'Copy email address', emailCopied: 'Email address copied.',
    emailCopyError: 'Copying failed. You can select and copy the address.',
    university: 'İzmir Bakırçay University', degree: 'Computer Engineering', year: 'Fourth year', gpa: 'Grade point average',
    studies: 'Technical studies', skills: 'System modelling, relational database design, and SQL',
    certificateNote: 'Certificate documents have yet to be added.', cvNote: 'The English résumé will be available here.',
    source: 'Source code', back: 'Back to top',
  },
} as const
