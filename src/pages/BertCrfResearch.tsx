import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Language } from '../i18n/copy'
import './bert-crf-research.css'

const outputUrl = 'https://github.com/edakarakocc/BERT-CRFNamedEntityRecognition/tree/899b2ac8618b8b300f66b3a7d733f2f2909bda66/outputs'
const lossPath = '/assets/projects/evidence/bert-crf/'

// Full precision from outputs/bert_results.json and outputs/crf_results.json.
const models = [
  {
    name: 'BERT', style: 'baseline', loss: 'bert-training-loss.webp',
    validation: { precision: 0.942952460383653, recall: 0.9513631773813531, f1: 0.9471391471894111 },
    test: { precision: 0.9066852367688022, recall: 0.9220963172804533, f1: 0.9143258426966291 },
  },
  {
    name: 'BERT + CRF', style: 'hybrid', loss: 'bert-crf-training-loss.webp',
    validation: { precision: 0.9489148580968281, recall: 0.9565802760013463, f1: 0.952732148843446 },
    test: { precision: 0.9031358885017422, recall: 0.9178470254957507, f1: 0.9104320337197049 },
  },
] as const

const splits = ['validation', 'test'] as const
const tableGroups = [...splits, 'average'] as const
const metrics = ['precision', 'recall', 'f1'] as const
const axisStart = 90
const axisEnd = 96
const axisTicks = [axisStart, 92, 94, axisEnd] as const
const axisPosition = (score: number) => ((score - axisStart) / (axisEnd - axisStart) * 100) + '%'

