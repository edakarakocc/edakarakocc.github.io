import { profile } from '../data/profile'
import './page-header.css'

export function PageHeader({ label, title, description, titleId, showProfileName }: {
  label: string
  title: string
  description: string | readonly string[]
  titleId?: string
  showProfileName?: boolean
}) {
  const paragraphs = typeof description === 'string' ? [description] : description

  return <div className="page-heading">
    <span className={showProfileName ? 'page-section-label' : undefined}>
      {showProfileName && <span><a href="/">{profile.name}</a> / </span>}{label}
    </span>
    <h1 id={titleId}>{title}</h1>
    {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
  </div>
}
