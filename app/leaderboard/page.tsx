'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/lib/context/AuthContext'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import type { Profile } from '@/lib/types/database.types'

export default function LeaderboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [leaderboard, setLeaderboard] = useState<Profile[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .order('high_score', { ascending: false })
          .limit(10)

        if (error) throw error
        setLeaderboard(data || [])
      } catch (error) {
        console.error('Error fetching leaderboard:', error)
      } finally {
        setLoadingData(false)
      }
    }

    if (user) {
      fetchLeaderboard()
    }
  }, [user, supabase])

  if (loading || loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-500 to-red-500">
        <div className="text-white text-2xl">Loading leaderboard...</div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <Link
            href="/game"
            className="px-6 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-all border-2 border-white/30"
          >
            ← Back to Game
          </Link>
          <Link
            href="/"
            className="px-6 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-all border-2 border-white/30"
          >
            🏠 Home
          </Link>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
          <h1 className="text-5xl font-bold text-white mb-8 text-center">
            🏆 Leaderboard
          </h1>

          {leaderboard.length === 0 ? (
            <div className="text-center text-white/80 py-12">
              <p className="text-xl">No scores yet. Be the first to play!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {leaderboard.map((profile, index) => (
                <div
                  key={profile.id}
                  className={`flex items-center justify-between p-4 rounded-2xl transition-all ${
                    profile.id === user.id
                      ? 'bg-yellow-500/30 border-2 border-yellow-400'
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-3xl font-bold text-white/80 w-12 text-center">
                      {index === 0 && '🥇'}
                      {index === 1 && '🥈'}
                      {index === 2 && '🥉'}
                      {index > 2 && `#${index + 1}`}
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-semibold text-white">
                          {profile.username || profile.id.substring(0, 8)}
                        </span>
                        {profile.id === user.id && (
                          <span className="px-2 py-1 bg-green-500/30 text-green-300 text-xs rounded-full">
                            You
                          </span>
                        )}
                      </div>
                      <div className="text-white/70 text-sm">
                        Total Coins: {profile.total_coins} 🪙
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-bold text-white">
                      {profile.high_score}
                    </div>
                    <div className="text-white/70 text-xs">High Score</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-white/20">
            <div className="text-center">
              <Link
                href="/profile"
                className="inline-block px-8 py-4 bg-white text-purple-600 rounded-xl font-bold text-lg hover:bg-white/90 transition-all duration-200 transform hover:scale-105 shadow-xl"
              >
                View Your Profile
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

