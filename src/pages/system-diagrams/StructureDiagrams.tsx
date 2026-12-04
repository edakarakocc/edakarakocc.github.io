import { bilingual as l, type Localized } from '../../data/projects'
import { Actor, actors, Diagram, Label, Links, type DiagramProps, type Link } from './Diagram'

const includes = l('«içerir»', '«include»')
const extendsUseCase = l('«genişletir»', '«extend»')
const useCaseLinks: Link[] = [
  { path: 'M 92 328 H 124 V 101 H 407', end: 'none' },
  { path: 'M 944 256 H 919 V 101 H 643', end: 'none' },
  { path: 'M 976 550 H 1010 V 62 H 525 V 77', end: 'none' },
  { path: 'M 92 328 L 251 246', end: 'none' },
  { path: 'M 92 328 L 251 378', end: 'none' },
  { path: 'M 92 328 L 251 510', end: 'none' },
  { path: 'M 944 256 L 801 228', end: 'none' },
  { path: 'M 944 256 L 801 361', end: 'none' },
  { path: 'M 944 550 L 801 452', end: 'none' },
  { path: 'M 944 550 L 801 526', end: 'none' },
  { path: 'M 944 550 L 801 600', end: 'none' },
  { path: 'M 358 352 V 272', label: [358, 318, includes], end: 'open', dashed: true },
  { path: 'M 457 500 H 513 V 246 H 466', label: [513, 316, includes], end: 'open', dashed: true },
  { path: 'M 693 335 V 254', label: [693, 300, includes], end: 'open', dashed: true },
  { path: 'M 585 361 H 553 V 510 H 466', label: [552, 413, extendsUseCase], end: 'open', dashed: true },
]

const useCases = [
  { x: 525, y: 101, radius: 118, text: l('Giriş yapma', 'Sign in') },
  { x: 358, y: 246, radius: 107, text: l('Ders listesini\ngörüntüleme', 'View course list') },
  { x: 358, y: 378, radius: 107, text: l('Ders seçimi', 'Select courses') },
  { x: 358, y: 510, radius: 107, text: l('Ders kaydı', 'Register for courses') },
  { x: 693, y: 228, radius: 108, text: l('Seçili ders listesini\ngörüntüleme', 'View selected\ncourse list') },
  { x: 693, y: 361, radius: 108, text: l('Ders onayı', 'Course approval') },
  { x: 693, y: 452, radius: 108, text: l('Dönem planlama', 'Plan semester') },
  { x: 693, y: 526, radius: 108, text: l('Ders tanımlama', 'Define courses') },
  { x: 693, y: 600, radius: 108, text: l('Kontenjan belirleme', 'Set seat limits') },
]

export function UseCaseDiagram({ lang, title }: DiagramProps) {
  return <Diagram width={1040} height={662} title={title}>
    <rect x="181" y="22" width="671" height="618" rx="10" className="diagram-frame"/>
    <Label x={204} y={45} anchor="start" className="diagram-node-label" text={actors.system[lang]}/>
    <Links lang={lang} links={useCaseLinks}/>
    <Actor x={76} y={331} text={actors.student[lang]}/>
    <Actor x={960} y={259} text={actors.advisor[lang]}/>
    <Actor x={960} y={553} text={actors.registrar[lang]}/>
    {useCases.map(({ x, y, radius, text }) => <g key={text.en}>
      <ellipse cx={x} cy={y} rx={radius} ry="26" className="diagram-node"/>
      <Label x={x} y={y} text={text[lang]} className="diagram-node-label"/>
    </g>)}
  </Diagram>
}

