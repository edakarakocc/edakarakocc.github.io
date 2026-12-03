import { ArrowDown } from 'lucide-react'
import { filmRecommendationRun as run } from '../data/filmRecommendationRun'
import type { Language } from '../i18n/copy'
import './movie-recommendation.css'

const copy = {
  tr: {
    method: 'Öneri sistemi nasıl çalışır?',
    rated: 'puan',
    people: 'kullanıcı',
    films: 'film',
    input: 'Puan geçmişi ve film türleri',
    inputNote: 'Eğitim puanları kullanıcı–film matrisi hâline getirilir. Film türleri ikili göstergeler olarak kullanılır.',
    collaborative: 'Kullanıcı tabanlı',
    svd: 'SVD',
    content: 'İçerik tabanlı',
    hybrid: 'Hibrit',
    neighbor: (count: number) => 'Kosinüs benzerliğiyle en yakın ' + count + ' kullanıcıya bakar. Hedef filme verilen puanları, komşuların kendi ortalamalarına göre ağırlıklandırır.',
    factor: (count: number) => 'Genel ortalama ile kullanıcı ve film eğilimlerini ayırır. Kalan puan farklarını ' + count + ' gizli faktörle modeller.',
    genre: 'Eğitimdeki puanlarla ağırlıklandırılmış tür profili oluşturur. Film türleriyle profil arasındaki kosinüs benzerliğine göre puanı tahmin eder.',
    output: 'Ağırlıklı puan tahmini',
    outputNote: 'Her kullanıcı–film çifti için üç tahmin ağırlıklı ortalamayla birleştirilir. Sonuç 1–5 aralığında bir puandır.',
    sparsity: (value: string) => 'Tüm puan matrisindeki boş hücre oranı ' + value + '. Uygun komşu puanı bulunmadığında kullanıcı tabanlı yöntem, kullanıcının ortalama puanına döner.',
    results: 'Test sonuçları',
    split: (train: string, test: string) => 'Puanlar, sabit rastgele tohumla ' + train + ' eğitim ve ' + test + ' test kaydına ayrıldı. Dört model aynı test puanlarıyla değerlendirildi.',
    chart: 'Model başına RMSE',
    chartAlt: 'Dört modelin RMSE değerlerini sıfırdan başlayan ölçekte gösteren çubuk grafik. Değerler sonuç tablosunda yer alır.',
    metrics: 'Test kümesinde puan hatası',
    model: 'Model',
    findings: 'En düşük RMSE hibrit modelde, en düşük MAE ve MAPE ise SVD’de ölçüldü. RMSE, MAE ve MAPE puan tahmin hatasını ölçer. Daha düşük değer, gerçek puana daha yakın tahmin anlamına gelir.',
    example: 'Örnek film puanları',
    exampleNote: (user: number) => 'Test kümesinde ' + user + ' numaralı kullanıcıya ait filmlerden, hibrit modelin en yüksek puanı verdiği üçü aşağıda. Gerçek puanlar test kümesinden geliyor.',
    exampleTable: 'Hibrit tahmin ve gerçek puan',
    film: 'Film',
    predicted: 'Tahmin',
    actual: 'Gerçek',
  },
  en: {
    method: 'How the recommender works',
    rated: 'ratings',
    people: 'users',
    films: 'films',
    input: 'Rating history and film genres',
    inputNote: 'Training ratings form a user–item matrix. Film genres are represented as binary flags.',
    collaborative: 'User-based',
    svd: 'SVD',
    content: 'Content-based',
    hybrid: 'Hybrid',
    neighbor: (count: number) => 'Uses cosine similarity to find the ' + count + ' nearest users. Weights ratings for the target film using each neighbour’s deviation from their own average.',
    factor: (count: number) => 'Accounts for the global average and user and film biases. Models the remaining rating differences with ' + count + ' latent factors.',
    genre: 'Builds a genre profile weighted by training ratings. Uses cosine similarity between the profile and a film’s genre flags to estimate a rating.',
    output: 'Weighted rating prediction',
    outputNote: 'For each user–film pair, the three estimates are combined in a weighted average. The output is a rating on a 1–5 scale.',
    sparsity: (value: string) => value + ' of the full rating matrix is empty. When no eligible neighbour has rated a film, the user-based model falls back to the user’s average rating.',
    results: 'Test results',
    split: (train: string, test: string) => 'A fixed random seed split the ratings into ' + train + ' training and ' + test + ' test records. All four models were evaluated on the same test ratings.',
    chart: 'RMSE by model',
    chartAlt: 'Bar chart of RMSE for four models on a zero-based scale. The values are listed in the accompanying table.',
    metrics: 'Rating error on the test set',
    model: 'Model',
    findings: 'The hybrid model had the lowest RMSE, and SVD had the lowest MAE and MAPE. These metrics measure rating prediction error. Lower values indicate predictions closer to the observed ratings.',
    example: 'Example film ratings',
    exampleNote: (user: number) => 'These are the three highest hybrid predictions among the test films for user ' + user + '. The observed ratings come from the test set.',
    exampleTable: 'Hybrid prediction and observed rating',
    film: 'Film',
    predicted: 'Predicted',
    actual: 'Observed',
  },
} as const

