'use client'

import { useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Sky, Environment } from '@react-three/drei'
import Player from './Player'
import Ground from './Ground'
import ObstacleManager from './ObstacleManager'
import CoinManager from './CoinManager'
import CameraController from './CameraController'
import { useGameStore } from '@/lib/store/gameStore'
import { getSoundManager } from '@/lib/utils/sounds'

export default function GameScene() {
  const gameState = useGameStore((state) => state.gameState)
  const soundManager = useRef(getSoundManager())

  useEffect(() => {
    if (gameState === 'playing') {
      soundManager.current.startBackgroundMusic()
    } else {
      soundManager.current.stopBackgroundMusic()
    }

    return () => {
      soundManager.current.stopBackgroundMusic()
    }
  }, [gameState])

  return (
    <Canvas
      camera={{ position: [0, 5, 10], fov: 60 }}
      shadows
      className="w-full h-full"
    >
      <Sky sunPosition={[100, 20, 100]} />
      <Environment preset="sunset" />
      
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      
      <CameraController />
      <Ground />
      <Player />
      
      {gameState === 'playing' && (
        <>
          <ObstacleManager />
          <CoinManager />
        </>
      )}
      
      {/* Uncomment for debugging camera controls */}
      {/* <OrbitControls /> */}
    </Canvas>
  )
}