const classes = [
  {
    x: 454, y: 22, width: 344, name: l('Kullanıcı', 'User'),
    attributes: [
      l('kullanıcıKimliği: tamsayı', 'userId: integer'),
      l('kullanıcıAdı: metin', 'username: string'),
      l('şifre: metin', 'password: string'),
    ],
    methods: [
      l('girişYap(kullanıcıAdı, şifre): mantıksal', 'signIn(username, password): boolean'),
      l('çıkışYap(): değer döndürmez', 'signOut(): void'),
    ],
  },
  {
    x: 24, y: 259, width: 370, name: actors.registrar,
    attributes: [l('personelKimliği: tamsayı', 'staffId: integer'), l('çalışmaAlanı: metin', 'workArea: string')],
    methods: [
      l('dönemPlanla()', 'planSemester()'),
      l('dersTanımla(ders: Ders): değer döndürmez', 'defineCourse(course: Course): void'),
      l('kontenjanBelirle(dersKimliği): tamsayı', 'setSeatLimit(courseId): integer'),
    ],
  },
  {
    x: 454, y: 259, width: 344, name: actors.student,
    attributes: [l('öğrenciKimliği: tamsayı', 'studentId: integer')],
    methods: [
      l('dersSeç(dersKimliği)', 'selectCourse(courseId)'),
      l('dersBilgileriniGörüntüle(dersKimliği)', 'viewCourseDetails(courseId)'),
      l('dersKaydıGörüntüle()', 'viewRegistration()'),
    ],
  },
  {
    x: 858, y: 259, width: 368, name: actors.advisor,
    attributes: [
      l('danışmanKimliği: tamsayı', 'advisorId: integer'),
      l('bağlıÖğrenciSayısı: tamsayı', 'adviseeCount: integer'),
      l('bölüm: metin', 'department: string'),
    ],
    methods: [
      l('dersListesiniGörüntüle(dersKimliği, öğrenciKimliği)', 'viewCourseList(courseId, studentId)'),
      l('dersOnayı()', 'courseApproval()'),
    ],
  },
  {
    x: 454, y: 503, width: 344, name: l('Ders seçimi', 'Course selection'),
    attributes: [l('kayıtKimliği: tamsayı', 'registrationId: integer'), l('kredi: tamsayı', 'credits: integer')],
    methods: [
      l('durumGüncelle(yeniDurum: metin): dönüş yok', 'updateStatus(newStatus: string): void'),
      l('onayBekliyorMu(): mantıksal', 'isPendingApproval(): boolean'),
    ],
  },
  {
    x: 858, y: 503, width: 250, name: l('Ders', 'Course'),
    attributes: [
      l('dersKimliği: tamsayı', 'courseId: integer'),
      l('dersAdı: metin', 'courseName: string'),
      l('öğrenciSayısı: tamsayı', 'studentCount: integer'),
      l('dersİçeriği: metin', 'courseContent: string'),
    ],
    methods: [],
  },
]

const classLinks: Link[] = [
  { path: 'M 209 259 V 219 H 485 V 192', end: 'triangle' },
  { path: 'M 626 259 V 192', end: 'triangle' },
  { path: 'M 1042 259 V 219 H 765 V 192', end: 'triangle' },
  { path: 'M 798 333 H 858', end: 'none' },
  { path: 'M 626 407 V 503', end: 'none' },
  { path: 'M 798 575 H 858', end: 'none' },
]

export function ClassDiagram({ lang, title }: DiagramProps) {
  return <Diagram width={1250} height={662} title={title}>
    <Links lang={lang} links={classLinks}/>
    <Label x={808} y={321} text="*"/><Label x={847} y={347} text="1"/>
    <Label x={613} y={421} text="1"/><Label x={613} y={491} text="*"/>
    <Label x={808} y={563} text="*"/><Label x={847} y={589} text="1"/>
    {classes.map(({ x, y, width, name, attributes, methods }) => {
      const attributeHeight = 12 + attributes.length * 22
      const methodsHeight = methods.length ? 12 + methods.length * 22 : 0
      return <g key={name.en}>
        <rect x={x} y={y} width={width} height={36 + attributeHeight + methodsHeight} rx="6" className="diagram-frame"/>
        <rect x={x} y={y} width={width} height="36" rx="6" className="diagram-class-header"/>
        <Label x={x + width / 2} y={y + 18} className="diagram-node-label" text={name[lang]}/>
        <path className="diagram-divider" d={`M ${x} ${y + 36} h ${width}`}/>
        {attributes.map((attribute, index) => <Label key={attribute.en} x={x + 12} y={y + 53 + 22 * index}
          anchor="start" text={'+' + attribute[lang]}/>)}
        {methods.length > 0 && <>
          <path className="diagram-divider" d={`M ${x} ${y + 36 + attributeHeight} h ${width}`}/>
          {methods.map((method, index) => <Label key={method.en} x={x + 12} y={y + 53 + attributeHeight + 22 * index}
            anchor="start" text={'+' + method[lang]}/>)}
        </>}
      </g>
    })}
  </Diagram>
}
