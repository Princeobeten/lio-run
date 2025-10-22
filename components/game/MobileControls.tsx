'use client'

import { useGameStore } from '@/lib/store/gameStore'

export default function MobileControls() {
  const gameState = useGameStore((state) => state.gameState)
  const playerX = useGameStore((state) => state.playerX)
  const setPlayerX = useGameStore((state) => state.setPlayerX)

  if (gameState !== 'playing') return null

  const handleMove = (direction: 'left' | 'right') => {
    const laneWidth = 3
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
        onPointerDown={(e) => {
          e.preventDefault()
          handleMove('left')
        }}
        onTouchStart={(e) => {
          e.preventDefault()
          handleMove('left')
        }}
        className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-full border-2 border-white/30 flex items-center justify-center text-white text-3xl font-bold active:bg-white/40 active:scale-95 transition-all shadow-xl"
        aria-label="Move Left"
      >
        ←
      </button>
      
      <button
        onPointerDown={(e) => {
          e.preventDefault()
          handleMove('right')
        }}
        onTouchStart={(e) => {
          e.preventDefault()
          handleMove('right')
        }}
        className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-full border-2 border-white/30 flex items-center justify-center text-white text-3xl font-bold active:bg-white/40 active:scale-95 transition-all shadow-xl"
        aria-label="Move Right"
      >
        →
      </button>
    </div>
  )
}
