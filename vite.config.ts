import { defineConfig } from 'vite'
import { sectionIds, copy } from './src/i18n/copy'
import { skillsCopy } from './src/i18n/skills'
import { projects, projectPath } from './src/data/projects'
import { profile } from './src/data/profile'

// Emit a directory index for every public URL so plain static hosting supports deep links.
export default defineConfig({
  plugins: [{
    name: 'portfolio-static-pages',
    enforce: 'post',
    generateBundle(_, bundle) {
      const home = bundle['index.html']
      if (!home || home.type !== 'asset') throw new Error('Missing homepage in Vite output')
      const template = String(home.source)
      const pages = [
        { path: '/hakkimda/', title: 'Hakkımda' },
        { path: '/iletisim/', title: copy.tr.contact },
        { path: '/beceriler/', title: skillsCopy.tr.title },
        ...sectionIds.slice(1).map((id, i) => ({ path: '/' + id + '/', title: copy.tr.nav[i + 1] })),
        ...projects.map(p => ({ path: projectPath(p), title: p.name.tr })),
      ]
      // GitHub Pages serves this file at the requested URL for unknown project slugs.
      this.emitFile({ type: 'asset', fileName: '404.html', source: template.replace('</head>',
        '<meta name="robots" content="noindex"></head>') })
      for (const page of pages) {
        const title = page.title.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
        this.emitFile({
          type: 'asset',
          fileName: page.path.slice(1) + 'index.html',
          source: template.replace('<title>' + profile.siteTitle + '</title>', '<title>' + title + ' | ' + profile.name + '</title>')
            .replace('href="https://edakarakocc.github.io/"', 'href="https://edakarakocc.github.io' + page.path + '"'),
        })
      }
    },
  }],
})
