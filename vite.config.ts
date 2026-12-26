import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { arrival as copy, chapters } from './src/content'
import { backdrop } from './src/backdrops'
let base = '/'
const sections = chapters
  .map(
    (
      ch,
      i,
    ) => `<section id="${ch.id}">${backdrop(ch.id)}<div class="slot"><div class="copy">
${i ? `<small>0${i + 1} / ${ch.label}</small><h2>${ch.title}<span>.</span></h2>` : '<small class="role">' + copy.role + '</small><h1>' + ch.title + '<span>.</span></h1>'}
<p>${ch.text}</p>${i ? '' : `<div class="actions"><a href="#ruthless">${copy.work}<svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 4l12 12M5 16h11V5"/></svg></a><a href="#contact">${copy.contact}</a></div>`}${ch.feature ? '<p><strong>What it does </strong>' + ch.feature + '</p>' : ''}
${ch.stack ? '<aside>' + ch.stack + '</aside>' : ''}
${ch.id === 'contact' ? `<div class="links"><a href="mailto:${copy.email}">${copy.email} ↗</a><a href="${copy.github}">GitHub ↗</a><a href="${copy.linkedin}">LinkedIn ↗</a><a href="#arrival">${copy.back} ↑</a></div>` : ''}
</div></div>${i ? `<div class="print" aria-hidden="true"><img loading="lazy" width="860" height="860" alt="" src="/${ch.id}.webp"/></div>` : ''}</section>`,
  )
  .join('')
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-html',
      configResolved(config) {
        base = config.base
      },
      transformIndexHtml: {
        order: 'pre',
        handler: (html) =>
          html
            .replace('%chapters%', sections)
            .replace(
              '%links%',
              chapters
                .map(
                  (ch, i) =>
                    '<a href="#' +
                    ch.id +
                    '">0' +
                    (i + 1) +
                    ' &nbsp; ' +
                    (ch.feature ? ch.title : ch.label) +
                    '</a>',
                )
                .join(''),
            )
            .replace(
              /%copy\.(\w+)%/g,
              (_, key: keyof typeof copy) => copy[key],
            ),
      },
      generateBundle: {
        order: 'post',
        handler(_, bundle) {
          const entry = bundle['index.html']
          if (entry?.type === 'asset')
            this.emitFile({
              type: 'asset',
              fileName: 'web/index.html',
              source: String(entry.source)
                .replace('<html lang="en">', '<html lang="en" class="classic">')
                .replaceAll('href="' + base + 'web/"', 'href="' + base + '"')
                .replaceAll('>' + copy.classic + '<', '>' + copy.cinema + '<'),
            })
        },
      },
    },
  ],
})