const researchCopy = {
  tr: {
    why: 'BERT ve CRF neden birlikte kullanıldı?',
    motivation: 'BERT, her alt sözcüğün temsilini cümledeki bağlama göre oluşturur. BERT taban modeli her token için en yüksek skorlu etiketi bağımsız seçer. CRF, komşu etiketler arasındaki geçişleri öğrenir ve token skorlarıyla geçiş skorlarını birleştirerek Viterbi algoritmasıyla en olası etiket dizisini seçer. Amaç tutarsız BIO geçişlerini azaltmaktır. Bu uygulamada geçişler öğrenilir ve BIO kuralları katı kısıtlar olarak tanımlanmamıştır.',
    architecture: 'Model mimarisi',
    encoding: [
      ['CoNLL-2003', 'Cümleler ve kelime düzeyinde BIO etiketleri'],
      ['BERT tokenizer', 'Alt sözcüklere ayırma ve etiketleri hizalama'],
      ['bert-base-cased', 'Bağlamsal temsiller ve doğrusal etiket skorları'],
    ],
    baseline: ['Token bazında argmax', 'Her token için en yüksek skorlu etiket'],
    hybrid: ['CRF ve Viterbi', 'Geçiş skorlarıyla cümle için en olası etiket dizisi'],
    architectureCaption: 'İki model aynı önceden eğitilmiş ağırlıklardan ayrı ayrı eğitilir. CRF yolu, eğitimde token skorlarını ve öğrenilen geçişleri dizi düzeyinde birlikte değerlendirir.',
    results: 'Deneysel sonuçlar ve performans karşılaştırması',
    scoreTitle: 'Varlık düzeyinde F1',
    validation: 'Doğrulama',
    test: 'Test',
    average: 'Doğrulama ve test ortalaması',
    difference: 'yüzde puan',
    precision: 'Kesinlik',
    recall: 'Duyarlılık',
    f1: 'F1 skoru',
    data: 'Varlık düzeyinde metrikler',
    f1Summary: 'Doğrulama ve test farkı',
    generalization: 'CRF eklenince doğrulama F1’ı 0,56 yüzde puan arttı, test F1’ı 0,39 yüzde puan düştü. Hibrit modelin iki bölüm arasındaki 4,23 yüzde puanlık farkı olası bir aşırı uyum işareti. Nedeni belirlemek için ek deneyler gerekir.',
    classTitle: 'Sınıf bazında sonuçlar',
    classComparison: 'Test hata matrislerinde CRF ile doğru PER token sayısı 2.699’dan 2.707’ye çıkarken doğru ORG token sayısı 2.327’den 2.295’e düştü. Hata matrisleri BIO öneklerini birleştirerek token türlerini, tablodaki F1 skoru ise bütün varlıkları ölçüyor.',
    averageNote: 'Ortalama satırları, her metriğin doğrulama ve test değerlerinin aritmetik ortalamasını gösterir. CV’deki %91 → %93 artışı, aynı veri bölümü için bu deney kayıtlarından doğrulanamıyor.',
    training: 'Eğitim kaybı',
    trainingAlt: 'Optimizasyon adımlarına göre azalan eğitim kaybı eğrisi',
    trainingObjective: 'Kayıp fonksiyonları',
    trainingNote: 'İki modelin de eğitim kaybı adımlar ilerledikçe azaldı. BERT token düzeyinde çapraz entropi, BERT + CRF ise dizi düzeyinde negatif log-olabilirlik kullanıyor. Her eğri kendi kayıp fonksiyonu ve dikey ölçeği içinde okunmalı.',
    reproductionTitle: 'Tekrarlanabilirlik',
    reproducibility: 'Güncel depoda belirtilen TorchCRF API’si ile hibrit modeldeki çağrılar arasındaki uyumsuzluk, deneyin aynı kurulumla yeniden çalıştırılmasını sınırlıyor.',
    source: 'GitHub deney çıktıları',
  },
  en: {
    why: 'Why combine BERT and CRF?',
    motivation: 'BERT builds a contextual representation of each subword. The BERT baseline chooses the highest-scoring label for each token independently. CRF learns transitions between adjacent labels and combines token and transition scores to find the most likely label sequence using Viterbi decoding. The goal is to reduce inconsistent BIO transitions. This implementation learns transition scores without enforcing hard BIO constraints.',
    architecture: 'Model architecture',
    encoding: [
      ['CoNLL-2003', 'Sentences and word-level BIO labels'],
      ['BERT tokenizer', 'Subword tokenisation and label alignment'],
      ['bert-base-cased', 'Contextual representations and linear label scores'],
    ],
    baseline: ['Per-token argmax', 'Highest-scoring label for each token'],
    hybrid: ['CRF and Viterbi', 'Most likely label sequence using transition scores'],
    architectureCaption: 'The models are trained separately from the same pretrained weights. During training, the CRF branch scores tokens and learned transitions jointly across the sequence.',
    results: 'Experimental results and performance comparison',
    scoreTitle: 'Entity-level F1',
    validation: 'Validation',
    test: 'Test',
    average: 'Validation and test average',
    difference: 'percentage points',
    precision: 'Precision',
    recall: 'Recall',
    f1: 'F1 score',
    data: 'Entity-level metrics',
    f1Summary: 'Validation–test gap',
    generalization: 'Adding CRF raised validation F1 by 0.56 percentage points and lowered test F1 by 0.39 points. The hybrid’s 4.23-point gap between validation and test suggests possible overfitting. Further experiments are needed to determine its cause.',
    classTitle: 'Results by entity type',
    classComparison: 'In the test confusion matrices, adding CRF raised the number of correct PER tokens from 2,699 to 2,707 and lowered correct ORG tokens from 2,327 to 2,295. The matrices group BIO prefixes to count token types, while F1 in the table measures whole entities.',
    averageNote: 'The average rows report the arithmetic mean of the validation and test scores for each metric. These experiment records do not establish the CV’s 91% → 93% increase within a single split.',
    training: 'Training loss',
    trainingAlt: 'Training loss declining over optimisation steps',
    trainingObjective: 'Loss functions',
    trainingNote: 'Training loss decreased over the recorded steps for both models. BERT uses token-level cross-entropy, while BERT + CRF uses sequence-level negative log-likelihood. Each curve should be read against its own loss function and vertical scale.',
    reproductionTitle: 'Reproducibility',
    reproducibility: 'The TorchCRF API listed in the current repository differs from the calls in the hybrid model, which limits reproducibility with the documented setup.',
    source: 'GitHub experiment outputs',
  },
} as const

