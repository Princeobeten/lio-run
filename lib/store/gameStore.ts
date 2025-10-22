import { create } from 'zustand'

export type GameState = 'menu' | 'playing' | 'paused' | 'gameOver'

interface GameStore {
  // Game state
  gameState: GameState
  score: number
  coins: number
  health: number
  distance: number
  speed: number
  playerX: number
  playerHit: boolean
  playerCollectCoin: boolean
  
  // Game settings
  initialSpeed: number
  maxSpeed: number
  speedIncrement: number
  
  // Actions
  setGameState: (state: GameState) => void
  incrementScore: (amount: number) => void
  collectCoin: () => void
  takeDamage: () => void
  increaseSpeed: () => void
  resetGame: () => void
  updateDistance: (distance: number) => void
  setPlayerX: (x: number) => void
  setPlayerHit: (hit: boolean) => void
  setPlayerCollectCoin: (collect: boolean) => void
}

export const useGameStore = create<GameStore>((set) => ({
  // Initial state
  gameState: 'menu',
  score: 0,
  coins: 0,
  health: 3,
  distance: 0,
  speed: 5,
  playerX: 0,
  playerHit: false,
  playerCollectCoin: false,
  
  // Settings
  initialSpeed: 5,
  maxSpeed: 15,
  speedIncrement: 0.1,
  
  // Actions
  setGameState: (state) => set({ gameState: state }),
  
  incrementScore: (amount) => set((state) => ({ 
    score: state.score + amount 
  })),
  
  collectCoin: () => set((state) => ({ 
    coins: state.coins + 1,
    score: state.score + 10,
    playerCollectCoin: true
  })),
  
  takeDamage: () => set((state) => {
    const newHealth = state.health - 1
    return {
      health: newHealth,
      gameState: newHealth <= 0 ? 'gameOver' : state.gameState,
      playerHit: true
    }
  }),
  
  increaseSpeed: () => set((state) => ({
    speed: Math.min(state.speed + state.speedIncrement, state.maxSpeed)
  })),
  
  updateDistance: (distance) => set({ distance }),
  
  setPlayerX: (x) => set({ playerX: x }),
  
  setPlayerHit: (hit) => set({ playerHit: hit }),
  
  setPlayerCollectCoin: (collect) => set({ playerCollectCoin: collect }),
  
  resetGame: () => set((state) => ({
    gameState: 'menu',
    score: 0,
    coins: 0,
    health: 3,
    distance: 0,
    speed: state.initialSpeed,
    playerX: 0,
    playerHit: false,
    playerCollectCoin: false
  }))
}))

