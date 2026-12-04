import { bilingual as l } from '../../data/projects'
import { actors, Box, Diagram, Label, Links, Terminal, type DiagramProps, type Link } from './Diagram'

const activitySteps = [
  { x: 76, y: 109, text: l('Kullanıcı adı ve şifreyle\ngiriş yap', 'Sign in with username\nand password') },
  { x: 380, y: 109, text: l('Hesabı doğrula', 'Verify account') },
  { x: 76, y: 192, text: l('Ders kayıt ekranını\naç', 'Open the registration\nscreen') },
  { x: 76, y: 304, text: l('Ders seçimi yap', 'Select courses') },
  { x: 380, y: 304, text: l('Ders uygunluğunu\nkontrol et', 'Check course\neligibility') },
  { x: 380, y: 449, text: l('Geçici ders kaydı\noluştur', 'Create provisional\nregistration') },
  { x: 380, y: 528, text: l('Ders listesini danışman\nonayına gönder', 'Send the course list\nfor advisor approval') },
  { x: 680, y: 528, text: l('Ders listesini incele', 'Review the course list') },
  { x: 380, y: 651, text: l('Kayıt sonucunu\nöğrenciye göster', 'Show registration\nresult to student') },
  { x: 76, y: 651, text: l('Kayıt sürecini\ntamamla', 'Complete registration') },
]

const activityLinks: Link[] = [
  { path: 'M 166 89 V 109' },
  { path: 'M 256 135 H 380' },
  { path: 'M 470 161 V 205' },
  { path: 'M 457 218 H 256', label: [355, 206, l('Giriş başarılı', 'Sign-in successful')] },
  { path: 'M 483 218 H 596 V 88 H 231 V 109', label: [420, 78, l('Giriş başarısız', 'Sign-in failed')] },
  { path: 'M 166 244 V 304' },
  { path: 'M 256 330 H 380' },
  { path: 'M 470 356 V 390' },
  { path: 'M 457 403 H 210 V 356', label: [324, 391, l('Ders uygun değil', 'Course ineligible')] },
  { path: 'M 470 416 V 449', label: [546, 433, l('Ders uygun', 'Course eligible')] },
  { path: 'M 470 501 V 528' },
  { path: 'M 560 554 H 680' },
  { path: 'M 770 528 V 490' },
  { path: 'M 770 464 V 275 H 229 V 304', label: [488, 263, l('Ders listesi onaylanmadı', 'Course list rejected')] },
  { path: 'M 783 477 H 890 V 677 H 560', label: [733, 665, l('Ders listesi onaylandı', 'Course list approved')] },
  { path: 'M 380 677 H 256' },
  { path: 'M 166 703 V 733' },
]

export function ActivityDiagram({ lang, title }: DiagramProps) {
  return <Diagram width={940} height={766} title={title}>
    <rect x="20" y="20" width="900" height="737" rx="8" className="diagram-frame"/>
    <path className="diagram-divider" d="M 20 61 H 920 M 320 20 V 757 M 620 20 V 757"/>
    {[actors.student, actors.system, actors.advisor].map((actor, index) => <Label key={actor.en}
      className="diagram-node-label" x={170 + index * 300} y={41} text={actor[lang]}/>)}
    <Links lang={lang} links={activityLinks}/>
    <Terminal x={166} y={81}/>
    <Terminal x={166} y={745} final/>
    {[[470, 218], [470, 403], [770, 477]].map(([x, y]) =>
      <path key={y} className="diagram-node" d={`M ${x} ${y - 13} l 13 13 -13 13 -13 -13 Z`}/>)}
    {activitySteps.map(({ text, ...box }) => <Box key={text.en} {...box} width={180} text={text[lang]}/>)}
  </Diagram>
}

const sequenceParticipants = [
  { x: 92, width: 132, text: actors.student },
  { x: 400, width: 174, text: l('Ders Kayıt Sistemi', 'Course Registration\nSystem') },
  { x: 868, width: 142, text: l('Veritabanı', 'Database') },
  { x: 1144, width: 132, text: actors.advisor },
]

