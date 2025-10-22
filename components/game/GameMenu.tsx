'use client'

import { useGameStore } from '@/lib/store/gameStore'
import { useAuth } from '@/lib/context/AuthContext'
import Link from 'next/link'

export default function GameMenu() {
  const setGameState = useGameStore((state) => state.setGameState)
  const resetGame = useGameStore((state) => state.resetGame)
  const { user } = useAuth()

  const handleStartGame = () => {
    resetGame()
    setGameState('playing')
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50 p-4">
      <div className="bg-gradient-to-br from-purple-600/90 to-pink-600/90 backdrop-blur-lg rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 max-w-2xl w-full mx-4 border-2 sm:border-4 border-white/30 shadow-2xl overflow-y-auto max-h-[90vh]">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-3 sm:mb-4 drop-shadow-2xl">
            LiWu Run
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-6 sm:mb-8">
            Welcome, {user?.email?.split('@')[0] || 'Player'}!
          </p>

          <div className="bg-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">🎮 Controls</h2>
            <ul className="space-y-2 text-white/90 text-sm sm:text-base md:text-lg">
              <li>• Use <strong>Arrow Keys</strong> or <strong>A/D</strong> to move left and right</li>
              <li>• Collect <strong className="text-yellow-300">coins</strong> to increase your score</li>
              <li>• Avoid <strong className="text-red-400">obstacles</strong> to stay alive</li>
              <li>• The game speeds up as you progress!</li>
            </ul>
          </div>

          <button
            onClick={handleStartGame}
            className="w-full py-4 sm:py-5 px-6 sm:px-8 bg-white text-purple-600 rounded-xl sm:rounded-2xl font-bold text-xl sm:text-2xl hover:bg-white/90 transition-all duration-200 transform hover:scale-105 shadow-2xl mb-3 sm:mb-4"
          >
            🚀 Start Game
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mb-3 sm:mb-4">
            <Link
              href="/leaderboard"
              className="block w-full py-2.5 sm:py-3 px-4 sm:px-6 bg-yellow-500/80 text-white rounded-xl sm:rounded-2xl font-semibold text-base sm:text-lg hover:bg-yellow-500 transition-all duration-200 border-2 border-yellow-400/50 text-center"
            >
              🏆 Leaderboard
            </Link>
            
            <Link
              href="/profile"
              className="block w-full py-2.5 sm:py-3 px-4 sm:px-6 bg-blue-500/80 text-white rounded-xl sm:rounded-2xl font-semibold text-base sm:text-lg hover:bg-blue-500 transition-all duration-200 border-2 border-blue-400/50 text-center"
            >
              👤 Profile
            </Link>
          </div>

          <Link
            href="/"
            className="block w-full py-2.5 sm:py-3 px-6 sm:px-8 bg-white/20 text-white rounded-xl sm:rounded-2xl font-semibold text-base sm:text-lg hover:bg-white/30 transition-all duration-200 border-2 border-white/30"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
