'use client'

import { Environment, Lightformer, Sparkles } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

function PaperPlaneModel({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null)
  const orbitRef = useRef<THREE.Group>(null)

  const planeGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry()
    // Classic folded paper-plane vertices: nose at +Z, tail at -Z
    const nose = [0, 0.08, 1.85]
    const tailCenter = [0, 0.02, -1.25]
    const keelBottom = [0, -0.52, -0.88]
    const leftWingTip = [-1.55, 0.24, -1.15]
    const rightWingTip = [1.55, 0.24, -1.15]
    const leftFold = [-0.28, -0.02, -1.18]
    const rightFold = [0.28, -0.02, -1.18]

    const vertices = new Float32Array([
      // Left outer wing
      ...nose, ...leftWingTip, ...leftFold,
      // Right outer wing
      ...nose, ...rightFold, ...rightWingTip,
      // Left inner keel
      ...nose, ...leftFold, ...keelBottom,
      // Right inner keel
      ...nose, ...keelBottom, ...rightFold,
      // Tail stabilizer bridge
      ...tailCenter, ...keelBottom, ...leftFold,
      ...tailCenter, ...rightFold, ...keelBottom,
    ])

    geom.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
    geom.computeVertexNormals()
    return geom
  }, [])

  useEffect(() => {
    return () => {
      planeGeometry.dispose()
    }
  }, [planeGeometry])

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const t = state.clock.elapsedTime

    if (groupRef.current) {
      const targetRotX = -0.22 + pointer.current.y * 0.14 + Math.sin(t * 0.65) * 0.04
      const targetRotY = -0.58 + pointer.current.x * 0.22 + Math.cos(t * 0.45) * 0.07
      const targetRotZ = 0.14 - pointer.current.x * 0.08 + Math.sin(t * 0.55) * 0.035

      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, delta * 2.5)
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, delta * 2.5)
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, delta * 2.5)
      groupRef.current.position.y = Math.sin(t * 0.85) * 0.14
    }

    if (orbitRef.current) {
      orbitRef.current.rotation.z += delta * 0.08
      orbitRef.current.rotation.y = Math.sin(t * 0.25) * 0.18
    }
  })

  return (
    <group position={[0.15, 0.05, 0]}>
      <group ref={groupRef} scale={1.12}>
        <mesh geometry={planeGeometry} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#ff6a00"
            emissive="#521a00"
            emissiveIntensity={0.28}
            roughness={0.26}
            metalness={0.18}
            clearcoat={0.72}
            clearcoatRoughness={0.2}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Chrome orbit elements */}
      <group ref={orbitRef} rotation={[0.62, -0.35, 0.25]}>
        <mesh>
          <torusGeometry args={[2.35, 0.012, 16, 120, Math.PI * 1.15]} />
          <meshStandardMaterial color="#e6dfd5" metalness={0.92} roughness={0.16} />
        </mesh>
        <mesh rotation={[0.45, 0.8, 1.4]}>
          <torusGeometry args={[2.65, 0.008, 12, 100, Math.PI * 0.85]} />
          <meshStandardMaterial color="#b89882" metalness={0.88} roughness={0.22} />
        </mesh>
      </group>

      {/* Sparse orange particles */}
      <Sparkles
        count={24}
        scale={[6.2, 4.4, 3.6]}
        size={2.2}
        speed={0.28}
        opacity={0.65}
        color="#ff7e24"
      />
    </group>
  )
}

export default function HeroPlaneCanvas({
  active,
  pointer,
  onReady,
}: {
  active: boolean
  pointer: React.MutableRefObject<{ x: number; y: number }>
  onReady: () => void
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0.2, 5.4], fov: 38, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={() => onReady()}
      className="size-full"
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 4]} intensity={2.1} color="#fff2e6" />
      <directionalLight position={[-4, -2, 2]} intensity={0.95} color="#ff6a00" />
      <pointLight position={[1.5, 1.2, 3]} intensity={1.8} color="#ff8533" distance={10} />

      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.4} color="#fff4ea" position={[3, 4, 4]} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#ff6a00" position={[-4, -2, 2]} scale={[5, 2, 1]} />
        <Lightformer form="ring" intensity={0.9} color="#f5f3ef" position={[0, 5, -3]} scale={4} />
      </Environment>

      <PaperPlaneModel pointer={pointer} />
    </Canvas>
  )
}
