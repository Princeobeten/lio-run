'use client'

import { useEffect } from 'react'
import dynamic from 'next/dynamic'
import { useAuth } from '@/lib/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useGameStore } from '@/lib/store/gameStore'

// Dynamically import 3D components to prevent SSR issues with Three.js
const GameScene = dynamic(() => import('@/components/game/GameScene'), {
  ssr: false,
  loading: () => (
    <div className="w-screen h-screen flex items-center justify-center bg-black">
      <div className="text-white text-2xl">Loading 3D scene...</div>
    </div>
  ),
})

const GameHUD = dynamic(() => import('@/components/game/GameHUD'), { ssr: false })
const GameMenu = dynamic(() => import('@/components/game/GameMenu'), { ssr: false })
const GameOver = dynamic(() => import('@/components/game/GameOver'), { ssr: false })
const PauseMenu = dynamic(() => import('@/components/game/PauseMenu'), { ssr: false })
const MobileControls = dynamic(() => import('@/components/game/MobileControls'), { ssr: false })

export default function GamePage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const gameState = useGameStore((state) => state.gameState)
  const setGameState = useGameStore((state) => state.setGameState)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  // Pause game on ESC or P key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        if (gameState === 'playing') {
          setGameState('paused')
        } else if (gameState === 'paused') {
          setGameState('playing')
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [gameState, setGameState])

  if (loading) {
    return (
      <div className="w-screen h-screen flex items-center justify-center bg-black">
        <div className="text-white text-2xl">Loading game...</div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="w-screen h-screen relative overflow-hidden touch-none">
      <GameScene />
      <GameHUD />
      <MobileControls />
      
      {gameState === 'menu' && <GameMenu />}
      {gameState === 'paused' && <PauseMenu />}
      {gameState === 'gameOver' && <GameOver />}
    </div>
  )
}

