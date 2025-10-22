'use client'

import { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore } from '@/lib/store/gameStore'
import { getSoundManager } from '@/lib/utils/sounds'

interface Obstacle {
  id: number
  position: THREE.Vector3
  type: 'box' | 'cone' | 'cylinder'
}

export default function ObstacleManager() {
  const [obstacles, setObstacles] = useState<Obstacle[]>([])
  const nextId = useRef(0)
  const spawnTimer = useRef(0)
  const lastSpeedIncrease = useRef(0)
  const soundManager = useRef(getSoundManager())
  
  const speed = useGameStore((state) => state.speed)
  const gameState = useGameStore((state) => state.gameState)
  const playerX = useGameStore((state) => state.playerX)
  const takeDamage = useGameStore((state) => state.takeDamage)
  const increaseSpeed = useGameStore((state) => state.increaseSpeed)
  const updateDistance = useGameStore((state) => state.updateDistance)
  
  const distance = useRef(0)

  useFrame((state, delta) => {
    if (gameState !== 'playing') {
      // Pause: Don't update anything
      return
    }

    // Update distance
    const newDistance = distance.current + speed * delta
    distance.current = newDistance
    const floorDistance = Math.floor(newDistance)
    updateDistance(floorDistance)

    // Increase difficulty over time (only once per 50m)
    if (floorDistance > 0 && floorDistance % 50 === 0 && floorDistance !== lastSpeedIncrease.current) {
      lastSpeedIncrease.current = floorDistance
      increaseSpeed()
    }

    // Spawn obstacles
    spawnTimer.current += delta
    const spawnInterval = Math.max(1.5 - speed * 0.05, 0.8)
    
    if (spawnTimer.current > spawnInterval) {
      spawnTimer.current = 0
      
      const lanes = [-4.5, -2.25, 0, 2.25, 4.5]
      const randomLane = lanes[Math.floor(Math.random() * lanes.length)]
      const types: Array<'box' | 'cone' | 'cylinder'> = ['box', 'cone', 'cylinder']
      const randomType = types[Math.floor(Math.random() * types.length)]
      
      setObstacles((prev) => [
        ...prev,
        {
          id: nextId.current++,
          position: new THREE.Vector3(randomLane, 0.4, -20),
          type: randomType,
        },
      ])
    }

    // Move and check collisions
    setObstacles((prev) =>
      prev
        .map((obs) => ({
          ...obs,
          position: new THREE.Vector3(
            obs.position.x,
            obs.position.y,
            obs.position.z + speed * delta
          ),
        }))
        .filter((obs) => {
          // Check collision with player (z between 4 and 6, x within 1.2 units)
          const isColliding = 
            obs.position.z >= 4 && 
            obs.position.z <= 6 && 
            Math.abs(obs.position.x - playerX) < 1.2
          
          if (isColliding) {
            soundManager.current.playObstacleHit()
            takeDamage()
            return false // Remove obstacle
          }
          
          // Remove if too far
          return obs.position.z < 15
        })
    )
  })

  return (
    <>
      {obstacles.map((obstacle) => (
        <Obstacle key={obstacle.id} {...obstacle} />
      ))}
    </>
  )
}

function Obstacle({ position, type }: Obstacle) {
  const meshRef = useRef<THREE.Mesh>(null)
  const gameState = useGameStore((state) => state.gameState)

  useFrame((state) => {
    if (!meshRef.current || gameState !== 'playing') return
    meshRef.current.rotation.y += 0.02
  })

  return (
    <mesh ref={meshRef} position={position} castShadow scale={0.8}>
      {type === 'box' && <boxGeometry args={[1, 1, 1]} />}
      {type === 'cone' && <coneGeometry args={[0.6, 1.5, 8]} />}
      {type === 'cylinder' && <cylinderGeometry args={[0.5, 0.5, 1.5, 8]} />}
      <meshStandardMaterial color="#ff4444" />
    </mesh>
  )
}
