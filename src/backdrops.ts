// Build the line work once, alongside the prerendered chapters.
const repeat = (n: number, draw: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => draw(i)).join('')
const trace = (d: string, style = '') =>
  `<path ${style === 'signal' ? 'pathLength="1"' : ''} class="${style}" d="${d}"/>`
const node = (x: number, y: number) =>
  `<g transform="translate(${x} ${y})"><circle r="10" opacity=".37"/><circle r="4" fill="currentColor" stroke="none"/></g>`
const plots = {
  arrival: () =>
    [
      trace(
        'M-20 770C190 770 258 715 392 715S562 606 675 606S837 372 987 372S1175 248 1330 248Q1415 248 1480 147',
        'signal',
      ),
      trace(
        'M-20 823C180 710 334 821 481 731S630 694 765 570S925 540 1060 390S1340 410 1500 287',
        'dashed',
      ),
      trace('M392 715V900M675 606V900M1330 248V900', 'guide'),
      node(392, 715),
      node(675, 606),
      node(1330, 248),
      '<circle cx="1000" cy="441" r="363" class="guide"/>',
    ].join(''),
  systems: () =>
    repeat(5, (i) => {
      const x = 594 + i * 57,
        y = 204 + i * 114
      return (
        trace(
          `M${x} -20 V${y - 25} q0 25 25 25 H${1210 + i * 42}l88 -88h300`,
          i === 2 ? 'signal' : '',
        ) +
        node(x, y - 48) +
        node(1298 + i * 42, y - 88)
      )
    }) + trace('M0 780H386L500 666H790', 'dashed'),
  ruthless: () =>
    `<g transform="rotate(-15 996 445)">${repeat(20, (i) => {
      const x = 558 + (i % 5) * 184,
        y = 94 + Math.floor(i / 5) * 184
      return (
        `<rect x="${x}" y="${y}" width="140" height="140" rx="38" class="${[1, 9, 15].includes(i) ? 'tile' : ''}"/>` +
        (i % 3 === 0 ? trace(`M${x + 55} ${y + 70}h30m-15 -15v30`) : '')
      )
    })}</g>`,
  calmly: () =>
    repeat(
      19,
      (i) =>
        `<ellipse cx="996" cy="452" rx="${252 + i * 13}" ry="${310 + i * 8}" transform="rotate(${i * 8} 996 452)" opacity=".6"/>`,
    ),
  clients: () =>
    repeat(7, (i) => {
      const x = [630, 885, 1140, 1395, 757, 1012, 1267][i],
        y = [144, 144, 144, 144, 586, 586, 586][i]
      return (
        trace(
          `M${x} ${y}l127 74v148l-127 74-127-74v-148z M${x - 127} ${y + 74}l127 74 127-74m-127 74v148`,
          i === 4 ? 'signal' : '',
        ) + node(x, y + 148)
      )
    }),
  process: () =>
    trace(
      'M-10 739H1440 M404 739C581 739 511 573 672 573H1440 M664 573C825 573 652 189 904 189H1440',
    ) +
    trace(
      'M510 739C720 739 617 311 822 311H1140C1334 311 1204 573 1394 573H1450',
      'signal',
    ) +
    [
      [404, 739],
      [632, 573],
      [904, 189],
      [1320, 535],
      [1210, 739],
    ]
      .map(([x, y]) => node(x, y))
      .join(''),
  contact: () =>
    repeat(
      6,
      (i) =>
        `<circle cx="994" cy="450" r="${245 + i * 60}" class="${i % 2 ? 'guide' : ''}"/>`,
    ) +
    trace('M186 930L933 398 1510 92', 'dashed') +
    node(606, 631) +
    node(1305, 201),
}
export function backdrop(id: string) {
  const draw = plots[id as keyof typeof plots]
  return `<div class="plot" aria-hidden="true"><svg viewBox="0 0 1440 900" preserveAspectRatio="none" fill="none" stroke="currentColor">${draw()}</svg></div>`
}
