import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { copy, type Language } from '../i18n/copy'
import { PageHeader } from './PageHeader'
import './contact.css'

export function Contact({ lang }: { lang: Language }) {
  const t = copy[lang]
  const cards = [
    { id: 'email', icon: Mail, title: t.email, value: profile.email, hint: t.emailAction, href: 'mailto:' + profile.email },
    { id: 'linkedin', icon: Linkedin, title: 'LinkedIn', value: profile.name, hint: t.linkedinAction, href: profile.linkedin },
    { id: 'github', icon: Github, title: 'GitHub', value: new URL(profile.github).pathname.slice(1), hint: t.githubAction, href: profile.github },
  ]

  return <article className="fh-content contact-page" aria-labelledby="contact-title">
    <div className="contact-inner">
      <PageHeader label={t.contact} title={t.contact} description={t.contactIntro} titleId="contact-title"/>
      <ul className="contact-cards">
        {cards.map(({ id, icon: Icon, title, value, hint, href }) => <li key={id}>
          <a className="contact-card accent-card" data-channel={id} href={href}
            target={id === 'email' ? undefined : '_blank'} rel={id === 'email' ? undefined : 'noopener noreferrer'}>
            <span className="contact-icon accent-card-icon"><Icon size={26} aria-hidden="true"/></span>
            <span className="contact-copy">
              <strong>{title}</strong>
              <span>{value}</span>
              <span className="contact-action">{hint} <ArrowUpRight size={14} aria-hidden="true"/></span>
            </span>
          </a>
        </li>)}
      </ul>
    </div>
  </article>
}
