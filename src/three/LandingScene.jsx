import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { FloatingCrystal } from './FloatingCrystal.jsx'
import { Particles } from './Particles.jsx'
import { useRef } from 'react'

function CameraRig() {
  const { camera, mouse } = useThree()

  useFrame(() => {
    camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.05
    camera.position.y += (mouse.y * 0.3 - camera.position.y) * 0.05
    camera.lookAt(0, 0, 0)
  })

  return null
}

function RotatingRing() {
  const ringRef = useRef()

  useFrame(({ clock }) => {
    if (!ringRef.current) return
    ringRef.current.rotation.x = clock.getElapsedTime() * 0.2
    ringRef.current.rotation.z = clock.getElapsedTime() * 0.15
  })

  return (
    <mesh ref={ringRef} position={[0, 0, 0]}>
      <torusGeometry args={[2, 0.05, 16, 100]} />
      <meshStandardMaterial
        color="#c4a9ff"
        emissive="#a78bfa"
        emissiveIntensity={0.4}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  )
}

export function LandingScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      className="absolute inset-0 z-0"
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-5, -5, 5]} intensity={0.6} color="#a78bfa" />

      <Particles />
      <RotatingRing />
      <FloatingCrystal position={[-2, 1, 0]} color="#a78bfa" />
      <FloatingCrystal position={[2, -1, -1]} color="#c4a9ff" />
      <FloatingCrystal position={[0, 2, -2]} color="#d8ccff" />

      <CameraRig />
    </Canvas>
  )
}
