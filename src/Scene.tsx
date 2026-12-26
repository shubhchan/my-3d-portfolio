import { createRoot, extend } from '@react-three/fiber'
import { Journey, type TourControls } from './Journey'
import { workstation } from './kit'
import { OrthographicCamera as Ortho, Group } from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

extend({ OrthographicCamera: Ortho, Group })
export async function start(
  canvas: HTMLCanvasElement,
  fallback: () => void,
  controls: TourControls,
) {
  const kit = await workstation()
  gsap.registerPlugin(ScrollTrigger)
  const host = canvas.parentElement!
  canvas.addEventListener('webglcontextlost', fallback)
  const root = createRoot(canvas)
  const size = () => ({
    width: host.clientWidth,
    height: host.clientHeight,
    top: 0,
    left: 0,
  })
  await root.configure({
    frameloop: 'demand',
    size: size(),
    dpr: [1.6, 2.25],
    gl: { alpha: true, antialias: true },
  })
  const store = root.render(<Journey kit={kit} controls={controls} />)
  new ResizeObserver(() =>
    store.getState().setSize(host.clientWidth, host.clientHeight),
  ).observe(host)
}
