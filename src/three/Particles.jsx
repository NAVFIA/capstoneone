import { Stars } from '@react-three/drei'

export function Particles() {
  return (
    <Stars
      radius={40}
      depth={30}
      count={900}
      factor={4}
      fade
      speed={0.3}
    />
  )
}