const chartPath = '/assets/projects/evidence/film-tavsiye/'

export function MovieRecommendationDetails({ lang }: { lang: Language }) {
  const t = copy[lang]
  const number = new Intl.NumberFormat(lang)
  const percent = new Intl.NumberFormat(lang, { style: 'percent', maximumFractionDigits: 2 })
  const error = new Intl.NumberFormat(lang, { minimumFractionDigits: 4, maximumFractionDigits: 4 })
  const rating = new Intl.NumberFormat(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const inputs = [
    { name: t.collaborative, description: t.neighbor(run.neighbors) },
    { name: t.svd, description: t.factor(run.factors) },
    { name: t.content, description: t.genre },
  ]

  return <>
    <section className="detail-section movie-research-section">
      <h2 id="movie-method">{t.method}</h2>
      <dl className="movie-dataset">
        <div><dt>{t.rated}</dt><dd>{number.format(run.ratings)}</dd></div>
        <div><dt>{t.people}</dt><dd>{number.format(run.users)}</dd></div>
        <div><dt>{t.films}</dt><dd>{number.format(run.movies)}</dd></div>
      </dl>
      <figure className="movie-flow" aria-labelledby="movie-method">
        <div className="movie-flow-endpoint">
          <h3>{t.input}</h3>
          <p>{t.inputNote}</p>
        </div>
        <ArrowDown size={18} aria-hidden="true"/>
        <ul role="list">
          {inputs.map(({ name, description }, index) => <li key={name}>
            <h3>{name}</h3>
            <p>{description}</p>
            <strong>{percent.format(run.weights[index])}</strong>
          </li>)}
        </ul>
        <ArrowDown size={18} aria-hidden="true"/>
        <div className="movie-flow-endpoint">
          <h3>{t.output}</h3>
          <p>{t.outputNote}</p>
        </div>
      </figure>
      <p className="movie-note">{t.sparsity(percent.format(run.sparsity))}</p>
    </section>
    <section className="detail-section movie-research-section">
      <h2>{t.results}</h2>
      <p className="movie-note">{t.split(number.format(run.train), number.format(run.test))}</p>
      <div className="movie-comparison">
        <figure className="movie-rmse">
          <figcaption>{t.chart}</figcaption>
          <img className="movie-chart-light" src={chartPath + 'rmse-' + lang + '-light.webp'} alt={t.chartAlt} width="1120" height="616" loading="lazy"/>
          <img className="movie-chart-dark" src={chartPath + 'rmse-' + lang + '-dark.webp'} alt={t.chartAlt} width="1120" height="616" loading="lazy"/>
        </figure>
        <table className="movie-metrics">
          <caption>{t.metrics}</caption>
          <thead><tr><th scope="col">{t.model}</th><th scope="col">RMSE</th><th scope="col">MAE</th><th scope="col">MAPE</th></tr></thead>
          <tbody>
            {run.models.map(model => <tr key={model.id}>
              <th scope="row">{t[model.id]}</th>
              <td>{model.id === 'hybrid' ? <strong>{error.format(model.rmse)}</strong> : error.format(model.rmse)}</td>
              <td>{model.id === 'svd' ? <strong>{error.format(model.mae)}</strong> : error.format(model.mae)}</td>
              <td>{model.id === 'svd' ? <strong>{percent.format(model.mape / 100)}</strong> : percent.format(model.mape / 100)}</td>
            </tr>)}
          </tbody>
        </table>
      </div>
      <p className="movie-note">{t.findings}</p>
    </section>
    <section className="detail-section movie-research-section">
      <h2>{t.example}</h2>
      <p className="movie-note">{t.exampleNote(run.exampleUser)}</p>
      <table className="movie-metrics movie-examples">
        <caption>{t.exampleTable}</caption>
        <thead><tr><th scope="col">{t.film}</th><th scope="col">{t.predicted} / 5</th><th scope="col">{t.actual} / 5</th></tr></thead>
        <tbody>
          {run.examples.map(example => <tr key={example.movieId}>
            <th scope="row">{example.title}</th>
            <td>{rating.format(example.prediction)}</td>
            <td>{example.actual}</td>
          </tr>)}
        </tbody>
      </table>
    </section>
  </>
}
