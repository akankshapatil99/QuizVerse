/**
 * Sound Effects Utility for Quizverse
 * Uses Web Audio API to generate sound effects without external files
 */

class SoundEffects {
  private audioContext: AudioContext | null = null;
  private enabled: boolean = true;

  constructor() {
    // Initialize AudioContext only when needed (user interaction required)
    if (typeof window !== 'undefined') {
      // AudioContext is created lazily on first sound play
    }
  }

  private getAudioContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.audioContext;
  }

  /**
   * Play a correct answer sound (pleasant chime)
   */
  playCorrect() {
    if (!this.enabled) return;
    
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;

      // Create oscillators for a pleasant chord
      const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5 (C major chord)
      
      frequencies.forEach((freq, index) => {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.type = 'sine';
        oscillator.frequency.value = freq;

        // Fade in and out
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(0.15, now + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

        oscillator.start(now + index * 0.05);
        oscillator.stop(now + 0.5);
      });
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }

  /**
   * Play a wrong answer sound (gentle error tone)
   */
  playWrong() {
    if (!this.enabled) return;
    
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;

      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'sine';
      
      // Descending tone
      oscillator.frequency.setValueAtTime(400, now);
      oscillator.frequency.exponentialRampToValueAtTime(200, now + 0.2);

      gainNode.gain.setValueAtTime(0.2, now);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

      oscillator.start(now);
      oscillator.stop(now + 0.2);
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }

  /**
   * Play a token collection sound (coin pickup)
   */
  playTokenCollect() {
    if (!this.enabled) return;
    
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;

      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'square';
      
      // Quick ascending tone
      oscillator.frequency.setValueAtTime(800, now);
      oscillator.frequency.exponentialRampToValueAtTime(1200, now + 0.1);

      gainNode.gain.setValueAtTime(0.15, now);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

      oscillator.start(now);
      oscillator.stop(now + 0.15);
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }

  /**
   * Play a celebration sound (perfect score/achievement)
   */
  playCelebration() {
    if (!this.enabled) return;
    
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;

      // Triumphant ascending arpeggio
      const notes = [
        { freq: 523.25, time: 0 },     // C5
        { freq: 659.25, time: 0.1 },   // E5
        { freq: 783.99, time: 0.2 },   // G5
        { freq: 1046.50, time: 0.3 }   // C6
      ];

      notes.forEach(note => {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.type = 'sine';
        oscillator.frequency.value = note.freq;

        const startTime = now + note.time;
        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(0.2, startTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.3);

        oscillator.start(startTime);
        oscillator.stop(startTime + 0.3);
      });
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }

  /**
   * Play an achievement unlock sound
   */
  playAchievement() {
    if (!this.enabled) return;
    
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;

      // Power-up sound
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'sawtooth';
      
      oscillator.frequency.setValueAtTime(220, now);
      oscillator.frequency.exponentialRampToValueAtTime(880, now + 0.4);

      gainNode.gain.setValueAtTime(0.2, now);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

      oscillator.start(now);
      oscillator.stop(now + 0.4);
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }

  /**
   * Play a button click sound (subtle UI feedback)
   */
  playClick() {
    if (!this.enabled) return;
    
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;

      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.value = 800;

      gainNode.gain.setValueAtTime(0.1, now);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

      oscillator.start(now);
      oscillator.stop(now + 0.05);
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }

  /**
   * Play a button hover sound (very subtle)
   */
  playHover() {
    if (!this.enabled) return;
    
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;

      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.value = 600;

      gainNode.gain.setValueAtTime(0.05, now);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.03);

      oscillator.start(now);
      oscillator.stop(now + 0.03);
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }

  /**
   * Play a level up sound
   */
  playLevelUp() {
    if (!this.enabled) return;
    
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;

      // Ascending major scale
      const scale = [523.25, 587.33, 659.25, 698.46, 783.99]; // C, D, E, F, G

      scale.forEach((freq, index) => {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.type = 'triangle';
        oscillator.frequency.value = freq;

        const startTime = now + index * 0.08;
        gainNode.gain.setValueAtTime(0.15, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.2);

        oscillator.start(startTime);
        oscillator.stop(startTime + 0.2);
      });
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }

  /**
   * Toggle sound effects on/off
   */
  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  /**
   * Enable sound effects
   */
  enable() {
    this.enabled = true;
  }

  /**
   * Disable sound effects
   */
  disable() {
    this.enabled = false;
  }

  /**
   * Check if sound effects are enabled
   */
  isEnabled() {
    return this.enabled;
  }
}

// Export singleton instance
export const soundEffects = new SoundEffects();
