import { Braces, Layers, Wrench, Sparkles } from 'lucide-react'
import type { Language } from '../i18n/copy'
import { skillsCopy } from '../i18n/skills'
import { PageHeader } from './PageHeader'
import './skills.css'

const groups = [
  { id: 'languages', icon: Braces, skills: ['C', 'C++', 'C#', 'Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { id: 'frameworks', icon: Layers, skills: ['React Native', 'PostgreSQL'] },
  { id: 'development', icon: Wrench, skills: ['Git', 'GitHub', 'Visual Studio Code', 'Xcode', 'Figma', 'Blender', 'Unity', 'Canva', 'Microsoft Word', 'DBeaver', 'Wireshark'] },
  { id: 'ai', icon: Sparkles, skills: ['OpenAI Codex', 'Google Antigravity', 'GitHub Copilot', 'Gemini', 'Claude'] },
] as const

function SkillCategory({ group, number, title }: { group: typeof groups[number]; number: number; title: string }) {
  const Icon = group.icon
  return <section className="skill-card accent-card" data-category={group.id} aria-labelledby={group.id}>
    <div className="skill-marker" aria-hidden="true">
      <Icon className="accent-card-icon" size={22}/>
      <span>{String(number).padStart(2, '0')}</span>
    </div>
    <h2 id={group.id}>{title}</h2>
    <ul>{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
  </section>
}

export function Skills({ lang }: { lang: Language }) {
  const t = skillsCopy[lang]
  return <article className="fh-content skills-page">
    <div className="listing-inner skills-inner">
      <PageHeader label={t.label} title={t.title} description={t.intro}/>
      <div className="skills-grid">
        {groups.map((group, i) => <SkillCategory key={group.id} group={group} number={i + 1} title={t.categories[group.id]}/>)}
      </div>
    </div>
  </article>
}
