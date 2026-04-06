export interface TTSState {
  isPlaying: boolean;
  currentText: string;
}

type Subscriber = (state: TTSState) => void;

class TTSService {
  private audio: HTMLAudioElement | null = null;
  private subscribers: Set<Subscriber> = new Set();
  private state: TTSState = {
    isPlaying: false,
    currentText: "",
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
    
    this.state = { isPlaying: true, currentText: text };
    this.notify();

    try {
      // 调用本地 3001 端口的 TTS 代理服务
      const response = await fetch("http://localhost:3001/api/tts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error("TTS API failed");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      
      this.audio = new Audio(url);
      this.audio.onended = () => {
        this.state = { isPlaying: false, currentText: "" };
        this.notify();
      };
      
      await this.audio.play();
    } catch (error) {
      console.error("TTS Playback error:", error);
      // 即使音频播放失败，也模拟一段显示时间，保证字幕能看到
      setTimeout(() => {
        this.state = { isPlaying: false, currentText: "" };
        this.notify();
      }, Math.max(text.length * 200, 3000));
    }
  }

  stop() {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
      this.audio = null;
    }
    this.state = { isPlaying: false, currentText: "" };
    this.notify();
  }
}

export const ttsService = new TTSService();
