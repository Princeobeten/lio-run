'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/lib/context/AuthContext'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import type { Profile, GameSession } from '@/lib/types/database.types'

export default function ProfilePage() {
  const { user, loading, signOut } = useAuth()
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [recentGames, setRecentGames] = useState<GameSession[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  useEffect(() => {
    const fetchProfileData = async () => {
      if (!user) return

      try {
        // Fetch profile
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single()

        if (profileError) throw profileError
        setProfile(profileData)

        // Fetch recent game sessions
        const { data: gamesData, error: gamesError } = await supabase
          .from('game_sessions')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(10)

        if (gamesError) throw gamesError
        setRecentGames(gamesData || [])
      } catch (error) {
        console.error('Error fetching profile data:', error)
      } finally {
        setLoadingData(false)
      }
    }

    if (user) {
      fetchProfileData()
    }
  }, [user, supabase])

  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  if (loading || loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-500 to-red-500">
        <div className="text-white text-2xl">Loading profile...</div>
      </div>
    )
  }

  if (!user || !profile) {
    return null
  }

  const totalGames = recentGames.length
  const averageScore = totalGames > 0
    ? Math.round(recentGames.reduce((sum, game) => sum + game.score, 0) / totalGames)
    : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <Link
            href="/game"
            className="px-6 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-all border-2 border-white/30"
          >
            ← Back to Game
          </Link>
          <button
            onClick={handleSignOut}
            className="px-6 py-3 bg-red-500/80 text-white rounded-xl font-semibold hover:bg-red-600 transition-all"
          >
            Logout
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Profile Info */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-5xl">
                👤
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">
                {profile.username || 'Player'}
              </h1>
              <p className="text-white/70">{user.email}</p>
            </div>

            <div className="space-y-4">
              <div className="bg-white/10 rounded-2xl p-4">
                <div className="flex justify-between items-center">
                  <span className="text-white/80">High Score</span>
                  <span className="text-2xl font-bold text-white">
                    {profile.high_score} 🏆
                  </span>
                </div>
              </div>

              <div className="bg-white/10 rounded-2xl p-4">
                <div className="flex justify-between items-center">
                  <span className="text-white/80">Total Coins</span>
                  <span className="text-2xl font-bold text-yellow-400">
                    {profile.total_coins} 🪙
                  </span>
                </div>
              </div>

              <div className="bg-white/10 rounded-2xl p-4">
                <div className="flex justify-between items-center">
                  <span className="text-white/80">Games Played</span>
                  <span className="text-2xl font-bold text-white">
                    {totalGames}
                  </span>
                </div>
              </div>

              <div className="bg-white/10 rounded-2xl p-4">
                <div className="flex justify-between items-center">
                  <span className="text-white/80">Average Score</span>
                  <span className="text-2xl font-bold text-white">
                    {averageScore}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/20">
              <Link
                href="/leaderboard"
                className="block w-full py-3 px-6 bg-white text-purple-600 rounded-xl font-bold text-center hover:bg-white/90 transition-all"
              >
                View Leaderboard
              </Link>
            </div>
          </div>

          {/* Recent Games */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">
              📊 Recent Games
            </h2>

            {recentGames.length === 0 ? (
              <div className="text-center text-white/70 py-12">
                <p className="text-lg mb-4">No games played yet</p>
                <Link
                  href="/game"
                  className="inline-block px-6 py-3 bg-white text-purple-600 rounded-xl font-semibold hover:bg-white/90 transition-all"
                >
                  Play Now!
                </Link>
              </div>
            ) : (
              <div className="space-y-3 max-h-[500px] overflow-y-auto custom-scrollbar">
                {recentGames.map((game, index) => (
                  <div
                    key={game.id}
                    className="bg-white/10 rounded-xl p-4 hover:bg-white/20 transition-all"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="text-white/70 text-sm">
                        Game #{totalGames - index}
                      </div>
                      <div className="text-white/60 text-xs">
                        {new Date(game.created_at).toLocaleDateString()}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div>
                        <div className="text-lg font-bold text-white">
                          {game.score}
                        </div>
                        <div className="text-white/60 text-xs">Score</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-yellow-400">
                          {game.coins_collected}
                        </div>
                        <div className="text-white/60 text-xs">Coins</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-white">
                          {game.duration}s
                        </div>
                        <div className="text-white/60 text-xs">Time</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }
      `}</style>
    </div>
  )
}