export function BertCrfResearch({ lang }: { lang: Language }) {
  const t = researchCopy[lang]
  const axisScore = new Intl.NumberFormat(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const metricScore = new Intl.NumberFormat(lang, { minimumFractionDigits: 4, maximumFractionDigits: 4 })
  const difference = new Intl.NumberFormat(lang, { signDisplay: 'always', minimumFractionDigits: 2, maximumFractionDigits: 2 })

  return <>
    <section className="detail-section detail-overview">
      <h2>{t.why}</h2>
      <div className="detail-prose"><p>{t.motivation}</p></div>
    </section>

    <section className="detail-section bert-visual-section">
      <h2 id="bert-architecture">{t.architecture}</h2>
      <figure className="bert-architecture" aria-labelledby="bert-architecture">
        <ol className="bert-encoding" role="list">
          {t.encoding.map(([label, description], index) => <li key={label}>
            {index > 0 && <span className="bert-encoding-arrow" aria-hidden="true">
              <ArrowDown size={16}/><ArrowRight size={16}/>
            </span>}
            <strong>{label}</strong>
            <span>{description}</span>
          </li>)}
        </ol>
        <div className="bert-branches">
          {models.map((model, index) => {
            const [method, description] = index === 0 ? t.baseline : t.hybrid
            return <div key={model.name} className={'bert-branch bert-' + model.style}>
              <ArrowDown size={18} aria-hidden="true"/>
              <div>
                <h3>{model.name}</h3>
                <p><strong>{method}</strong><br/>{description}</p>
              </div>
            </div>
          })}
        </div>
        <figcaption>{t.architectureCaption}</figcaption>
      </figure>
    </section>

    <section className="detail-section bert-visual-section">
      <h2>{t.results}</h2>
      <div className="bert-results">
        <figure className="bert-f1" aria-labelledby="bert-f1-title">
          <h3 id="bert-f1-title">{t.scoreTitle}</h3>
          <div className="bert-splits">
            {splits.map(split => <div className="bert-split" key={split}>
              <div className="bert-split-heading">
                <h4>{t[split]}</h4>
                <span className="bert-delta">{difference.format((models[1][split].f1 - models[0][split].f1) * 100)} {t.difference}</span>
              </div>
              {models.map(model => <div key={model.name} className={'bert-score bert-' + model.style}>
                <span>{model.name}</span>
                <div className="bert-track" aria-hidden="true">
                  <span style={{ left: axisPosition(model[split].f1 * 100) }}/>
                </div>
                <strong>{metricScore.format(model[split].f1)}</strong>
              </div>)}
              <div className="bert-axis" aria-hidden="true">
                {axisTicks.map(tick => <span key={tick} style={{ left: axisPosition(tick) }}>{axisScore.format(tick / 100)}</span>)}
              </div>
            </div>)}
          </div>
        </figure>
        <div className="bert-metric-results">
          <table className="bert-metrics" aria-describedby="bert-average-note">
            <caption>{t.data}</caption>
            <thead><tr>
              <th scope="col">Model</th>
              {metrics.map(metric => <th key={metric} scope="col">{t[metric]}</th>)}
            </tr></thead>
            {tableGroups.map(group => <tbody key={group}>
              <tr className="bert-table-group"><th scope="rowgroup" colSpan={4}>{t[group]}</th></tr>
              {models.map(model => <tr key={model.name}>
                <th scope="row">{model.name}</th>
                {metrics.map(metric => {
                  const score = group === 'average'
                    ? (model.validation[metric] + model.test[metric]) / 2
                    : model[group][metric]
                  return <td key={metric}>{metricScore.format(score)}</td>
                })}
              </tr>)}
            </tbody>)}
          </table>
          <p id="bert-average-note">{t.averageNote}</p>
        </div>
        <div className="bert-notes">
          <div><h4>{t.f1Summary}</h4><p>{t.generalization}</p></div>
          <div><h4>{t.classTitle}</h4><p>{t.classComparison}</p></div>
        </div>
        <div className="bert-training">
          <h3>{t.training}</h3>
          <div className="bert-loss-plots">
            {models.map(model => <figure key={model.name}>
              <figcaption>{model.name}</figcaption>
              <img src={lossPath + model.loss} width="800" height="500" alt={model.name + ' · ' + t.trainingAlt} loading="lazy"/>
            </figure>)}
          </div>
          <div className="bert-notes">
            <div><h4>{t.trainingObjective}</h4><p>{t.trainingNote}</p></div>
            <div><h4>{t.reproductionTitle}</h4><p>{t.reproducibility}</p></div>
          </div>
          <a className="detail-action bert-source" href={outputUrl}>{t.source} <ArrowUpRight size={16} aria-hidden="true"/></a>
        </div>
      </div>
    </section>
  </>
}
