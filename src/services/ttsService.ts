/**
 * Browser-side TTS Service for Equidiagonal_Theory
 * Calls the shared TTS proxy /api/tts
 */

const TTS_PROXY_URL = '/tts';

export interface TTSState {
  isPlaying: boolean;
  currentText: string;
  status: 'idle' | 'loading' | 'playing' | 'paused' | 'error';
}

type Subscriber = (state: TTSState) => void;

class TTSService {
  private audio: HTMLAudioElement | null = null;
  private subscribers: Set<Subscriber> = new Set();
  private state: TTSState = {
    isPlaying: false,
    currentText: "",
    status: 'idle'
  };

  subscribe(callback: Subscriber) {
    this.subscribers.add(callback);
    callback(this.state);
    return () => this.subscribers.delete(callback);
  }

  private notify() {
    this.subscribers.forEach((cb) => cb(this.state));
  }

  async play(text: string) {
    this.stop();
    
    this.state = { ...this.state, isPlaying: true, currentText: text, status: 'loading' };
    this.notify();

    try {
      const response = await fetch(TTS_PROXY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) throw new Error("TTS API failed");

      const arrayBuffer = await response.arrayBuffer();
      const blob = new Blob([arrayBuffer], { type: 'audio/mpeg' });
      const url = URL.createObjectURL(blob);
      
      this.audio = new Audio(url);
      this.audio.onplay = () => {
        this.state = { ...this.state, status: 'playing' };
        this.notify();
      };
      this.audio.onended = () => {
        this.state = { ...this.state, isPlaying: false, status: 'idle' };
        this.notify();
        URL.revokeObjectURL(url);
      };
      
      await this.audio.play();
    } catch (error) {
      console.error("TTS Playback error:", error);
      this.state = { isPlaying: false, currentText: "", status: 'error' };
      this.notify();
    }
  }

  stop() {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
      this.audio = null;
    }
    this.state = { ...this.state, isPlaying: false, status: 'idle' };
    this.notify();
  }
}

export const ttsService = new TTSService();
