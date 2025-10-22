// Sound effects using Web Audio API and real audio files
export class SoundManager {
  private audioContext: AudioContext | null = null
  private backgroundMusic: HTMLAudioElement | null = null
  private gameOverSound: HTMLAudioElement | null = null
  private isMuted: boolean = false

  constructor() {
    if (typeof window !== 'undefined') {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      
      // Preload audio files
      this.backgroundMusic = new Audio('/sound/retro-arcade-game-music-297305.mp3')
      this.backgroundMusic.loop = true
      this.backgroundMusic.volume = 0.3
      
      this.gameOverSound = new Audio('/sound/game-over-417465.mp3')
      this.gameOverSound.volume = 0.5
    }
  }

  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine') {
    if (!this.audioContext || this.isMuted) return

    const oscillator = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(this.audioContext.destination)

    oscillator.frequency.value = frequency
    oscillator.type = type

    gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration)

    oscillator.start(this.audioContext.currentTime)
    oscillator.stop(this.audioContext.currentTime + duration)
  }

  playCoinCollect() {
    // Upward sweep for coin collection
    if (!this.audioContext || this.isMuted) return

    const oscillator = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(this.audioContext.destination)

    oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(800, this.audioContext.currentTime + 0.1)
    oscillator.type = 'square'

    gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1)

    oscillator.start(this.audioContext.currentTime)
    oscillator.stop(this.audioContext.currentTime + 0.1)
  }

  playObstacleHit() {
    // Sharp downward noise for hit
    if (!this.audioContext || this.isMuted) return

    const oscillator = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(this.audioContext.destination)

    oscillator.frequency.setValueAtTime(200, this.audioContext.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(50, this.audioContext.currentTime + 0.2)
    oscillator.type = 'sawtooth'

    gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.2)

    oscillator.start(this.audioContext.currentTime)
    oscillator.stop(this.audioContext.currentTime + 0.2)
  }

  playGameOver() {
    // Use the real game over sound file
    if (this.isMuted || !this.gameOverSound) return
    
    try {
      this.gameOverSound.currentTime = 0
      this.gameOverSound.play().catch((error) => {
        console.log('Could not play game over sound:', error)
      })
    } catch (error) {
      console.log('Game over sound error:', error)
    }
  }

  startBackgroundMusic() {
    if (this.isMuted || !this.backgroundMusic) return
    
    try {
      this.backgroundMusic.currentTime = 0
      this.backgroundMusic.play().catch((error) => {
        console.log('Could not play background music (user interaction may be required):', error)
      })
    } catch (error) {
      console.log('Background music error:', error)
    }
  }

  stopBackgroundMusic() {
    if (this.backgroundMusic) {
      this.backgroundMusic.pause()
      this.backgroundMusic.currentTime = 0
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted
    if (this.isMuted) {
      this.stopBackgroundMusic()
    }
    return this.isMuted
  }

  setMuted(muted: boolean) {
    this.isMuted = muted
    if (muted) {
      this.stopBackgroundMusic()
    }
  }
}

// Singleton instance
let soundManagerInstance: SoundManager | null = null

export function getSoundManager(): SoundManager {
  if (!soundManagerInstance) {
    soundManagerInstance = new SoundManager()
  }
  return soundManagerInstance
}
