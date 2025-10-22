'use client'

import { useRef, useEffect, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGameStore } from '@/lib/store/gameStore'
import * as THREE from 'three'

export default function CameraController() {
  const { camera } = useThree()
  const playerX = useGameStore((state) => state.playerX)
  const [isMobile, setIsMobile] = useState(false)
  const targetX = useRef(0)

  // Detect if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useFrame((state, delta) => {
    if (!isMobile) {
      // Desktop: Keep camera centered
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, delta * 5)
      camera.lookAt(0, 0, 0)
      return
    }

    // Mobile: Follow player horizontally with smooth lerp
    targetX.current = playerX
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX.current, delta * 8)
    
    // Keep camera looking at the player's position
    camera.lookAt(playerX, 0, 0)
  })

  return null
}

