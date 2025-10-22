'use client'

import { useEffect, useState, useRef } from 'react'
import { useGameStore } from '@/lib/store/gameStore'
import { useAuth } from '@/lib/context/AuthContext'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { getSoundManager } from '@/lib/utils/sounds'

export default function GameOver() {
  const score = useGameStore((state) => state.score)
  const coins = useGameStore((state) => state.coins)
  const distance = useGameStore((state) => state.distance)
  const setGameState = useGameStore((state) => state.setGameState)
  const resetGame = useGameStore((state) => state.resetGame)
  const { user } = useAuth()
  const [saved, setSaved] = useState(false)
  const [highScore, setHighScore] = useState(0)
  const supabase = createClient()
  const soundManager = useRef(getSoundManager())

  // Play game over sound once
  useEffect(() => {
    soundManager.current.playGameOver()
  }, [])

  useEffect(() => {
    const saveGameSession = async () => {
      if (!user || saved) return

      setSaved(true) // Set immediately to prevent double save
      const savingToast = toast.loading('Saving your progress...')

      try {
        // Save game session
        await supabase.from('game_sessions').insert({
          user_id: user.id,
          score,
          coins_collected: coins,
          duration: Math.floor(distance / 5),
        })

        // Get and update profile - Fixed query syntax
        const { data: profile, error: fetchError } = await supabase
          .from('profiles')
          .select('total_coins, high_score')
          .eq('id', user.id)
          .single()

        if (fetchError) {
          console.error('Error fetching profile:', fetchError)
          throw fetchError
        }

        if (profile) {
          setHighScore(profile.high_score || 0)
          
          const newHighScore = Math.max(score, profile.high_score || 0)
          const newTotalCoins = (profile.total_coins || 0) + coins
          const isNewHighScore = score > (profile.high_score || 0)

          const { error: updateError } = await supabase
            .from('profiles')
            .update({
              total_coins: newTotalCoins,
              high_score: newHighScore,
              updated_at: new Date().toISOString(),
            })
            .eq('id', user.id)

          if (updateError) {
            console.error('Error updating profile:', updateError)
            throw updateError
          }

          if (isNewHighScore) {
            toast.success('🎉 New high score saved!', { id: savingToast })
          } else {
            toast.success('Progress saved!', { id: savingToast })
          }
        }
      } catch (error) {
        console.error('Error saving game session:', error)
        toast.error('Failed to save progress', { id: savingToast })
        setSaved(false) // Reset on error
      }
    }

    saveGameSession()
  }, [user])

  const handlePlayAgain = () => {
    resetGame()
    setGameState('playing')
    setSaved(false)
  }

  const handleMainMenu = () => {
    resetGame()
    setGameState('menu')
    setSaved(false)
  }

  const isNewHighScore = score > highScore

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-md z-50 p-4">
      <div className="bg-gradient-to-br from-red-600/90 to-purple-600/90 backdrop-blur-lg rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 max-w-2xl w-full mx-4 border-2 sm:border-4 border-white/30 shadow-2xl overflow-y-auto max-h-[90vh]">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-2 sm:mb-3 drop-shadow-2xl">
            Game Over!
          </h1>
          
          {isNewHighScore && highScore > 0 && (
            <div className="mb-4 sm:mb-6 py-2 sm:py-3 px-4 sm:px-6 bg-yellow-500/30 border-2 border-yellow-400 rounded-xl sm:rounded-2xl">
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-yellow-300 animate-pulse">
                🎉 New High Score! 🎉
              </p>
            </div>
          )}

          <div className="bg-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 mb-6 sm:mb-8 space-y-3 sm:space-y-4">
            <div className="flex justify-between items-center border-b border-white/20 pb-2 sm:pb-3">
              <span className="text-lg sm:text-xl md:text-2xl text-white/80">Score</span>
              <span className="text-2xl sm:text-2xl md:text-3xl font-bold text-white">{score}</span>
            </div>
            
            <div className="flex justify-between items-center border-b border-white/20 pb-2 sm:pb-3">
              <span className="text-lg sm:text-xl md:text-2xl text-white/80">Coins</span>
              <span className="text-2xl sm:text-2xl md:text-3xl font-bold text-yellow-400">{coins} 🪙</span>
            </div>
            
            <div className="flex justify-between items-center border-b border-white/20 pb-2 sm:pb-3">
              <span className="text-lg sm:text-xl md:text-2xl text-white/80">Distance</span>
              <span className="text-2xl sm:text-2xl md:text-3xl font-bold text-white">{distance}m</span>
            </div>

            {highScore > 0 && (
              <div className="flex justify-between items-center pt-2 sm:pt-3">
                <span className="text-base sm:text-lg md:text-xl text-white/80">High Score</span>
                <span className="text-xl sm:text-xl md:text-2xl font-bold text-green-400">{Math.max(highScore, score)}</span>
              </div>
            )}
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            <button
              onClick={handlePlayAgain}
              className="w-full py-3 sm:py-4 px-6 sm:px-8 bg-white text-purple-600 rounded-xl sm:rounded-2xl font-bold text-lg sm:text-xl hover:bg-white/90 transition-all duration-200 transform hover:scale-105 shadow-2xl"
            >
              🔄 Play Again
            </button>

            <button
              onClick={handleMainMenu}
              className="w-full py-2.5 sm:py-3 px-6 sm:px-8 bg-white/20 text-white rounded-xl sm:rounded-2xl font-semibold text-base sm:text-lg hover:bg-white/30 transition-all duration-200 border-2 border-white/30"
            >
              📋 Main Menu
            </button>

            <Link
              href="/"
              className="block w-full py-2.5 sm:py-3 px-6 sm:px-8 bg-white/10 text-white rounded-xl sm:rounded-2xl font-semibold text-base sm:text-lg hover:bg-white/20 transition-all duration-200 border-2 border-white/20"
            >
              🏠 Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
