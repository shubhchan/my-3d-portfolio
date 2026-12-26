import { useFrame, useThree } from '@react-three/fiber'
import { OrthographicCamera } from '@react-three/drei/core/OrthographicCamera'
import type { workstation } from './kit'
import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

export interface TourControls {
  render: (progress: number) => void
  ready: (navigate: (target: HTMLElement) => void) => void
}
export function Journey({
  kit,
  controls,
}: {
  controls: TourControls
  kit: Awaited<ReturnType<typeof workstation>>
}) {
  const { camera, gl, size, invalidate } = useThree()
  const progress = useRef(0)
  useLayoutEffect(() => {
    // Lenis owns interpolation. A second scrub causes lag on reversals.
    const scroll = new Lenis({ lerp: 0.115 })
    const raf = (t: number) => scroll.raf(t * 1000)
    gsap.ticker.add(raf)
    scroll.on('scroll', ScrollTrigger.update)
    const sync = (trigger: ScrollTrigger) => {
      progress.current = trigger.progress
      controls.render(trigger.progress)
      invalidate()
    }
    const track = ScrollTrigger.create({
      start: 0,
      end: () => document.getElementById('contact')!.offsetTop,
      onUpdate: sync,
      onRefresh: sync,
    })
    sync(track)
    controls.ready((target) =>
      scroll.scrollTo(target, {
        duration: 0.9,
        lerp: 0,
        easing: (t) => 1 - (1 - t) ** 4,
      }),
    )
    return () => {
      track.kill()
      gsap.ticker.remove(raf)
      scroll.destroy()
    }
  }, [invalidate, controls])
  useFrame(() => {
    if (!('isOrthographicCamera' in camera)) return
    const t = progress.current * 6
    const tween = (...v: number[]) => {
      const i = Math.min(5, Math.floor(t))
      const a = t - i
      return v[i] + (v[i + 1] - v[i]) * a * a * (3 - 2 * a)
    }
    const angle = tween(0.47, 0.69, -0.31, 0.31, -0.39, 0.15, 0.55)
    const portrait = tween(0, 0, 1, 1, 0, 0, 0)
    const equipment = tween(1, 0.64, 0, 0, 1, 0.84, 1)
    camera.position.set(
      Math.sin(angle) * 22,
      tween(8.6, 7, 2.2, 2.8, 6, 4, 9),
      Math.cos(angle) * 22,
    )
    camera.lookAt(0, 0, 0)
    camera.zoom = size.width / tween(9.7, 8.6, 7.98, 7.98, 10.1, 9.3, 12.7)
    // Transform the same bezel and panel around their shared center.
    kit.frame.position.set(
      tween(-0.28, -1.05, 0, 0, 0, 0, 0.55),
      tween(0.83, 0.73, 0, 0, 0.83, 0.43, 0.83),
      tween(-0.76, -1.15, 0, 0, -0.76, -0.76, -0.76),
    )
    kit.frame.scale.set(
      tween(1, 0.79, 0.46, 0.46, 1, 1, 1),
      tween(1, 0.79, 1.4, 1.4, 1, 1, 1),
      1,
    )
    kit.frame.rotation.z = tween(0, 0, -0.065, 0.048, 0, 0, 0)
    kit.desk.position.set(
      kit.frame.position.x,
      tween(0, 0, -1.1, -1.1, 0, -0.4, 0),
      tween(0, -0.63, -1, -1, 0, 0, 0),
    )
    kit.desk.scale.setScalar(equipment)
    kit.desk.visible = equipment > 0.01
    kit.db.position.set(
      tween(2.96, 2.16, 1.5, -1.4, 3.36, 3.36, 3.58),
      tween(-2.02, -1.51, -1.4, -1.4, -2.04, -2.12, -2.02),
      tween(1.12, 1.47, 0, 0, 1.1, 1.1, 1.1),
    )
    kit.db.rotation.y = tween(0, 0.46, 0.5, 0.3, -0.3, -0.15, 0)
    kit.db.scale.setScalar(tween(1, 1.55, 0, 0, 0.9, 0.68, 1))
    kit.db.visible = portrait < 0.99
    const phoneScale = tween(0, 0, 0, 0, 0, 0, 0.85)
    kit.phone.visible = phoneScale > 0.005
    kit.phone.scale.setScalar(phoneScale)
    kit.phone.position.set(-3.73, -0.05, 0.7)
    kit.phone.rotation.y = 0.42
    const shadow = kit.floor.material.uniforms
    shadow.stand.value.set(
      kit.desk.position.x,
      kit.desk.position.z - 0.64 * equipment,
      equipment,
    )
    shadow.drive.value.set(kit.db.position.x, kit.db.position.z, kit.db.scale.x)
    shadow.handset.value.set(
      portrait ? kit.frame.position.x : kit.phone.position.x,
      portrait ? kit.frame.position.z : kit.phone.position.z,
      portrait + phoneScale,
    )
    kit.floor.position.y = tween(
      -2.35,
      -1.99,
      -3.105,
      -3.105,
      -2.35,
      -2.39,
      -2.36,
    )
    const i = Math.min(5, Math.floor(t))
    kit.display.material.map = kit.screens[i]
    kit.transition.next.value = kit.screens[(i + 1) % 6]
    const aspect = (key: number) => (key === 2 || key === 3 ? 0.5 : 5 / 3)
    kit.transition.fromAspect.value = aspect(i)
    kit.transition.toAspect.value = aspect(i + 1)
    kit.transition.panelAspect.value =
      ((5 / 3) * kit.frame.scale.x) / kit.frame.scale.y
    const blend = Math.max(0, Math.min(1, (t - i - 0.24) / 0.52))
    kit.transition.progress.value = blend * blend * (3 - 2 * blend)
    camera.updateProjectionMatrix()
    if (!gl.domElement.dataset.calls)
      requestAnimationFrame(() => {
        const info = gl.info.render
        if (!info.calls) return
        gl.domElement.dataset.calls = String(info.calls)
        gl.domElement.dataset.triangles = String(info.triangles)
        document.documentElement.classList.add('live')
      })
  })
  return (
    <>
      <OrthographicCamera makeDefault near={0.1} far={80} />
      <primitive object={kit.world} />
    </>
  )
}
