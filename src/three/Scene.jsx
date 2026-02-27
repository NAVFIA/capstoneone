import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MoodOrb } from './MoodOrb.jsx'
import { Particles } from './Particles.jsx'

function CameraRig() {
  const { camera, mouse } = useThree()

  useFrame(() => {
    const targetX = mouse.x * 0.6
    const targetY = mouse.y * 0.4

    camera.position.x += (targetX - camera.position.x) * 0.06
    camera.position.y += (targetY - camera.position.y) * 0.06
    camera.lookAt(0, 0, 0)
  })

  return null
}

export function Scene({ mood, pulseId }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      className="absolute inset-0 z-0"
      gl={{ antialias: true }}
    >
      {/* Soft ambient + point light */}
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 4, 4]} intensity={1.4} color="#ffffff" />

      {/* Lightweight particles / stars */}
      <Particles />

      {/* Mood-reactive orb */}
      <MoodOrb mood={mood} pulseId={pulseId} />

      {/* Subtle mouse-driven camera parallax */}
      <CameraRig />
    </Canvas>
  )
}

