import { useId } from 'react'
import { MapPin } from 'lucide-react'
import { copy, type Language } from '../i18n/copy'
import './home-portrait.css'

function TerminalMark() {
  return <svg className="hp-terminal" viewBox="0 0 108 108" aria-hidden="true">
    <g transform="rotate(-13 54 54)">
      <rect x="18" y="24" width="65" height="65" rx="8" fill="#ae9ae9"/>
      <rect x="14" y="18" width="65" height="65" rx="8" fill="#18233e"/>
      <path d="m29 38 12 10-12 9m18 4h14" fill="none" stroke="#82f1c8" strokeLinecap="round" strokeLinejoin="round" style={{strokeWidth:5}}/>
    </g>
  </svg>
}

function OpenToWorkBadge({ label }: { label: string }) {
  const ring = useId()
  return <svg className="hp-badge" viewBox="0 0 94 94" role="img" aria-label={label}>
    <circle cx="47" cy="47" r="47" fill="#13743e"/>
    <circle cx="47" cy="47" r="22" fill="none" stroke="#76ae80" strokeWidth=".8"/>
    <defs><path id={ring} d="M 14 47 a 33 33 0 1 1 66 0 a 33 33 0 1 1 -66 0"/></defs>
    <text fill="#fff" fontSize="8.8" fontWeight="500" letterSpacing=".8">
      <textPath href={'#'+ring} textLength="204" lengthAdjust="spacing">#OPENTOWORK · #OPENTOWORK · </textPath>
    </text>
    <path d="m39 55 16-16m-13 0h13v13" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" style={{strokeWidth:2.5}}/>
  </svg>
}

function CubeMark() {
  return <svg className="hp-cube" viewBox="0 0 88 88" aria-hidden="true">
    <path d="m12 31 32-19 33 19-33 19z" fill="#ab8de8"/>
    <path d="m12 31 32 19v37L12 68z" fill="#6544b2"/>
    <path d="m44 50 33-19v37L44 87z" fill="#d8c8f5"/>
    <path d="M28 43q1 9 11 13-8-1-7 8-4-9-12-13 8 1 8-8" fill="#8df4ce"/>
  </svg>
}

export function HomePortrait({ lang }: { lang: Language }) {
  return <div className="fh-art hp-scene">
    <div className="hp-arch">
      <img src="/assets/profile/eda-karakoc-portrait.png" alt={copy[lang].portrait} width="1254" height="1254" fetchPriority="high"/>
    </div>
    <TerminalMark/>
    <OpenToWorkBadge label={lang === 'tr' ? 'Çalışma fırsatlarına açık' : 'Open to work'}/>
    <CubeMark/>
    <span className="hp-location"><MapPin aria-hidden="true"/>{copy[lang].location}</span>
  </div>
}
