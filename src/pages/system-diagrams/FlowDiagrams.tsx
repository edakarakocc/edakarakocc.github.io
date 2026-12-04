import { bilingual as l } from '../../data/projects'
import { actors, Box, Diagram, Label, Links, type DiagramProps, type Link } from './Diagram'

const contextRows = [
  {
    actor: actors.student, y: 24,
    inputs: [l('Kayıt onayı isteği', 'Registration approval request'), l('Ders seçimi', 'Course selection'), l('Giriş bilgileri', 'Sign-in credentials')],
    outputs: [l('Ders listesi', 'Course list'), l('Kontenjan ve ön koşul bilgisi', 'Seat availability and prerequisites'), l('Kayıt ve onay durumu', 'Registration and approval status')],
  },
  {
    actor: actors.advisor, y: 234,
    inputs: [l('Onay veya ret kararı', 'Approval or rejection')],
    outputs: [l('Öğrencinin ders listesi', 'Student course list'), l('Öğrencinin kayıt durumu', 'Student registration status')],
  },
  {
    actor: actors.registrar, y: 354,
    inputs: [l('Dönem açma', 'Open semester'), l('Ders tanımlama', 'Define course'), l('Kontenjan belirleme', 'Set seat limits')],
    outputs: [l('Kayıt bilgileri', 'Enrolment information'), l('Ders ve durum bilgileri', 'Course and status information')],
  },
]

export function ContextDiagram({ lang, title }: DiagramProps) {
  return <Diagram width={820} height={540} title={title}>
    {contextRows.map(({ actor, y, inputs, outputs }) => {
      const flows = [...inputs, ...outputs]
      return <g key={actor.en}>
        <Links lang={lang} links={flows.map((label, index) => {
          const row = y + 30 + index * 29
          return {
            path: index < inputs.length ? `M 178 ${row} H 602` : `M 602 ${row} H 178`,
            label: [390, row - 9, label],
          }
        })}/>
        <Box x={24} y={y} width={154} height={flows.length * 29 + 14} kind="actor" text={actor[lang]}/>
      </g>
    })}
    <Box x={602} y={24} width={194} height={489}
      text={lang === 'tr' ? 'Ders Kayıt\nSistemi' : 'Course Registration\nSystem'}/>
  </Diagram>
}

const dfdProcesses = [
  { x: 700, y: 100, width: 180, height: 68, text: l('Kullanıcı\nbelirleme', 'User\nidentification') },
  { x: 300, y: 360, width: 170, height: 96, text: l('Dönem\nplanlama', 'Semester\nplanning') },
  { x: 610, y: 360, width: 180, height: 96, text: l('Ders uygunluğunu\nkontrol etme', 'Course\neligibility check') },
  { x: 958, y: 360, width: 174, height: 96, text: l('Ders kayıt\nişlemleri', 'Course\nregistration') },
  { x: 1320, y: 360, width: 180, height: 96, text: l('Ders onay\nişlemleri', 'Course\napproval') },
]

const dfdActors = [
  { x: 365, y: 108, width: 122, text: actors.student },
  { x: 728, y: 18, width: 124, text: actors.advisor },
  { x: 1059, y: 108, width: 142, text: actors.registrar },
  { x: 24, y: 360, width: 136, height: 96, text: actors.registrar },
  { x: 766, y: 582, width: 138, text: actors.student },
  { x: 1392, y: 271, width: 128, text: actors.advisor },
  { x: 1430, y: 628, width: 128, text: actors.student },
]

const dfdStores = [
  { x: 306, y: 613, width: 170, text: l('Ders kataloğu', 'Course catalogue') },
  { x: 984, y: 613, width: 180, text: l('Öğrenci kayıtları', 'Student records') },
  { x: 1250, y: 613, width: 168, text: l('Danışman onayı\nkayıtları', 'Advisor approval\nrecords') },
]

