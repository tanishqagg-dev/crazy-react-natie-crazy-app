import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function GridSignalCore({ active, finale, energy }) {
  const canvasRef = useRef(null)
  const stateRef = useRef({ active, finale, energy })

  useEffect(() => {
    stateRef.current = { active, finale, energy }
  }, [active, energy, finale])

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas?.parentElement
    if (!canvas || !host) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        canvas,
        powerPreference: 'high-performance',
      })
    } catch {
      canvas.dataset.webgl = 'unavailable'
      return undefined
    }
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.35

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0, 9)

    scene.add(new THREE.AmbientLight(0x8abbd8, 1.35))
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2)
    keyLight.position.set(3, 4, 6)
    scene.add(keyLight)
    const energyLight = new THREE.PointLight(0x4cb8ff, 7, 12, 2)
    energyLight.position.set(0, 0.5, 2.5)
    scene.add(energyLight)

    const group = new THREE.Group()
    group.scale.setScalar(0.32)
    scene.add(group)

    const colors = [0x4cb8ff, 0xff705f, 0x7be56f, 0xa97af5, 0xffc94f]
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.9, 1),
      new THREE.MeshBasicMaterial({ color: colors[0], wireframe: true, transparent: true, opacity: 0.95 }),
    )
    group.add(core)

    const inner = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshStandardMaterial({
        color: colors[4],
        emissive: colors[4],
        emissiveIntensity: 0.7,
        metalness: 0.58,
        roughness: 0.26,
        transparent: true,
        opacity: 0.72,
      }),
    )
    group.add(inner)

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.45, 0.055, 4, 40),
      new THREE.MeshStandardMaterial({
        color: colors[2],
        emissive: colors[2],
        emissiveIntensity: 0.42,
        metalness: 0.75,
        roughness: 0.28,
        transparent: true,
        opacity: 0.86,
      }),
    )
    outerRing.rotation.x = Math.PI * 0.5
    group.add(outerRing)

    const tiltedRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.035, 4, 40),
      new THREE.MeshStandardMaterial({
        color: colors[3],
        emissive: colors[3],
        emissiveIntensity: 0.35,
        metalness: 0.78,
        roughness: 0.3,
        transparent: true,
        opacity: 0.68,
      }),
    )
    tiltedRing.rotation.set(Math.PI * 0.35, Math.PI * 0.2, Math.PI * 0.12)
    group.add(tiltedRing)

    const nodes = colors.map((color, index) => {
      const node = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.24, 0.24),
        new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 0.55,
          metalness: 0.72,
          roughness: 0.24,
          transparent: true,
          opacity: 0.24,
        }),
      )
      node.userData.angle = (index / colors.length) * Math.PI * 2
      node.userData.radius = 2.05 + (index % 2) * 0.3
      group.add(node)
      return node
    })

    const linePositions = new Float32Array(nodes.length * 2 * 3)
    const lines = new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(linePositions, 3)),
      new THREE.LineBasicMaterial({ color: colors[0], transparent: true, opacity: 0.58 }),
    )
    group.add(lines)

    const particlePositions = new Float32Array(42 * 3)
    for (let index = 0; index < 42; index += 1) {
      const angle = (index / 42) * Math.PI * 2
      const radius = 2.55 + (index % 5) * 0.13
      particlePositions[index * 3] = Math.cos(angle) * radius
      particlePositions[index * 3 + 1] = Math.sin(angle) * radius * 0.62
      particlePositions[index * 3 + 2] = ((index % 7) - 3) * 0.13
    }
    const particles = new THREE.Points(
      new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(particlePositions, 3)),
      new THREE.PointsMaterial({ color: colors[0], size: 0.075, transparent: true, opacity: 0.18 }),
    )
    group.add(particles)

    const pointer = { x: 0, y: 0 }
    const handlePointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const width = Math.max(240, Math.round(rect.width * 0.46))
      const height = Math.max(190, Math.round(rect.height * 0.46))
      renderer.setSize(width, height, false)
      camera.aspect = rect.width / Math.max(1, rect.height)
      camera.updateProjectionMatrix()
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)

    const clock = new THREE.Clock()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frameId = 0

    const render = () => {
      const time = clock.getElapsedTime()
      const current = stateRef.current
      const targetScale = current.active ? (current.finale ? 1.14 : 0.72 + current.energy * 0.22) : 0.5
      const nextScale = THREE.MathUtils.lerp(group.scale.x, targetScale, current.finale ? 0.075 : 0.11)
      group.scale.setScalar(nextScale)

      group.rotation.y += reducedMotion ? 0 : current.finale ? 0.012 : 0.006
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, pointer.y * 0.18, 0.04)
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, -pointer.x * 0.12, 0.04)
      inner.rotation.x -= reducedMotion ? 0 : 0.018
      inner.rotation.y += reducedMotion ? 0 : 0.024
      outerRing.rotation.z += reducedMotion ? 0 : 0.009
      tiltedRing.rotation.y -= reducedMotion ? 0 : 0.007
      particles.rotation.z -= reducedMotion ? 0 : 0.0018

      const litCount = Math.round(current.energy * colors.length)

      nodes.forEach((node, index) => {
        const speed = reducedMotion ? 0 : time * (0.42 + index * 0.025)
        const angle = node.userData.angle + speed
        const radius = node.userData.radius + (reducedMotion ? 0 : Math.sin(time * 1.8 + index) * 0.08)
        node.position.set(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.62,
          Math.sin(angle * 1.4) * 0.5,
        )
        node.rotation.x += reducedMotion ? 0 : 0.018
        node.rotation.y += reducedMotion ? 0 : 0.024
        const nodeIsLive = index < litCount
        const nodeScale = THREE.MathUtils.lerp(node.scale.x, nodeIsLive ? 1.18 : 0.62, 0.12)
        node.scale.setScalar(nodeScale)
        node.material.opacity = THREE.MathUtils.lerp(node.material.opacity, nodeIsLive ? 1 : 0.2, 0.12)
        node.material.emissiveIntensity = nodeIsLive ? 1.1 : 0.18

        const offset = index * 6
        linePositions[offset] = 0
        linePositions[offset + 1] = 0
        linePositions[offset + 2] = 0
        linePositions[offset + 3] = node.position.x
        linePositions[offset + 4] = node.position.y
        linePositions[offset + 5] = node.position.z
      })
      lines.geometry.attributes.position.needsUpdate = true

      const pulse = current.finale
        ? 0.82 + (reducedMotion ? 0 : Math.sin(time * 4.5) * 0.2)
        : 0.56 + current.energy * 0.25
      const progressColorIndex = Math.min(
        colors.length - 1,
        Math.max(0, Math.ceil(current.energy * colors.length) - 1),
      )
      inner.material.opacity = pulse
      core.material.color.setHex(colors[progressColorIndex])
      lines.material.opacity = 0.12 + current.energy * 0.52
      particles.material.opacity = 0.12 + current.energy * 0.48
      energyLight.color.setHex(colors[progressColorIndex])
      energyLight.intensity = 3 + current.energy * 8
      renderer.render(scene, camera)
      if (canvas.dataset.webgl !== 'ready') canvas.dataset.webgl = 'ready'
      frameId = window.requestAnimationFrame(render)
    }

    frameId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', handlePointerMove)
      observer.disconnect()
      delete canvas.dataset.webgl
      group.traverse((object) => {
        object.geometry?.dispose()
        if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose())
        else object.material?.dispose()
      })
      renderer.dispose()
    }
  }, [])

  return <canvas className="grid-env__signal-core" ref={canvasRef} aria-hidden="true" />
}

export default GridSignalCore
