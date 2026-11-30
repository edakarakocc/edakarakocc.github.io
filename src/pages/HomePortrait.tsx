import { MapPin } from 'lucide-react'
import { copy, type Language } from '../i18n/copy'
import './home-portrait.css'

export function HomePortrait({ lang }: { lang: Language }) {
  return <div className="fh-art hp-scene">
    <div className="hp-arch">
      <img src="/assets/profile/eda-karakoc-portrait.png" alt={copy[lang].portrait} width="1254" height="1254" fetchPriority="high"/>
    </div>
    <span className="hp-location"><MapPin aria-hidden="true"/>{copy[lang].location}</span>
  </div>
}
