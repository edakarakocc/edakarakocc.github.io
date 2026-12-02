export const profile = {
  name: 'Eda Karakoç',
  portrait: '/assets/profile/eda-karakoc-petrol.webp',
  github: 'https://github.com/edakarakocc',
  linkedin: 'https://www.linkedin.com/in/eda-karakocc/',
  email: 'edakarakoc362@gmail.com',
  gpa: '3.47 / 4.00',
} as const

export function formatPageTitle(name: string) {
  return name + ' • edakarakocc'
}
