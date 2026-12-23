"use client"

import { MeshDistortMaterial, Sphere } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import { useDesktopEffects } from "../useDesktopEffects"

type ShapeProps = { active: boolean }

const SHAPE_FADE_MS = 900

const Shape = ({ active }: ShapeProps) => {
  const desktopEffects = useDesktopEffects()
  const segments = desktopEffects ? 64 : 32
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={desktopEffects ? [1, 1.5] : 1}
      gl={{ powerPreference: "low-power" }}
      onCreated={({ gl }) => {
        gl.domElement.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: SHAPE_FADE_MS,
          easing: "ease-in-out"
        })
      }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[2, 2, 1]} intensity={0.8} />
      <Sphere args={[1, segments, segments]} scale={2.4}>
        <MeshDistortMaterial
          color="#DB8B9B"
          distort={0.4}
          speed={2}
          roughness={0.1}
        />
      </Sphere>
    </Canvas>
  )
}

export default Shape
