import './page-header.css'

export function PageHeader({ label, title, description, titleId }: {
  label: string
  title: string
  description: string | readonly string[]
  titleId?: string
}) {
  const paragraphs = typeof description === 'string' ? [description] : description

  return <div className="page-heading">
    <span>{label}</span>
    <h1 id={titleId}>{title}</h1>
    {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
  </div>
}
