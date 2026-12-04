import { createContext, useContext, useId, type CSSProperties, type ReactNode } from 'react'
import type { Localized } from '../../data/projects'
import type { Language } from '../../i18n/copy'

export type DiagramProps = { lang: Language; title: string }
export type Link = {
  path: string
  label?: [x: number, y: number, text: Localized]
  end?: 'arrow' | 'open' | 'triangle' | 'none'
  dashed?: boolean
}

const markerContext = createContext('')
export const actors = {
  student: { tr: 'Öğrenci', en: 'Student' },
  advisor: { tr: 'Danışman', en: 'Advisor' },
  registrar: { tr: 'Öğrenci işleri', en: 'Registrar' },
  system: { tr: 'Ders Kayıt Sistemi', en: 'Course Registration System' },
}

export function Diagram({ width, height, title, children }: {
  width: number; height: number; title: string; children: ReactNode
}) {
  const id = useId()

  return <svg className="system-diagram" role="img" aria-labelledby={id + '-title'} viewBox={`0 0 ${width} ${height}`}
    style={{ '--diagram-min-width': `${Math.round(width * .88)}px`, '--diagram-aspect': width / height } as CSSProperties}>
    <title id={id + '-title'}>{title}</title>
    <defs>
      <marker id={id + '-arrow'} viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto">
        <path className="diagram-arrow" d="M 0 0 L 10 5 L 0 10 Z"/>
      </marker>
      <marker id={id + '-open'} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
        <path className="diagram-line" d="M 1 1 L 9 5 L 1 9"/>
      </marker>
      <marker id={id + '-triangle'} viewBox="0 0 14 12" refX="13" refY="6" markerWidth="12" markerHeight="11" orient="auto">
        <path className="diagram-triangle" d="M 1 1 L 13 6 L 1 11 Z"/>
      </marker>
    </defs>
    <markerContext.Provider value={id}>{children}</markerContext.Provider>
  </svg>
}

export function Label({ x, y, text, className, anchor = 'middle' }: {
  x: number; y: number; text: string; className?: string; anchor?: 'start' | 'middle' | 'end'
}) {
  const lines = text.split('\n')
  return <text x={x} y={y} className={className} textAnchor={anchor} dominantBaseline="central">
    {lines.map((line, index) => <tspan key={index} x={x} y={y + (index - (lines.length - 1) / 2) * 17}>{line}</tspan>)}
  </text>
}

export function Links({ links, lang }: { links: Link[]; lang: Language }) {
  const marker = useContext(markerContext)
  return <g>
    {links.map(({ path, end = 'arrow', dashed }) => <path key={path} className="diagram-line" d={path}
      strokeDasharray={dashed ? '6 5' : undefined}
      markerEnd={end === 'none' ? undefined : `url(#${marker}-${end})`}/>)}
    {links.map(({ path, label }) => label &&
      <Label key={path} className="diagram-link-label" x={label[0]} y={label[1]} text={label[2][lang]}/>)}
  </g>
}

export function Box({ x, y, width, height = 52, text, kind = 'node' }: {
  x: number; y: number; width: number; height?: number; text: string; kind?: 'node' | 'actor'
}) {
  return <g>
    <rect x={x} y={y} width={width} height={height} rx={kind === 'actor' ? 4 : 9} className={'diagram-' + kind}/>
    <Label x={x + width / 2} y={y + height / 2} text={text} className="diagram-node-label"/>
  </g>
}

export function Actor({ x, y, text }: { x: number; y: number; text: string }) {
  return <g transform={`translate(${x} ${y})`}>
    <circle className="diagram-node" cy="-18" r="7"/>
    <path className="diagram-line" d="M0 -11 V13 M-15 -3 H15 M0 13 L-12 30 M0 13 L12 30"/>
    <Label x={0} y={49} text={text} className="diagram-node-label"/>
  </g>
}

export function Terminal({ x, y, final = false }: { x: number; y: number; final?: boolean }) {
  return <g>
    {final && <circle className="diagram-line" cx={x} cy={y} r="12"/>}
    <circle className="diagram-arrow" cx={x} cy={y} r={final ? 7 : 8}/>
  </g>
}
