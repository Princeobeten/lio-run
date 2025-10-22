'use client'

import { useState, useEffect } from 'react'
import { useGameStore } from '@/lib/store/gameStore'
import { useAuth } from '@/lib/context/AuthContext'
import toast from 'react-hot-toast'

export default function GameHUD() {
  const gameState = useGameStore((state) => state.gameState)
  const score = useGameStore((state) => state.score)
  const coins = useGameStore((state) => state.coins)
  const health = useGameStore((state) => state.health)
  const distance = useGameStore((state) => state.distance)
  const speed = useGameStore((state) => state.speed)
  const { user, signOut } = useAuth()
  const [showHint, setShowHint] = useState(true)
  const setGameState = useGameStore((state) => state.setGameState)

  // Hide hint after 5 seconds
  useEffect(() => {
    if (gameState === 'playing') {
      const timer = setTimeout(() => {
        setShowHint(false)
      }, 5000)
      return () => clearTimeout(timer)
    } else {
      setShowHint(true)
    }
  }, [gameState])

  if (gameState !== 'playing' && gameState !== 'paused') {
    return null
  }

  return (
    <>
      {/* Pause Button - Always visible */}
      <button
        onClick={() => setGameState('paused')}
        className="absolute top-3 right-3 md:top-6 md:right-6 z-10 w-12 h-12 bg-black/60 backdrop-blur-sm rounded-full border-2 border-white/30 flex items-center justify-center text-white text-xl hover:bg-black/80 transition-all pointer-events-auto shadow-xl"
        aria-label="Pause Game"
      >
        ⏸️
      </button>

      {/* Mobile Compact HUD */}
      <div className="absolute top-0 left-0 right-0 p-3 md:p-6 pointer-events-none">
        {/* Mobile View - Compact Stats Bar */}
        <div className="md:hidden flex flex-col gap-2">
          {/* Top bar with critical stats */}
          <div className="bg-black/60 backdrop-blur-sm rounded-xl p-3 flex justify-between items-center pointer-events-auto">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <span className="text-lg">🏆</span>
                <span className="text-white text-sm font-bold">{score}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-lg">🪙</span>
                <span className="text-yellow-400 text-sm font-bold">{coins}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-lg">📏</span>
                <span className="text-white text-sm font-bold">{distance}m</span>
              </div>
            </div>
            
            {/* Health */}
            <div className="flex gap-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <span
                  key={i}
                  className={`text-xl ${i < health ? 'opacity-100' : 'opacity-20'}`}
                >
                  ❤️
                </span>
              ))}
            </div>
          </div>

          {/* Speed bar */}
          <div className="bg-black/60 backdrop-blur-sm rounded-lg px-3 py-2 pointer-events-auto">
            <div className="flex items-center gap-2">
              <span className="text-white/70 text-xs">Speed</span>
              <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all duration-300"
                  style={{ width: `${(speed / 15) * 100}%` }}
                />
              </div>
              <span className="text-white text-xs font-bold">{speed.toFixed(1)}x</span>
            </div>
          </div>
        </div>

        {/* Desktop View - Full Stats */}
        <div className="hidden md:block max-w-7xl mx-auto">
          <div className="flex justify-between items-start">
            {/* Left side - Stats */}
            <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-4 space-y-2 pointer-events-auto">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🏆</span>
                <div>
                  <div className="text-white/70 text-xs">Score</div>
                  <div className="text-white text-xl font-bold">{score}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="text-2xl">🪙</span>
                <div>
                  <div className="text-white/70 text-xs">Coins</div>
                  <div className="text-yellow-400 text-xl font-bold">{coins}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-2xl">📏</span>
                <div>
                  <div className="text-white/70 text-xs">Distance</div>
                  <div className="text-white text-xl font-bold">{distance}m</div>
                </div>
              </div>
            </div>

            {/* Right side - User & Health */}
            <div className="space-y-3">
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-4 pointer-events-auto">
                <div className="text-white/70 text-xs mb-1">Player</div>
                <div className="text-white text-sm font-medium">
                  {user?.email?.split('@')[0] || 'Guest'}
                </div>
                <button
                  onClick={() => {
                    toast.success('Logged out successfully')
                    signOut()
                  }}
                  className="mt-2 text-xs text-red-400 hover:text-red-300"
                >
                  Logout
                </button>
              </div>

              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-4">
                <div className="text-white/70 text-xs mb-2">Health</div>
                <div className="flex gap-2">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-3xl ${i < health ? 'opacity-100' : 'opacity-20'}`}
                    >
                      ❤️
                    </span>
                  ))}
                </div>
              </div>

              {/* Speed indicator */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-4">
                <div className="text-white/70 text-xs mb-1">Speed</div>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-white/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all duration-300"
                      style={{ width: `${(speed / 15) * 100}%` }}
                    />
                  </div>
                  <span className="text-white text-xs">{speed.toFixed(1)}x</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions hint - auto-hide after 5 seconds */}
        {showHint && (
          <div className="mt-4 md:mt-6 text-center animate-fade-in">
            <div className="inline-block bg-black/60 backdrop-blur-sm rounded-full px-4 md:px-6 py-2">
              <p className="text-white/80 text-xs md:text-sm">
                <span className="hidden md:inline">
                  Use <kbd className="px-2 py-1 bg-white/20 rounded">←</kbd>{' '}
                  <kbd className="px-2 py-1 bg-white/20 rounded">→</kbd> or{' '}
                  <kbd className="px-2 py-1 bg-white/20 rounded">A</kbd>{' '}
                  <kbd className="px-2 py-1 bg-white/20 rounded">D</kbd> to move
                </span>
                <span className="md:hidden">
                  Tap buttons below to move
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
