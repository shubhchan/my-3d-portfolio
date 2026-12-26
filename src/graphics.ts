const amber = '#ffad68',
  paper = '#fff4df',
  muted = '#a5b3c6'
const repeat = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join('')
const circle = (x: number, y: number, r: number, fill = amber) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const rect = (
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const line = (d: string, color = amber, width = 3) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`
const label = (
  x: number,
  y: number,
  text: string,
  size = 24,
  color = paper,
  mono = false,
) =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-family="${mono ? 'monospace' : 'Arial,sans-serif'}">${text}</text>`
function gradient(id: string, colors: string[], horizontal = false) {
  return `<linearGradient id="${id}" x2="${horizontal ? 1 : 0}" y2="${horizontal ? 0 : 1}">${colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
}
// Draw the same lakeside landscape on the desktop and the launcher wallpaper.
function lake(id: string) {
  const pine = `<path id="${id}fir" d="M0 0l-5 24 3-1-9 20 5-2-11 21 7-2-13 23 17-4v8H6v-8l17 4-13-23 7 2L6 41l5 2-9-20 3 1Z"/>`
  const forest = (side: number) =>
    repeat(32, (i) => {
      const x = side === 1 ? i * 11 : 1000 - i * 10
      const y = 369 + i * 3.4
      const s = (1.2 + 0.7 * Math.cos(i * 7)) * (1 - i / 34)
      return `<use href="#${id}fir" transform="translate(${x} ${y - s * 78}) scale(${s})"/>`
    })
  return `<defs>${pine}${gradient(id + 'sky', ['#35436d', '#ce7270', '#ffb468', '#ffdf95'])}${gradient(id + 'water', ['#ffbe78', '#9b5663', '#20283e'])}</defs>
 ${rect(0, 0, 1000, 600, 0, 'url(#' + id + 'sky)')}
 ${circle(662, 264, 133, '#fff1ad')}
 <path fill="#ffcc95" opacity=".45" d="M0 116H202l61 6H0M380 169h207l80 7H302M743 93h257v9H693M478 196h97l35 3H422M760 236h240v9H702"/>
 <path fill="#bb6460" d="M0 235L165 278 250 257 382 315 476 300 560 324 633 312 710 329 836 263 890 278 1000 212V456H0Z"/>
 <path fill="#814b59" d="M0 330L170 278 255 312 415 226 492 284 535 299 622 358 717 343 761 350 927 282 1000 311V435H0Z"/>
 <path fill="#523958" d="M0 355L93 304 340 361 448 349 550 383 678 360 775 367 915 314 1000 300V434H0Z"/>
 <path fill="#2b2a46" d="M0 295L345 386 515 412 702 398 867 370 1000 325V450H0Z"/>
 ${rect(0, 414, 1000, 186, 0, 'url(#' + id + 'water)')}
 ${repeat(32, (i) => rect(660 + Math.sin(i * 2.47) * 64 - (141 - i * 3) / 2, 417 + i * 5, 141 - i * 3, 2, 1, i < 17 ? '#ffda87' : '#d18262'))}
 <g fill="#151b30">${forest(1)}${forest(-1)}
 <path d="M0 339L333 471H0M1000 352L669 470H1000M0 469L400 477H0M1000 467L602 474H1000M0 494L218 516 344 561 527 600H0M1000 482L832 502 755 549 601 600H1000"/>
 <g transform="translate(754 321)">
 <path d="M-86-5Q0 9 86-5L77 8 61 11V18H-61V11L-77 8ZM-51 19H-42L-48 126H-61ZM42 19H51L61 126H48ZM-69 36H69V44H-69ZM-6 15H6V38H-6Z"/>
 <path d="M-46 47Q0 76 46 47" fill="none" stroke="#161c2f" stroke-width="3"/>
 </g></g>
 ${repeat(4, (i) => line('M' + (723 + i * 32) + ' ' + (150 + Math.sin(i * 2) * 18) + 'q6 -1 11 6q3 -7 10 -8', '#452c40', 3))}`
}
function desktop() {
  return (
    lake('desk') +
    `<g transform="translate(72 122)">
 ${rect(4, 12, 440, 308, 18, '#151a2880')}${rect(0, 0, 440, 308, 18, '#111622f5')}
 ${repeat(3, (i) => circle(29 + i * 23, 27, 6, [amber, '#f8d89e', '#8694a6'][i]))}
 ${label(174, 34, 'api.ts', 20, muted, true)}
 ${line('M0 54H440', '#354055', 2)}
 ${label(26, 103, 'const app = server()', 28, paper, true)}
 ${label(26, 149, 'app.use(auth)', 28, amber, true)}
 ${label(26, 195, 'app.listen(3000)', 28, paper, true)}
 ${label(26, 263, '❯', 29, amber, true)}${rect(60, 238, 14, 29, 1, paper)}
 </g>`
  )
}
function launcher() {
  const icons = [
    'M-10-13Q-19-7-5 6T14 10L6 2 0 5-5-1-2-6Z',
    'M-12-10H12V8H0L-8 14V8H-12Z',
    'M-7-13L13 0-7 13Z',
    'M-14-9H-5L-2-13H5L8-9H14V11H-14Z',
  ]
  return `<g transform="translate(-594 0) scale(1.34)">${lake('wall')}</g>
 ${label(105, 157, '09:41', 74)}${label(119, 195, 'MONDAY, JUNE 8', 20)}
 ${rect(22, 623, 356, 90, 41, '#121b2adb')}
 ${repeat(4, (i) => `<g transform="translate(${71 + i * 86} 668)">${circle(0, 0, 29, [paper, '#a4bdd6', amber, paper][i])}${line(icons[i], '#212538', 3)}${i === 3 ? circle(0, 1, 6, '#212538') : ''}</g>`)}
 ${rect(130, 777, 140, 5, 2, paper)}`
}
function journal() {
  return `${rect(0, 0, 400, 800, 0, '#faf5ec')}${label(29, 110, 'Calmly', 40, '#37271d')}
 ${label(30, 154, 'Take a moment to breathe.', 20, '#684f40')}
 ${repeat(16, (i) => `<ellipse cx="200" cy="343" rx="77" ry="136" fill="#e79c5020" stroke="#ab5b2580" transform="rotate(${i * 11.25} 200 343)"/>`)}
 ${circle(200, 343, 67, '#fff6e6')}${label(166, 351, 'Inhale', 23, '#7d4623')}
 ${label(30, 552, 'Today’s reflection', 25, '#45352a')}
 ${label(30, 602, 'What’s on your mind?', 19, '#896952')}
 ${line('M30 628H370', '#ddcdb8', 2)}
 ${rect(27, 675, 346, 66, 33, '#36291e')}${label(135, 716, 'New entry  +', 21)}
 ${rect(130, 777, 140, 5, 2, '#342a1f')}`
}
function consoleArt(i: number) {
  let art =
    rect(0, 0, 1000, 600, 20, '#121b27') +
    repeat(3, (j) => circle(43 + j * 26, 42, 7, j ? muted : amber)) +
    line('M0 84H1000', '#334152', 2)
  if (i === 1) {
    art +=
      label(387, 51, 'Database activity', 25) +
      label(70, 170, 'Queries', 32) +
      label(765, 170, 'Last 24 hours', 24, muted)
    art += repeat(5, (j) =>
      line('M70 ' + (225 + 70 * j) + 'H930', '#354456', 2),
    )
    art +=
      line(
        'M70 455Q130 450 178 394T300 406T420 327T536 320T655 283T770 317T925 222',
        amber,
        7,
      ) + circle(925, 222, 11)
    art += repeat(5, (j) =>
      label(
        68 + j * 206,
        554,
        ['00:00', '06:00', '12:00', '18:00', '24:00'][j],
        20,
        muted,
        true,
      ),
    )
  } else if (i === 4) {
    art += label(421, 51, 'Workspace', 26)
    const items = [
      'Access roles',
      'Sign in',
      'Activity feed',
      'Sync tasks',
      'App layout',
      'Invitations',
    ]
    art += repeat(
      3,
      (j) =>
        label(55 + j * 309, 160, ['Planned', 'In progress', 'Done'][j], 29) +
        repeat(2, (k) => {
          const x = 50 + j * 309,
            y = 194 + k * 179
          return (
            rect(x, y, 278, 151, 14, '#222f40') +
            rect(x + 20, y + 20, 57, 6, 3, k ? muted : amber) +
            label(x + 20, y + 73, items[2 * j + k], 25) +
            label(x + 20, y + 123, k ? '◇  Mobile' : '⌘  Platform', 20, muted)
          )
        }),
    )
  } else {
    art +=
      label(417, 51, 'Release flow', 25) +
      line('M105 338H890', muted, 5) +
      line(
        'M230 338C335 338 280 221 410 221H570C698 221 648 338 764 338',
        amber,
        6,
      )
    art += repeat(4, (j) => {
      const x = [106, 317, 646, 891][j],
        y = [338, 254, 254, 338][j]
      return (
        circle(x, y, 28, amber) +
        circle(x, y, 22, '#121b27') +
        line('M' + (x - 9) + ' ' + y + 'l6 6 13-14', paper, 3) +
        label(x - 43, 435, ['Spec', 'Build', 'Test', 'Ship'][j], 32)
      )
    })
  }
  return art
}
export function illustration(i: number) {
  const phone = i === 2 || i === 3,
    w = phone ? 400 : 1000,
    h = phone ? 800 : 600
  const art =
    i === 0
      ? desktop()
      : i === 2
        ? launcher()
        : i === 3
          ? journal()
          : consoleArt(i)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><clipPath id="frame${i}">${rect(0, 0, w, h, phone ? 36 : 27, paper)}</clipPath><g clip-path="url(#frame${i})">${art}${phone ? rect(148, 13, 104, 24, 12, '#10131c') + circle(231, 25, 6, '#30394b') + circle(233, 23, 2, '#87abcf') : ''}</g></svg>`
}
