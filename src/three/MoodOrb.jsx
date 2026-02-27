import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color } from 'three'

const moodToColor = {
  relaxed: '#22d3ee', // cyan-400
  adventure: '#fb923c', // orange-400
  cultural: '#a855f7', // violet-500
  foodie: '#a3e635', // lime-400
  nature: '#22c55e', // green-500
  default: '#38bdf8', // sky-400
}

export function MoodOrb({ mood, pulseId }) {
  const meshRef = useRef()
  const color = new Color(moodToColor[mood] || moodToColor.default)
  const lastPulseId = useRef(pulseId)
  const pulseStart = useRef(0)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (!meshRef.current) return

    // Base idle motion
    meshRef.current.rotation.y = t * 0.2
    meshRef.current.position.y = Math.sin(t * 0.8) * 0.15

    // Detect new pulse trigger
    if (lastPulseId.current !== pulseId) {
      lastPulseId.current = pulseId
      pulseStart.current = t
    }

    const mat = meshRef.current.material
    if (!mat) return

    // Short pulse window
    const elapsedSincePulse = t - pulseStart.current
    const inPulse = elapsedSincePulse >= 0 && elapsedSincePulse <= 0.7
    const baseEmissive = 1.4

    if (inPulse) {
      const pulseProgress = elapsedSincePulse / 0.7
      const strength = Math.sin(pulseProgress * Math.PI)
      mat.emissiveIntensity = baseEmissive + strength * 1.2
    } else {
      mat.emissiveIntensity += (baseEmissive - mat.emissiveIntensity) * 0.08
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0.2, 0]}>
      <sphereGeometry args={[1.2, 48, 48]} />
      <meshStandardMaterial
        emissive={color}
        emissiveIntensity={1.4}
        color={color.clone().multiplyScalar(0.35)}
        roughness={0.2}
        metalness={0.5}
      />
    </mesh>
  )
}

