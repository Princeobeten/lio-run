'use client'

import { useRef, useEffect, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore } from '@/lib/store/gameStore'

export default function Player() {
  const meshRef = useRef<THREE.Group>(null)
  const leftLegRef = useRef<THREE.Mesh>(null)
  const rightLegRef = useRef<THREE.Mesh>(null)
  const leftArmRef = useRef<THREE.Mesh>(null)
  const rightArmRef = useRef<THREE.Mesh>(null)
  
  const gameState = useGameStore((state) => state.gameState)
  const playerX = useGameStore((state) => state.playerX)
  const setPlayerX = useGameStore((state) => state.setPlayerX)
  const playerHit = useGameStore((state) => state.playerHit)
  const playerCollectCoin = useGameStore((state) => state.playerCollectCoin)
  const setPlayerHit = useGameStore((state) => state.setPlayerHit)
  const setPlayerCollectCoin = useGameStore((state) => state.setPlayerCollectCoin)

  const targetPosition = useRef({ x: 0 })
  const [currentX, setCurrentX] = useState(0)
  
  // Effect timers
  const hitTimer = useRef(0)
  const coinTimer = useRef(0)

  // Sync target position with store when playerX changes externally (mobile controls)
  useEffect(() => {
    targetPosition.current.x = playerX
  }, [playerX])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'playing') return

      const laneWidth = 2.25
      const maxLanes = 2

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        const newX = Math.max(targetPosition.current.x - laneWidth, -laneWidth * maxLanes)
        targetPosition.current.x = newX
        setPlayerX(newX)
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        const newX = Math.min(targetPosition.current.x + laneWidth, laneWidth * maxLanes)
        targetPosition.current.x = newX
        setPlayerX(newX)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [gameState, setPlayerX])

  useFrame((state, delta) => {
    if (!meshRef.current) return

    // Only allow movement and animation when playing
    if (gameState === 'playing') {
      // Smooth movement to target position
      const lerpSpeed = 10
      const newX = THREE.MathUtils.lerp(currentX, targetPosition.current.x, delta * lerpSpeed)
      setCurrentX(newX)

      meshRef.current.position.x = newX
      meshRef.current.position.z = 5

      // Bobbing animation
      const time = state.clock.elapsedTime
      meshRef.current.position.y = 1 + Math.sin(time * 5) * 0.1
      
      // Running animation - swing arms and legs
      if (leftLegRef.current && rightLegRef.current) {
        const legSwing = Math.sin(time * 10) * 0.3
        leftLegRef.current.rotation.x = legSwing
        rightLegRef.current.rotation.x = -legSwing
      }
      
      if (leftArmRef.current && rightArmRef.current) {
        const armSwing = Math.sin(time * 10) * 0.4
        leftArmRef.current.rotation.x = -armSwing
        rightArmRef.current.rotation.x = armSwing
      }
    }

    // Handle hit effect (blinking)
    if (playerHit) {
      hitTimer.current += delta
      if (hitTimer.current > 0.5) {
        setPlayerHit(false)
        hitTimer.current = 0
      }
    }

    // Handle coin collect effect (glow)
    if (playerCollectCoin) {
      coinTimer.current += delta
      if (coinTimer.current > 0.3) {
        setPlayerCollectCoin(false)
        coinTimer.current = 0
      }
    }
  })

  const isBlinking = playerHit && Math.floor(Date.now() / 100) % 2 === 0
  const isGlowing = playerCollectCoin

  return (
    <group ref={meshRef} position={[0, 1, 5]} rotation={[0, Math.PI, 0]} scale={0.9}>
      {/* Glow effect for coin collection */}
      {isGlowing && (
        <pointLight position={[0, 0.5, 0]} intensity={2} distance={3} color="#ffd700" />
      )}

      {/* Body */}
      <mesh castShadow position={[0, 0.5, 0]}>
        <boxGeometry args={[0.8, 1, 0.6]} />
        <meshStandardMaterial 
          color={isBlinking ? "#ff0000" : "#4a90e2"} 
          emissive={isGlowing ? "#ffd700" : "#000000"}
          emissiveIntensity={isGlowing ? 0.5 : 0}
        />
      </mesh>

      {/* Head */}
      <mesh castShadow position={[0, 1.3, 0]}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshStandardMaterial 
          color={isBlinking ? "#ff9999" : "#ffcc99"}
          emissive={isGlowing ? "#ffd700" : "#000000"}
          emissiveIntensity={isGlowing ? 0.3 : 0}
        />
      </mesh>

      {/* Eyes */}
      <mesh castShadow position={[-0.15, 1.35, 0.35]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh castShadow position={[0.15, 1.35, 0.35]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      {/* Arms - with running animation */}
      <mesh ref={leftArmRef} castShadow position={[-0.5, 0.5, 0]} rotation={[0, 0, Math.PI / 6]}>
        <boxGeometry args={[0.2, 0.8, 0.2]} />
        <meshStandardMaterial 
          color={isBlinking ? "#ff0000" : "#4a90e2"}
          emissive={isGlowing ? "#ffd700" : "#000000"}
          emissiveIntensity={isGlowing ? 0.5 : 0}
        />
      </mesh>
      <mesh ref={rightArmRef} castShadow position={[0.5, 0.5, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <boxGeometry args={[0.2, 0.8, 0.2]} />
        <meshStandardMaterial 
          color={isBlinking ? "#ff0000" : "#4a90e2"}
          emissive={isGlowing ? "#ffd700" : "#000000"}
          emissiveIntensity={isGlowing ? 0.5 : 0}
        />
      </mesh>

      {/* Legs - with running animation */}
      <mesh ref={leftLegRef} castShadow position={[-0.25, -0.3, 0]}>
        <boxGeometry args={[0.3, 0.6, 0.3]} />
        <meshStandardMaterial 
          color={isBlinking ? "#ff0000" : "#2c5282"}
          emissive={isGlowing ? "#ffd700" : "#000000"}
          emissiveIntensity={isGlowing ? 0.5 : 0}
        />
      </mesh>
      <mesh ref={rightLegRef} castShadow position={[0.25, -0.3, 0]}>
        <boxGeometry args={[0.3, 0.6, 0.3]} />
        <meshStandardMaterial 
          color={isBlinking ? "#ff0000" : "#2c5282"}
          emissive={isGlowing ? "#ffd700" : "#000000"}
          emissiveIntensity={isGlowing ? 0.5 : 0}
        />
      </mesh>
    </group>
  )
}
