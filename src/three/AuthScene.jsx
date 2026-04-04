import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'

function CameraRig() {
  const { camera, mouse } = useThree()

  useFrame(() => {
    camera.position.x += (mouse.x * 0.3 - camera.position.x) * 0.05
    camera.position.y += (mouse.y * 0.2 - camera.position.y) * 0.05
    camera.lookAt(0, 0, 0)
  })

  return null
}

function FloatingOrb() {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    meshRef.current.rotation.x = t * 0.2
    meshRef.current.rotation.y = t * 0.3
    meshRef.current.position.y = Math.sin(t * 0.5) * 0.5
  })

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.5, 1]} />
      <meshStandardMaterial
        color="#a78bfa"
        emissive="#c4a9ff"
        emissiveIntensity={0.6}
        roughness={0.3}
        metalness={0.7}
        wireframe
      />
    </mesh>
  )
}

export function AuthScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      className="absolute inset-0 z-0"
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={1} color="#a78bfa" />
      <pointLight position={[-3, -3, 3]} intensity={0.5} color="#d8ccff" />

      <FloatingOrb />
      <CameraRig />
    </Canvas>
  )
}
