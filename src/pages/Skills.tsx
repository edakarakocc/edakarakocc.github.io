import { useState } from 'react'
import { ArrowUpRight, Braces, Cpu, Layers, Wrench, Sparkles } from 'lucide-react'
import type { Language } from '../i18n/copy'
import { skillsCopy } from '../i18n/skills'
import { PageHeader } from './PageHeader'
import './skills.css'

const groups = [
  { id: 'languages', icon: Braces, skills: ['C', 'C++', 'C#', 'Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { id: 'frameworks', icon: Layers, skills: ['React Native', 'PostgreSQL', 'FastAPI'] },
  { id: 'embedded', icon: Cpu, skills: ['8086 Assembly', '8051 Assembly', 'Arduino'] },
  { id: 'development', icon: Wrench, skills: ['Git', 'GitHub', 'Visual Studio Code', 'Xcode', 'Figma', 'Blender', 'Unity', 'Canva', 'DBeaver', 'Wireshark'] },
  { id: 'ai', icon: Sparkles, skills: ['OpenAI Codex', 'Google Antigravity', 'GitHub Copilot', 'Gemini', 'Claude'] },
] as const

const logos: Record<string, string> = {
  C: 'c', 'C++': 'cplusplus', 'C#': 'csharp', Python: 'python', JavaScript: 'javascript',
  TypeScript: 'typescript', HTML: 'html5', CSS: 'css3', 'React Native': 'react',
  PostgreSQL: 'postgresql', Git: 'git', GitHub: 'github', 'Visual Studio Code': 'vscode',
  Xcode: 'xcode', Figma: 'figma', Blender: 'blender', Unity: 'unity', Canva: 'canva', DBeaver: 'dbeaver', Wireshark: 'wireshark',
  'OpenAI Codex': 'codex', 'Google Antigravity': 'antigravity', 'GitHub Copilot': 'copilot',
  Gemini: 'gemini', Claude: 'claude', FastAPI: 'fastapi', Arduino: 'arduino',
}

const branches = {
  languages: 'M95 74 H163 L255 145',
  frameworks: 'M505 74 H439 L345 145',
  embedded: 'M300 215 V277',
  development: 'M95 239 H162 L259 171',
  ai: 'M505 239 H440 L341 171',
}

function TechMap({ selected, select, lang }: { selected: number; select: (index: number) => void; lang: Language }) {
  const t = skillsCopy[lang]
  return <div className="skills-map" role="group" aria-label={t.map}>
    <svg viewBox="0 0 600 340" className="skills-circuit" aria-hidden="true">
      <g className="circuit-guide" fill="none">
        <path d="M20 125h60l30 24h58m264 0h58l30-24h60M25 193h103l32-24m280 0 32 24h103M235 34h65l25 16h40M235 294h-40l-25 18h-45m240-18h40l25 18h45"/>
        <path d="M177 156 300 82 423 156 300 230Z M204 156 300 99 396 156 300 213Z"/>
        <path d="M300 50v32m0 148v16" strokeDasharray="2 5"/>
      </g>
      <g className="circuit-branches" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {groups.map(({ id }, i) => <path key={id} d={branches[id]} className={i === selected ? 'live' : ''}/>)}
      </g>
      <path className="circuit-base" d="M218 175 300 126 382 175 300 224Z"/>
      {[26,13,0].map((offset, i) => <g key={offset} transform={'translate(0 '+offset+')'}>
        <path d="m220 143 80 47v8l-80-47Z" fill="var(--navy)"/>
        <path d="m380 143-80 47v8l80-47Z" fill="var(--blue-deep)"/>
        <path d="M220 143 300 96 380 143 300 190Z" fill={i === 2 ? 'var(--frame-deep)' : 'var(--frame-blue)'} stroke="var(--blue-light)"/>
      </g>)}
      <path d="M238 143 300 107 362 143 300 179Z" fill="none" stroke="var(--blue-light)" opacity=".65"/>
      <g transform="matrix(1 .59 -1 .59 300 143)" fill="none" stroke="var(--ice)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="-29" y="-29" width="58" height="58" rx="5" opacity=".27"/>
        <path d="m-11-8-8 8 8 8 M11-8l8 8-8 8 M5-12-5 12"/>
      </g>
    </svg>
    {groups.map(({id, icon: Icon}, i) => <button key={id} type="button" className={'map-node node-'+id}
      aria-label={t.categories[id]} aria-pressed={selected === i} aria-controls="skills-detail" onClick={() => select(i)}>
      <Icon size={19} aria-hidden="true"/><span>{t.nodes[id]}</span>
    </button>)}
  </div>
}

export function Skills({ lang }: { lang: Language }) {
  const t = skillsCopy[lang]
  const [selected, select] = useState(0)
  const group = groups[selected]
  return <article className="fh-content skills-page">
    <div className="listing-inner skills-inner">
      <div className="skills-hero">
        <PageHeader showProfileName label={t.label} title={t.title} description={t.intro}/>
        <TechMap selected={selected} select={select} lang={lang}/>
      </div>
      <div className="skills-index">
        <div className="skills-menu" role="group" aria-label={t.categoriesLabel}>
          {groups.map(({id}, i) => <button key={id} type="button" aria-pressed={selected === i}
            aria-controls="skills-detail" onClick={() => select(i)}>
            {t.categories[id]}<ArrowUpRight size={18} aria-hidden="true"/>
          </button>)}
        </div>
        <section className="skills-detail" id="skills-detail" aria-labelledby="skills-current">
          <div key={group.id} className="skills-selection">
            <h2 id="skills-current">{t.categories[group.id]}</h2>
            <ul>{group.skills.map(name => <li key={name}>
              <span className="skill-mark" aria-hidden="true">
                {logos[name] ? <img src={'/assets/skills/logos/'+logos[name]+'.svg'} alt="" width="24" height="24"/> : <Cpu size={20}/>}
              </span>
              <span>{name}</span>
            </li>)}</ul>
          </div>
        </section>
      </div>
    </div>
  </article>
}
