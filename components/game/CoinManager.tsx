'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore } from '@/lib/store/gameStore'
import { getSoundManager } from '@/lib/utils/sounds'

interface Coin {
  id: number
  position: THREE.Vector3
}

export default function CoinManager() {
  const [coins, setCoins] = useState<Coin[]>([])
  const nextId = useRef(0)
  const spawnTimer = useRef(0)
  const soundManager = useRef(getSoundManager())
  
  const speed = useGameStore((state) => state.speed)
  const gameState = useGameStore((state) => state.gameState)
  const playerX = useGameStore((state) => state.playerX)
  const collectCoin = useGameStore((state) => state.collectCoin)

  useFrame((state, delta) => {
    if (gameState !== 'playing') {
      // Pause: Don't update anything
      return
    }

    // Spawn coins
    spawnTimer.current += delta
    const spawnInterval = 2
    
    if (spawnTimer.current > spawnInterval) {
      spawnTimer.current = 0
      
      const lanes = [-4.5, -2.25, 0, 2.25, 4.5]
      const randomLane = lanes[Math.floor(Math.random() * lanes.length)]
      
      // Sometimes spawn a line of coins
      if (Math.random() > 0.5) {
        for (let i = 0; i < 3; i++) {
          setCoins((prev) => [
            ...prev,
            {
              id: nextId.current++,
              position: new THREE.Vector3(randomLane, 1.3, -20 - i * 2),
            },
          ])
        }
      } else {
        setCoins((prev) => [
          ...prev,
          {
            id: nextId.current++,
            position: new THREE.Vector3(randomLane, 1.3, -20),
          },
        ])
      }
    }

    // Move and check collisions
    setCoins((prev) =>
      prev
        .map((coin) => ({
          ...coin,
          position: new THREE.Vector3(
            coin.position.x,
            coin.position.y,
            coin.position.z + speed * delta
          ),
        }))
        .filter((coin) => {
          // Check collision with player (z between 4 and 6, x within 1.5 units)
          const isColliding = 
            coin.position.z >= 4 && 
            coin.position.z <= 6 && 
            Math.abs(coin.position.x - playerX) < 1.5
          
          if (isColliding) {
            soundManager.current.playCoinCollect()
            collectCoin()
            return false // Remove coin
          }
          
          // Remove if too far
          return coin.position.z < 15
        })
    )
  })

  return (
    <>
      {coins.map((coin) => (
        <Coin key={coin.id} position={coin.position} />
      ))}
    </>
  )
}

function Coin({ position }: { position: THREE.Vector3 }) {
  const meshRef = useRef<THREE.Group>(null)
  const gameState = useGameStore((state) => state.gameState)

  useFrame((state) => {
    if (!meshRef.current || gameState !== 'playing') return
    meshRef.current.rotation.y += 0.05
    meshRef.current.position.y = position.y + Math.sin(state.clock.elapsedTime * 3) * 0.1
  })

  return (
    <group ref={meshRef} position={position} scale={0.8}>
      <mesh castShadow>
        <cylinderGeometry args={[0.4, 0.4, 0.1, 16]} />
        <meshStandardMaterial color="#ffd700" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.35, 0.4, 16]} />
        <meshStandardMaterial color="#ffed4e" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Glow effect */}
      <pointLight position={[0, 0, 0]} intensity={0.5} distance={2} color="#ffd700" />
    </group>
  )
}