const sequenceLinks: Link[] = [
  { path: 'M 92 134 H 400', label: [246, 121, l('1 · Ders seç (ders kimliği)', '1 · Select course (course ID)')] },
  { path: 'M 400 175 H 868', label: [634, 162, l('1.1 · Ders bilgilerini getir (ders ve öğrenci kimliği)', '1.1 · Fetch course details (course ID, student ID)')] },
  { path: 'M 868 213 H 400', label: [634, 200, l('1.2 · Ders bilgileri', '1.2 · Course details')] },
  { path: 'M 400 298 H 92', label: [246, 285, l('2.1.1 · Uyarı göster (“Ders dolu”)', '2.1.1 · Show warning (“Course full”)')] },
  { path: 'M 400 316 H 458 V 342 H 400', label: [591, 329, l('2.1.2 · Ders seç (ders kimliği)', '2.1.2 · Select course (course ID)')] },
  { path: 'M 400 425 H 868', label: [634, 407, l('2.2.1 · Geçici kayıt oluştur\n(ders kimliği, durum: danışman onayında)', '2.2.1 · Create provisional record\n(course ID, status: pending advisor approval)')] },
  { path: 'M 400 468 H 1144', label: [772, 455, l('2.2.2 · Ders listesini onaya gönder (öğrenci kimliği, dersler)', '2.2.2 · Send course list for approval (student ID, courses)')] },
  { path: 'M 1144 517 H 400', label: [772, 504, l('3 · Ders onayı kararını ilet', '3 · Submit registration decision')] },
  { path: 'M 400 609 H 868', label: [634, 596, l('3.1.1 · Kayıt durumunu güncelle (onaylandı)', '3.1.1 · Update registration status (approved)')] },
  { path: 'M 400 655 H 92', label: [246, 642, l('3.1.2 · Sonucu göster (onaylandı)', '3.1.2 · Show result (approved)')] },
  { path: 'M 400 736 H 868', label: [634, 723, l('3.2.1 · Kayıt durumunu güncelle (reddedildi)', '3.2.1 · Update registration status (rejected)')] },
  { path: 'M 400 780 H 92', label: [246, 767, l('3.2.2 · Sonucu göster (reddedildi)', '3.2.2 · Show result (rejected)')] },
]

export function SequenceDiagram({ lang, title }: DiagramProps) {
  const loop = lang === 'tr' ? 'Döngü' : 'Loop'
  const alternative = lang === 'tr' ? 'Alternatif' : 'Alternative'
  return <Diagram width={1236} height={822} title={title}>
    <rect x="20" y="77" width="998" height="153" className="diagram-frame"/>
    <rect x="20" y="243" width="1196" height="243" className="diagram-frame"/>
    <rect x="20" y="541" width="1196" height="255" className="diagram-frame"/>
    <path className="diagram-divider" strokeDasharray="6 5" d="M 20 356 H 1216 M 20 674 H 1216"/>
    {sequenceParticipants.map(({ x, width, text }) => <g key={text.en}>
      <path className="diagram-lifeline" d={`M ${x} 58 V 802`} strokeDasharray="5 4"/>
      <Box x={x - width / 2} y={16} height={42} width={width} text={text[lang]} kind="actor"/>
    </g>)}
    <Links lang={lang} links={sequenceLinks}/>
    <Label x={34} y={94} anchor="start" text={loop} className="diagram-fragment"/>
    <Label x={34} y={260} anchor="start" className="diagram-fragment"
      text={alternative + (lang === 'tr' ? ' · 2.1 [Ders uygun değil]' : ' · 2.1 [Course ineligible]')}/>
    <Label x={34} y={373} anchor="start" className="diagram-fragment"
      text={lang === 'tr' ? '2.2 [Ders uygun]' : '2.2 [Course eligible]'}/>
    <Label x={34} y={558} anchor="start" className="diagram-fragment"
      text={alternative + (lang === 'tr' ? ' · 3.1 [Onaylandı]' : ' · 3.1 [Approved]')}/>
    <Label x={34} y={691} anchor="start" className="diagram-fragment"
      text={lang === 'tr' ? '3.2 [Reddedildi]' : '3.2 [Rejected]'}/>
  </Diagram>
}

const states = [
  { x: 74, y: 34, text: l('Seçim yapılmadı', 'No courses selected') },
  { x: 383, y: 34, text: l('Öğrenci seçiminde', 'Student selecting\ncourses') },
  { x: 710, y: 34, text: l('Danışman onayında', 'Pending advisor\napproval') },
  { x: 383, y: 181, text: l('Reddedildi', 'Rejected') },
  { x: 710, y: 181, text: l('Onaylandı', 'Approved') },
  { x: 710, y: 318, text: l('Ekle-bırak dönemi\naktif', 'Add/drop period\nactive') },
]

const stateLinks: Link[] = [
  { path: 'M 36 60 H 74' },
  { path: 'M 244 60 H 383', label: [314, 48, l('Seçime başla', 'Start selection')] },
  { path: 'M 553 60 H 710', label: [632, 48, l('Onaya gönder', 'Submit for approval')] },
  { path: 'M 735 86 V 132 H 515 V 181', label: [625, 120, l('Dersler onaylanmadı', 'Courses rejected')] },
  { path: 'M 433 181 V 86', label: [363, 132, l('Seçimi düzenle', 'Edit selection')] },
  { path: 'M 795 86 V 181', label: [801, 145, l('Dersler onaylandı', 'Courses approved')] },
  { path: 'M 795 233 V 318', label: [787, 274, l('Ekle-bırak başlat', 'Open add/drop')] },
  { path: 'M 795 370 V 442', label: [786, 406, l('Kayıt tamamlandı', 'Registration completed')] },
]

export function StateDiagram({ lang, title }: DiagramProps) {
  return <Diagram width={910} height={476} title={title}>
    <Links lang={lang} links={stateLinks}/>
    <Terminal x={28} y={60}/>
    <Terminal x={795} y={454} final/>
    {states.map(({ text, ...box }) => <Box key={text.en} {...box} width={170} text={text[lang]}/>)}
  </Diagram>
}