const credentials = l('Giriş bilgileri', 'Sign-in credentials')
const dfdLinks: Link[] = [
  { path: 'M 487 134 H 700', label: [595, 122, credentials] },
  { path: 'M 790 70 V 100', label: [868, 85, credentials] },
  { path: 'M 1059 134 H 880', label: [970, 122, credentials] },
  { path: 'M 736 168 V 222 H 384 V 360', label: [558, 211, l('Belirlenen kullanıcı (öğrenci işleri)', 'Identified user (registrar)')] },
  { path: 'M 766 168 V 285 H 698 V 360', label: [628, 273, l('Belirlenen kullanıcı (öğrenci)', 'Identified user (student)')] },
  { path: 'M 819 168 V 285 H 1045 V 360', label: [941, 273, l('Belirlenen kullanıcı (öğrenci)', 'Identified user (student)')] },
  { path: 'M 850 168 V 222 H 1374 V 360', label: [1121, 211, l('Belirlenen kullanıcı (danışman)', 'Identified user (advisor)')] },
  { path: 'M 160 383 H 300', label: [229, 372, l('Dönem açma', 'Open semester')] },
  { path: 'M 160 410 H 300', label: [229, 399, l('Ders tanımlama', 'Define course')] },
  { path: 'M 160 437 H 300', label: [229, 426, l('Kontenjan belirleme', 'Set seat limits')] },
  { path: 'M 470 410 H 610', label: [540, 398, l('Dönem bilgisi', 'Semester details')] },
  { path: 'M 390 456 V 613', label: [390, 535, l('Ders, kontenjan ve\nön koşul güncellemeleri', 'Course, seat limit and\nprerequisite updates')] },
  { path: 'M 476 640 H 655 V 456', label: [562, 587, l('Ders bilgisi, kontenjan\nve ön koşullar', 'Course details, seat\nlimits and prerequisites')] },
  { path: 'M 958 383 H 790', label: [874, 372, l('Seçilen dersler', 'Selected courses')] },
  { path: 'M 790 410 H 958', label: [874, 399, l('Uygun ders listesi', 'Eligible course list')] },
  { path: 'M 790 437 H 958', label: [874, 426, l('Uygunluk sonucu', 'Eligibility result')] },
  { path: 'M 1132 405 H 1320', label: [1226, 393, l('Onaya gönderilen dersler', 'Courses sent for approval')] },
  { path: 'M 982 456 V 505 H 798 V 582', label: [861, 494, l('Kayıt durumu bilgisi', 'Registration status')] },
  { path: 'M 880 582 V 551 H 1029 V 456', label: [947, 540, l('Ders seçimi', 'Course selection')] },
  { path: 'M 1075 456 V 613', label: [1075, 573, l('Geçici kayıt', 'Provisional record')] },
  { path: 'M 1458 323 V 360', label: [1497, 340, l('Onay / ret', 'Approval / rejection')] },
  { path: 'M 1350 456 V 555 H 1204 V 640 H 1164', label: [1252, 544, l('Öğrenci kayıt durumu güncelleme', 'Student registration status update')] },
  { path: 'M 1400 456 V 613', label: [1400, 589, l('Onay kayıtları', 'Approval records')] },
  { path: 'M 1468 456 V 628', label: [1473, 514, l('Onay sonucu', 'Approval result')] },
]

export function DataFlowDiagram({ lang, title }: DiagramProps) {
  return <Diagram width={1584} height={706} title={title}>
    <Links links={dfdLinks} lang={lang}/>
    {dfdActors.map(({ text, ...box }, index) => <Box key={index} {...box} kind="actor" text={text[lang]}/>)}
    {dfdProcesses.map(({ x, y, width, height, text }, index) => <g key={text.en}>
      <rect x={x} y={y} width={width} height={height} rx="9" className="diagram-node"/>
      <path className="diagram-divider" d={`M ${x} ${y + 23} h ${width}`}/>
      <Label x={x + 14} y={y + 12} text={String(index + 1)} className="diagram-identifier"/>
      <Label x={x + width / 2} y={y + (height + 23) / 2} text={text[lang]} className="diagram-node-label"/>
    </g>)}
    {dfdStores.map(({ x, y, width, text }) => <g key={text.en}>
      <rect x={x} y={y} width={width} height="54" rx="3" className="diagram-frame"/>
      <path className="diagram-divider" d={`M ${x + 24} ${y} v 54`}/>
      <Label x={x + 12} y={y + 27} text={lang === 'tr' ? 'V' : 'D'} className="diagram-identifier"/>
      <Label x={x + (width + 24) / 2} y={y + 27} text={text[lang]} className="diagram-node-label"/>
    </g>)}
  </Diagram>
}
