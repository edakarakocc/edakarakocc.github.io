import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { copy, type Language } from '../i18n/copy'
import { PageHeader } from './PageHeader'
import './contact.css'

export function Contact({ lang }: { lang: Language }) {
  const t = copy[lang]
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const profiles = [
    { icon: Linkedin, title: 'LinkedIn', value: profile.name, hint: t.linkedinAction, href: profile.linkedin },
    { icon: Github, title: 'GitHub', value: new URL(profile.github).pathname.slice(1), hint: t.githubAction, href: profile.github },
  ]

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  return <article className="fh-content contact-page" aria-labelledby="contact-title">
    <div className="contact-inner">
      <PageHeader showProfileName label={t.contact} title={t.contact} description={t.contactIntro} titleId="contact-title"/>
      <div className="contact-channels">
        <div className="contact-email">
          <h2><Mail size={18} aria-hidden="true"/>{t.email}</h2>
          <a className="contact-address" href={'mailto:' + profile.email} title={t.emailAction}>
            <span>{profile.email}</span><ArrowUpRight size={18} aria-hidden="true"/>
          </a>
          <button type="button" className="contact-copy-button" onClick={copyAddress}>
            {copyStatus === 'copied' ? <Check size={16} aria-hidden="true"/> : <Copy size={16} aria-hidden="true"/>}
            {t.copyEmail}
          </button>
          <p className="contact-copy-status" role="status">
            {copyStatus === 'copied' ? t.emailCopied : copyStatus === 'error' ? t.emailCopyError : ''}
          </p>
        </div>
        <ul className="contact-profiles">
          {profiles.map(({ icon: Icon, title, value, hint, href }) => <li key={title}>
            <a href={href} title={hint} target="_blank" rel="noopener noreferrer">
              <Icon size={18} aria-hidden="true"/>
              <span><strong>{title}</strong><span>{value}</span></span>
              <ArrowUpRight className="contact-profile-arrow" size={16} aria-hidden="true"/>
            </a>
          </li>)}
        </ul>
      </div>
    </div>
  </article>
}
