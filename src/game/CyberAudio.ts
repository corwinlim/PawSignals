export class CyberAudio {
  private context: AudioContext | null = null;
  private muted = false;
  private ensure() { if (!this.context) { const Ctx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext; if (Ctx) this.context = new Ctx(); } this.context?.resume().catch(() => undefined); return this.context; }
  unlock() { this.ensure(); }
  setMuted(value: boolean) { this.muted = value; if (!value) this.ensure(); }
  getMuted() { return this.muted; }
  tone(type: OscillatorType, start: number, end: number, duration: number, volume = .04) { const c = this.ensure(); if (!c || this.muted) return; const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(start,c.currentTime); o.frequency.exponentialRampToValueAtTime(Math.max(20,end),c.currentTime+duration); g.gain.setValueAtTime(volume,c.currentTime); g.gain.exponentialRampToValueAtTime(.001,c.currentTime+duration); o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime+duration); }
  hit(combo: number) { this.tone('triangle', Math.min(440 + combo * 28, 1320), 660, .1); }
  hazard() { this.tone('sawtooth', 180, 38, .38, .07); }
}
