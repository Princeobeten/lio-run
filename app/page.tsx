'use client'

import Link from 'next/link'
import { useAuth } from '@/lib/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function Home() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && user) {
      router.push('/game')
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-500 to-red-500">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 p-4 sm:p-6 lg:p-8">
      <div className="text-center max-w-2xl w-full">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 drop-shadow-2xl">
          LiWu Run
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 sm:mb-12 drop-shadow-lg px-4">
          An Epic 3D Endless Runner Adventure
        </p>
        
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 sm:p-6 md:p-8 mb-8 sm:mb-12 border border-white/20">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">How to Play</h2>
          <ul className="text-left text-white/90 space-y-2 sm:space-y-3 text-sm sm:text-base md:text-lg">
            <li className="flex items-start">
              <span className="text-yellow-300 mr-2 sm:mr-3 text-lg sm:text-xl">⚡</span>
              <span>Use arrow keys or WASD to move your character</span>
            </li>
            <li className="flex items-start">
              <span className="text-yellow-300 mr-2 sm:mr-3 text-lg sm:text-xl">🪙</span>
              <span>Collect coins to increase your score</span>
            </li>
            <li className="flex items-start">
              <span className="text-yellow-300 mr-2 sm:mr-3 text-lg sm:text-xl">🚧</span>
              <span>Avoid obstacles or it's game over!</span>
            </li>
            <li className="flex items-start">
              <span className="text-yellow-300 mr-2 sm:mr-3 text-lg sm:text-xl">📈</span>
              <span>The game gets harder as you progress</span>
          </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
          <Link
            href="/login"
            className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-purple-600 rounded-xl font-bold text-lg sm:text-xl hover:bg-white/90 transition-all duration-200 transform hover:scale-105 shadow-2xl"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-6 sm:px-8 py-3 sm:py-4 bg-purple-600 text-white border-2 border-white rounded-xl font-bold text-lg sm:text-xl hover:bg-purple-700 transition-all duration-200 transform hover:scale-105 shadow-2xl"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  )
}
