import { arrival, chapters } from './content'

const root = document.documentElement
const web = root.classList.contains('classic')
const toggle = document.querySelector<HTMLButtonElement>('#toggle')!
const menu = document.querySelector<HTMLElement>('#menu')!
function openMenu(open: boolean) {
  menu.hidden = !open
  toggle.setAttribute('aria-expanded', String(open))
  toggle.firstElementChild!.textContent = open ? arrival.close : arrival.menu
}
toggle.onclick = () => openMenu(menu.hidden)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !menu.hidden) {
    openMenu(false)
    toggle.focus()
  }
})
document.addEventListener('click', (e) => {
  if (!toggle.contains(e.target as Node)) openMenu(false)
})
document.querySelectorAll<HTMLAnchorElement>('.switch').forEach((link) => {
  if (web) {
    link.href = import.meta.env.BASE_URL
    link.firstChild!.textContent = arrival.cinema
  }
  link.onclick = () => {
    const current = Array.from(document.querySelectorAll('section')).find(
      (section) => {
        const { top, bottom } = section.getBoundingClientRect()
        return top <= innerHeight * 0.45 && bottom > innerHeight * 0.45
      },
    )
    link.hash = current?.id ?? ''
    try {
      localStorage.setItem('edition', web ? '3d' : 'web')
    } catch {
      /* private mode */
    }
  }
})
function fallback() {
  location.replace(import.meta.env.BASE_URL + 'web/' + location.hash)
}
if (web && !root.classList.contains('static')) {
  const context = document.createElement('canvas').getContext('webgl2')
  if (!context) root.classList.add('static')
  else context.getExtension('WEBGL_lose_context')?.loseContext()
}
if (!web) {
  const host = document.querySelector<HTMLElement>('#scene')!
  const canvas = document.createElement('canvas')
  const probe = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!probe) fallback()
  else {
    host.append(canvas)
  }
  const button = document.querySelector<HTMLButtonElement>('#explore')!
  const number = document.querySelector('.chapter span')!
  const label = document.querySelector('.chapter b')!
  const sections = Array.from(document.querySelectorAll('section'))
  let active = -1
  let animations: Animation[] = []
  function update(progress: number) {
    const position = progress * (sections.length - 1)
    root.style.setProperty('--p', String(progress))
    // Small wheel reversals at a boundary should not replay the text.
    if (active >= 0 && Math.abs(position - active) < 0.52) return
    const index = Math.round(position)
    if (active === index) return
    const direction = index > active ? 1 : -1
    sections.forEach((section, i) => {
      section.classList.toggle('reading', i === index)
    })
    animations.forEach((a) => a.cancel())
    animations = []
    if (active !== -1)
      sections[index]
        .querySelectorAll<HTMLElement>('.copy > *')
        .forEach((el, i) => {
          animations.push(
            el.animate(
              [
                {
                  opacity: 0.22,
                  transform: 'translateY(' + direction * 17 + 'px)',
                },
                { opacity: 1, transform: 'translateY(0)' },
              ],
              {
                duration: 300,
                delay: 25 * i,
                fill: 'backwards',
                easing: 'cubic-bezier(.2,.7,.24,1)',
              },
            ),
          )
        })
    root.classList.add('reading-mode')
    document
      .querySelector('.world')
      ?.setAttribute('aria-label', chapters[index].visual)
    active = index
    const last = index === chapters.length - 1
    number.textContent = '0' + (index + 1)
    label.textContent = chapters[index].feature
      ? 'Product'
      : chapters[index].label
    button.classList.toggle('return', last)
    button.lastElementChild!.textContent = last ? arrival.back : arrival.scroll
  }
  let navigate = (target: HTMLElement) =>
    target.scrollIntoView({ behavior: 'smooth' })
  button.onclick = () => navigate(sections[(active + 1) % sections.length])
  document.addEventListener('click', (event) => {
    if (
      event.defaultPrevented ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.metaKey ||
      event.button !== 0
    )
      return
    const link = (event.target as Element).closest<HTMLAnchorElement>(
      'a[href^="#"]',
    )
    const section = link && document.getElementById(link.hash.slice(1))
    if (!link || !section) return
    event.preventDefault()
    if (location.hash !== link.hash) history.pushState(null, '', link.hash)
    navigate(section)
  })
  document.addEventListener('focusin', (event) => {
    if (!(event.target instanceof HTMLElement)) return
    const section = event.target.closest('section')
    if (section && !section.classList.contains('reading'))
      section.scrollIntoView()
  })
  const readInitial = () =>
    update(
      Math.min(
        1,
        Math.max(0, scrollY / sections[sections.length - 1].offsetTop),
      ),
    )
  readInitial()
  addEventListener('scroll', readInitial)
  if (probe)
    import('./Scene')
      .then((m) =>
        m.start(canvas, fallback, {
          render: update,
          ready(go) {
            removeEventListener('scroll', readInitial)
            navigate = go
          },
        }),
      )
      .catch(fallback)
}
