import { ArrowDown, ArrowRight } from 'lucide-react'
import { hvacScenarioRun } from '../data/hvacScenarioRun'
import type { Language } from '../i18n/copy'
import './hvac-simulation.css'

const copy = {
  tr: {
    architecture: 'Sistem mimarisi ve yöntem',
    flow: [
      ['Sentetik girdiler', 'Doluluk, vardiya ve baret durumu, sıcaklık, nem, CO₂, PM2.5, VOC ve nabız'],
      ['Denetleyici', 'Ortam ortalamaları, bulanık çıkarım, dinamik havalandırma eşiği ve güvenlik kuralları'],
      ['Simülasyon çıktıları', 'Havalandırma seviyesi, sıcaklık hedefi, etkin bölgeler ve uyarılar'],
    ],
    controlTitle: 'Havalandırma ve bölge seçimi',
    control: 'Üçgensel üyelik fonksiyonları ve bulanık kurallar, doluluk oranı ile ölçüm ortalamalarından 0–100 arasında bir karar seviyesi üretir. Seviye dinamik eşiği karşılayınca model Üretim, Montaj, Depo ve Paketleme bölgelerini doluluk ve hava kalitesi puanlarına göre önceliklendirir. Bölge değerleri, fabrika genelindeki sentetik ölçümlerden katsayı ve farklarla türetilir.',
    safetyTitle: 'Baret uyarıları',
    safety: 'Vücut sıcaklığı verisi varken nabız eksikse simülasyon baret arızası uyarısı verir. Vardiyadaki bir çalışan üç ardışık ölçümde etkin baret listesinde yoksa ayrı bir uyarı üretilir. Streamlit paneli uyarıları ve ölçüm geçmişini gösterir.',
    proposal: 'TÜBİTAK 2209-A araştırma önerisi',
    proposalScope: 'Ekip, TÜBİTAK 2209-A için bir araştırma önerisi hazırladı. Çalışma başvuru öncesi hazırlık aşamasında kaldı. Öneride ESP32 ve MQTT ile fiziksel baret sensörlerinden veri toplama, YOLOv8 ve OpenCV ile kişi sayımı ve baret tespiti, ayrıca fiziksel HVAC kontrolü tasarlandı.',
    proposalValidation: 'Öneride sistem çıktılarının referans HVAC senaryoları ve manuel kontrol verileriyle karşılaştırılması planlandı. Aşağıdaki deneyler, sentetik girdiler üzerinden denetleyicinin kararlarını gösterir.',
    results: 'Deneysel sonuçlar',
    introduction: 'Aynı denetleyicide dört kontrollü girdi kombinasyonu çalıştırıldı. Fabrika kapasitesi ve CO₂ ile doluluk dışındaki ölçümler tüm örneklerde sabit tutuldu.',
    fixedInputs: (ambient: string, body: string, humidity: string, particulate: string, voc: string) =>
      'Sabit girdiler · Ortam ' + ambient + ' °C, vücut ' + body + ' °C, nem ' + humidity + ', PM2.5 ' + particulate + ' ve VOC ' + voc + '.',
    level: 'Havalandırma karar seviyesi',
    cases: { empty: 'Boş alan', reference: 'Referans', elevatedCO2: 'Yüksek CO₂', highOccupancy: 'Yüksek CO₂ ve doluluk' },
    table: 'Girdiler ve denetleyici çıktıları',
    scenario: 'Senaryo',
    output: 'Seviye',
    active: 'Etkin bölge',
    setpoint: 'Hedef °C',
    finding: 'Doluluk 10 kişide sabitken CO₂ 800’den 1.650 ppm’e çıktığında karar seviyesi %50’den %63’e yükseldi ve üç bölge etkinleşti. CO₂ aynı kalıp doluluk 18 kişiye çıktığında seviye %92’ye ulaştı ve dört bölge etkinleşti.',
    limits: 'Seviye, modelin kontrol skorudur. Paneldeki enerji kullanımı tablosu bölge etkinleştirme adımlarını sayar. Enerji tüketimi ve tasarruf hesabı için fiziksel ölçüm veya ayrı bir güç modeli gerekir.',
  },
  en: {
    architecture: 'System architecture and method',
    flow: [
      ['Synthetic inputs', 'Occupancy, shift and helmet status, temperature, humidity, CO₂, PM2.5, VOC and pulse'],
      ['Controller', 'Environmental averages, fuzzy inference, a dynamic ventilation threshold and safety rules'],
      ['Simulation outputs', 'Ventilation level, temperature setpoint, active zones and alerts'],
    ],
    controlTitle: 'Ventilation and zone selection',
    control: 'Triangular membership functions and fuzzy rules use occupancy and average readings to produce a control score from 0 to 100. When it reaches a dynamic threshold, the model prioritises Production, Assembly, Storage and Packaging by occupancy and air quality. Zone readings are derived from factory-wide synthetic measurements using factors and offsets.',
    safetyTitle: 'Helmet alerts',
    safety: 'A simulated helmet fault is flagged when body temperature is available and pulse is missing. A separate alert is raised when a worker on shift is absent from the active helmet list for three consecutive measurements. Streamlit displays alerts and measurement history.',
    proposal: 'TÜBİTAK 2209-A research proposal',
    proposalScope: 'The team prepared a TÜBİTAK 2209-A research proposal, which remained at the pre-submission stage. It outlined physical helmet sensors using ESP32 and MQTT, worker counting and helmet detection using YOLOv8 and OpenCV, and physical HVAC control.',
    proposalValidation: 'The proposed evaluation would compare system outputs with reference HVAC scenarios and manual control data. The experiments below show the controller’s decisions for synthetic inputs.',
    results: 'Simulation results',
    introduction: 'Four controlled input combinations were run through the same controller. Factory capacity and readings other than CO₂ and occupancy were held constant across the cases.',
    fixedInputs: (ambient: string, body: string, humidity: string, particulate: string, voc: string) =>
      'Fixed inputs · Ambient temperature ' + ambient + ' °C, body temperature ' + body + ' °C, humidity ' + humidity + ', PM2.5 ' + particulate + ' and VOC ' + voc + '.',
    level: 'Ventilation control score',
    cases: { empty: 'Empty space', reference: 'Reference case', elevatedCO2: 'Elevated CO₂', highOccupancy: 'Elevated CO₂ and occupancy' },
    table: 'Inputs and controller outputs',
    scenario: 'Scenario',
    output: 'Level',
    active: 'Active zones',
    setpoint: 'Target °C',
    finding: 'With occupancy fixed at 10, raising CO₂ from 800 to 1,650 ppm increased the control score from 50% to 63% and activated three zones. At the same CO₂ level, raising occupancy to 18 produced a score of 92% and activated all four zones.',
    limits: 'The level is a model control score. The dashboard’s energy usage table counts cycles with active ventilation in each zone. Estimating energy use and savings requires physical measurements or a separate power model.',
  },
} as const

