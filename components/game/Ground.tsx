'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore } from '@/lib/store/gameStore'

export default function Ground() {
  const groundRef = useRef<THREE.Mesh>(null)
  const speed = useGameStore((state) => state.speed)
  const gameState = useGameStore((state) => state.gameState)

  useFrame((state, delta) => {
    if (gameState !== 'playing' || !groundRef.current) {
      // Pause: Don't animate ground
      return
    }

    // Move the ground texture to create endless effect
    const texture = (groundRef.current.material as THREE.MeshStandardMaterial).map
    if (texture) {
      texture.offset.y -= speed * delta * 0.05
    }
  })

  return (
    <group>
      {/* Main ground plane */}
      <mesh
        ref={groundRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[16, 100]} />
        <meshStandardMaterial
          color="#3a7d44"
          roughness={0.8}
        >
          <primitive
            attach="map"
            object={(() => {
              const texture = new THREE.Texture()
              const canvas = document.createElement('canvas')
              canvas.width = 256
              canvas.height = 256
              const ctx = canvas.getContext('2d')!
              
              // Create a grid pattern
              ctx.fillStyle = '#3a7d44'
              ctx.fillRect(0, 0, 256, 256)
              ctx.strokeStyle = '#2d6336'
              ctx.lineWidth = 2
              
              for (let i = 0; i <= 256; i += 32) {
                ctx.beginPath()
                ctx.moveTo(i, 0)
                ctx.lineTo(i, 256)
                ctx.stroke()
                
                ctx.beginPath()
                ctx.moveTo(0, i)
                ctx.lineTo(256, i)
                ctx.stroke()
              }
              
              texture.image = canvas
              texture.needsUpdate = true
              texture.wrapS = THREE.RepeatWrapping
              texture.wrapT = THREE.RepeatWrapping
              texture.repeat.set(4, 20)
              
              return texture
            })()}
          />
        </meshStandardMaterial>
      </mesh>

      {/* Side walls */}
      <mesh position={[-8, 2, 0]} receiveShadow>
        <boxGeometry args={[0.5, 4, 100]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
      
      <mesh position={[8, 2, 0]} receiveShadow>
        <boxGeometry args={[0.5, 4, 100]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
    </group>
  )
}

