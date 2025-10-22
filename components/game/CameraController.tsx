'use client'

import { useEffect, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export default function CameraController() {
  const { camera } = useThree()
  const [isMobile, setIsMobile] = useState(false)

  // Detect if mobile and adjust camera
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      
      // Type guard to check if camera is PerspectiveCamera
      if ('fov' in camera) {
        if (mobile) {
          // Mobile: Zoom out significantly more for all lanes to be visible
          camera.position.set(0, 12, 15)  // Much higher and farther back
          camera.fov = 75  // Wider field of view
          camera.updateProjectionMatrix()
        } else {
          // Desktop: Normal view
          camera.position.set(0, 5, 10)
          camera.fov = 60
          camera.updateProjectionMatrix()
        }
      }
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [camera])

  useFrame(() => {
    // Keep camera looking at center
    camera.lookAt(0, 0, 0)
  })

  return null
}

