'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100)
    camera.position.set(0, 0, 14)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    mount.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0x8a5cf0, 0.7))
    const key = new THREE.PointLight(0xa78bfa, 60, 40)
    key.position.set(4, 3, 6)
    scene.add(key)
    const rim = new THREE.PointLight(0x7c3aed, 40, 40)
    rim.position.set(-5, -2, 4)
    scene.add(rim)

    const solid = (color: number, opacity = 0.85) =>
      new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.2, transparent: true, opacity, flatShading: true })
    const wire = new THREE.MeshBasicMaterial({ color: 0x6d4bd8, wireframe: true, transparent: true, opacity: 0.55 })

    const shapes: { mesh: THREE.Mesh; speed: number; float: number; baseY: number }[] = []
    const add = (geo: THREE.BufferGeometry, mat: THREE.Material, pos: [number, number, number], speed: number) => {
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(...pos)
      scene.add(mesh)
      shapes.push({ mesh, speed, float: Math.random() * Math.PI * 2, baseY: pos[1] })
    }

    add(new THREE.IcosahedronGeometry(2.4, 1), solid(0x5b30d6, 0.9), [3.6, 0.2, -1], 0.15)
    add(new THREE.TorusKnotGeometry(0.9, 0.32, 120, 16), solid(0x6c5bb5, 0.75), [-2.6, -0.4, 0], 0.3)
    add(new THREE.TorusGeometry(0.75, 0.28, 24, 48), solid(0x4c1fb8, 0.9), [2.1, 3.3, -2], 0.35)
    add(new THREE.DodecahedronGeometry(0.85), solid(0x4a1fa8, 0.95), [-3.9, -3.3, 1], 0.25)
    add(new THREE.SphereGeometry(0.75, 32, 32), solid(0x5a3a9e, 0.8), [0.4, -4.1, 1], 0.2)
    add(new THREE.IcosahedronGeometry(1.4, 0), wire, [-0.3, 2.6, -4], 0.1)
    add(new THREE.OctahedronGeometry(1.2), wire, [4.6, -3.8, 0], 0.18)

    const starGeo = new THREE.BufferGeometry()
    const starCount = 260
    const positions = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount * 3; i++) positions[i] = (Math.random() - 0.5) * 40
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0x8b7cf6, size: 0.05, transparent: true, opacity: 0.6 }),
    )
    scene.add(stars)

    const pointer = { x: 0, y: 0 }
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove)

    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      const narrow = w < 768
      camera.position.z = narrow ? 20 : 14
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    onResize()
    window.addEventListener('resize', onResize)

    const clock = new THREE.Clock()
    let frame = 0
    const tick = () => {
      const t = clock.getElapsedTime()
      shapes.forEach((s) => {
        s.mesh.rotation.x = t * s.speed
        s.mesh.rotation.y = t * s.speed * 1.3
        s.mesh.position.y = s.baseY + Math.sin(t * 0.8 + s.float) * 0.25
      })
      stars.rotation.y = t * 0.01
      camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.04
      camera.position.y += (-pointer.y * 0.4 - camera.position.y) * 0.04
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
      if (!reduceMotion) frame = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose()
          ;(obj.material as THREE.Material).dispose()
        }
      })
      mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />
}
