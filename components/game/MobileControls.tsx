'use client'

import { useRef } from 'react'
import { useGameStore } from '@/lib/store/gameStore'

export default function MobileControls() {
  const gameState = useGameStore((state) => state.gameState)
  const playerX = useGameStore((state) => state.playerX)
  const setPlayerX = useGameStore((state) => state.setPlayerX)
  const lastMoveTime = useRef(0)

  if (gameState !== 'playing') return null

  const handleMove = (direction: 'left' | 'right') => {
    // Prevent double-triggering with debounce
    const now = Date.now()
    if (now - lastMoveTime.current < 200) return
    lastMoveTime.current = now

    const laneWidth = 2.25
    const maxLanes = 2

    if (direction === 'left') {
      const newX = Math.max(playerX - laneWidth, -laneWidth * maxLanes)
      setPlayerX(newX)
    } else {
      const newX = Math.min(playerX + laneWidth, laneWidth * maxLanes)
      setPlayerX(newX)
    }
  }

  return (
    <div className="fixed bottom-8 left-0 right-0 flex justify-center gap-4 pointer-events-auto z-10 md:hidden">
      <button
        onTouchStart={(e) => {
          e.preventDefault()
          e.stopPropagation()
          handleMove('left')
        }}
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
        }}
        className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-full border-2 border-white/30 flex items-center justify-center text-white text-3xl font-bold active:bg-white/40 active:scale-95 transition-all shadow-xl touch-none select-none"
        aria-label="Move Left"
      >
        ←
      </button>
      
      <button
        onTouchStart={(e) => {
          e.preventDefault()
          e.stopPropagation()
          handleMove('right')
        }}
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
        }}
        className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-full border-2 border-white/30 flex items-center justify-center text-white text-3xl font-bold active:bg-white/40 active:scale-95 transition-all shadow-xl touch-none select-none"
        aria-label="Move Right"
      >
        →
      </button>
    </div>
  )
}
