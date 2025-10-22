export type Profile = {
  id: string
  username: string | null
  total_coins: number
  high_score: number
  created_at: string
  updated_at: string
}

export type GameSession = {
  id: string
  user_id: string
  score: number
  coins_collected: number
  duration: number
  created_at: string
}

