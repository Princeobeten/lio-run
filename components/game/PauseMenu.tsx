'use client'

import { useGameStore } from '@/lib/store/gameStore'
import { useRouter } from 'next/navigation'

export default function PauseMenu() {
  const setGameState = useGameStore((state) => state.setGameState)
  const resetGame = useGameStore((state) => state.resetGame)
  const router = useRouter()

  const handleResume = () => {
    setGameState('playing')
  }

  const handleRestart = () => {
    resetGame()
    setGameState('playing')
  }

  const handleMainMenu = () => {
    resetGame()
    setGameState('menu')
  }

  const handleQuit = () => {
    resetGame()
    router.push('/')
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 p-4">
      <div className="bg-gradient-to-br from-blue-600/90 to-purple-600/90 backdrop-blur-lg rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 max-w-md w-full mx-4 border-2 sm:border-4 border-white/30 shadow-2xl">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 sm:mb-8">⏸️ Paused</h2>

          <div className="space-y-2.5 sm:space-y-3">
            <button
              onClick={handleResume}
              className="w-full py-3 sm:py-4 px-6 sm:px-8 bg-white text-purple-600 rounded-xl sm:rounded-2xl font-bold text-lg sm:text-xl hover:bg-white/90 transition-all duration-200 transform hover:scale-105 shadow-xl"
            >
              ▶️ Resume
            </button>

            <button
              onClick={handleRestart}
              className="w-full py-2.5 sm:py-3 px-6 sm:px-8 bg-white/20 text-white rounded-xl sm:rounded-2xl font-semibold text-base sm:text-lg hover:bg-white/30 transition-all border-2 border-white/30"
            >
              🔄 Restart
            </button>

            <button
              onClick={handleMainMenu}
              className="w-full py-2.5 sm:py-3 px-6 sm:px-8 bg-white/20 text-white rounded-xl sm:rounded-2xl font-semibold text-base sm:text-lg hover:bg-white/30 transition-all border-2 border-white/30"
            >
              📋 Main Menu
            </button>

            <button
              onClick={handleQuit}
              className="w-full py-2.5 sm:py-3 px-6 sm:px-8 bg-red-500/60 text-white rounded-xl sm:rounded-2xl font-semibold text-base sm:text-lg hover:bg-red-500/80 transition-all border-2 border-red-400/30"
            >
              🏠 Quit to Home
            </button>
          </div>

          <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-white/20">
            <p className="text-white/70 text-xs sm:text-sm">
              Press <kbd className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-white/20 rounded text-xs sm:text-sm">ESC</kbd> or{' '}
              <kbd className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-white/20 rounded text-xs sm:text-sm">P</kbd> to resume
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
