const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const ease = 'cubic-bezier(.16,.86,.26,1)'

// Keep native word wrapping and the punctuation on the last word.
export function prepareHeadings() {
  document.querySelectorAll('h2').forEach((heading) => {
    const words = heading.firstChild!.textContent!.split(' ')
    const stop = heading.querySelector('span')!
    heading.replaceChildren()
    words.forEach((word, i) => {
      const mask = document.createElement('span')
      mask.className = 'word-mask'
      const inner = document.createElement('span')
      inner.className = 'word'
      inner.textContent = word
      if (i === words.length - 1) inner.append(stop)
      if (i) heading.append(' ')
      mask.append(inner)
      heading.append(mask)
    })
  })
}

function reveal(section: HTMLElement, direction = 1, delay = 0) {
  if (!motion.matches) return []
  const hero = section.id === 'arrival'
  const animations: Animation[] = []
  function run(
    selector: string,
    start: number,
    duration: number,
    frames: Keyframe[],
    stagger = 0,
  ) {
    section.querySelectorAll<HTMLElement>(selector).forEach((element, i) => {
      animations.push(
        element.animate(frames, {
          duration,
          easing: ease,
          delay: delay + start + i * stagger,
          fill: 'backwards',
        }),
      )
    })
  }
  const rise = (y: number, opacity = 0) => [
    { opacity, transform: `translate3d(0,${direction * y}px,0)` },
    { opacity: 1, transform: 'translate3d(0,0,0)' },
  ]
  run('small', 0, 520, rise(11, hero ? 0.6 : 0))
  run('h1', 0, 820, rise(22, 0.72))
  run(
    '.word',
    35,
    720,
    [
      {
        transform: `translate3d(0,${direction * 104}%,0) rotate(${direction * 2}deg)`,
        opacity: 0.35,
      },
      { transform: 'translate3d(0,0,0) rotate(0deg)', opacity: 1 },
    ],
    65,
  )
  run('p', hero ? 55 : 135, 680, rise(20, hero ? 0.68 : 0), 65)
  run('aside,.links,.actions', hero ? 125 : 255, 620, rise(15))
  return animations
}

export function classicReveals() {
  if (!motion.matches) return
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const section = entry.target as HTMLElement
        observer.unobserve(section)
        reveal(section)
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  )
  document
    .querySelectorAll('section')
    .forEach((section) => observer.observe(section))
}

export function chapterReveals() {
  let entering: Animation[] = []
  let finishExit: (() => void) | undefined
  return (incoming: HTMLElement, outgoing?: HTMLElement, direction = 1) => {
    finishExit?.()
    if (!motion.matches) {
      entering.forEach((a) => a.cancel())
      return
    }
    if (outgoing) {
      // Leave the reveal at its current point during a fast reversal. Cancelling
      // it before the exit would restore the full text for a single frame.
      const leaving = entering
      leaving.forEach((a) => {
        if (a.playState === 'running') a.pause()
      })
      outgoing.classList.add('leaving')
      const exit = outgoing.querySelector('.copy')!.animate(
        [
          { opacity: 1, transform: 'translateY(0)' },
          { opacity: 0, transform: `translateY(${-direction * 14}px)` },
        ],
        { duration: 135, easing: 'ease-out', fill: 'forwards' },
      )
      finishExit = () => {
        exit.onfinish = null
        outgoing.classList.remove('leaving')
        exit.cancel()
        leaving.forEach((a) => a.cancel())
        finishExit = undefined
      }
      exit.onfinish = finishExit
    }
    entering = reveal(incoming, direction, outgoing ? 110 : 0)
  }
}