export function HvacSimulationDetails({ lang }: { lang: Language }) {
  const t = copy[lang]
  const number = new Intl.NumberFormat(lang)
  const temperature = new Intl.NumberFormat(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  const percent = new Intl.NumberFormat(lang, { style: 'percent' })
  const run = hvacScenarioRun

  return <>
    <section className="detail-section hvac-section">
      <h2>{t.architecture}</h2>
      <ol className="hvac-flow" role="list">
        {t.flow.map(([name, description], index) => <li key={name}>
          {index > 0 && <span className="hvac-flow-arrow" aria-hidden="true"><ArrowRight size={16}/><ArrowDown size={16}/></span>}
          <h3>{name}</h3>
          <p>{description}</p>
        </li>)}
      </ol>
      <div className="hvac-notes">
        <div><h3>{t.controlTitle}</h3><p>{t.control}</p></div>
        <div><h3>{t.safetyTitle}</h3><p>{t.safety}</p></div>
      </div>
    </section>
    <section className="detail-section detail-overview">
      <h2>{t.proposal}</h2>
      <div className="detail-prose"><p>{t.proposalScope}</p><p>{t.proposalValidation}</p></div>
    </section>
    <section className="detail-section hvac-section">
      <h2>{t.results}</h2>
      <div className="hvac-result-intro">
        <p>{t.introduction}</p>
        <p>{t.fixedInputs(number.format(run.ambientTemp), number.format(run.bodyTemp), percent.format(run.humidity / 100), number.format(run.pm25), number.format(run.voc))}</p>
      </div>
      <figure className="hvac-chart">
        <figcaption>{t.level}</figcaption>
        <ul role="list">
          {run.rows.map(row => <li key={row.scenario}>
            <span>{t.cases[row.scenario]}</span>
            <span className={row.ventilationNeeded ? 'hvac-bar hvac-bar-active' : 'hvac-bar'} aria-hidden="true">
              <span style={{ width: row.ventilationLevel + '%' }}/>
            </span>
            <strong>{percent.format(row.ventilationLevel / 100)}</strong>
          </li>)}
        </ul>
      </figure>
      <table className="hvac-metrics">
        <caption>{t.table}</caption>
        <thead><tr>
          <th scope="col">{t.scenario}</th><th scope="col">{t.output}</th><th scope="col">{t.active}</th><th scope="col">{t.setpoint}</th>
        </tr></thead>
        <tbody>{run.rows.map(row => <tr key={row.scenario}>
          <th scope="row">
            {t.cases[row.scenario]}
            <span>{row.occupancy}/{run.capacity} · CO₂ {number.format(row.co2)} ppm</span>
          </th>
          <td>{percent.format(row.ventilationLevel / 100)}</td>
          <td>{row.activeZones}/4</td>
          <td>{temperature.format(row.temperatureSetpoint)}</td>
        </tr>)}</tbody>
      </table>
      <div className="hvac-notes">
        <p>{t.finding}</p>
        <p>{t.limits}</p>
      </div>
    </section>
  </>
}
