import type { Localized } from './projects'
export interface Certificate {
  name: Localized
  issuer: string
  image: string
  date?: string
  verification?: string
}
export const certificates: Certificate[] = []
export const resumes: Record<'tr' | 'en', string | null> = { tr: null, en: null }
