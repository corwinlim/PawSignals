// Zero-asset Web Audio service. It is safe when AudioContext is unavailable.
let context = null;
let muted = false;
function ensureContext() {
  if (typeof window === 'undefined') return null;
  if (!context) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) context = new AudioContext();
  }
  if (context?.state === 'suspended') context.resume().catch(() => {});
  return context;
}
function tone(type, start, end, duration, volume = 0.04) {
  const audio = ensureContext();
  if (!audio || muted) return;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(start, audio.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, end), audio.currentTime + duration);
  gain.gain.setValueAtTime(volume, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + duration);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start();
  oscillator.stop(audio.currentTime + duration);
}
export const cyberAudio = {
  unlock: ensureContext,
  setMuted(value) { muted = Boolean(value); if (!muted) ensureContext(); },
  getMuted() { return muted; },
  hit(combo = 0) { tone('triangle', Math.min(440 + combo * 28, 1320), 660, 0.1); },
  milestone() { [880, 1108.73, 1318.51].forEach((frequency, i) => setTimeout(() => tone('sine', frequency, frequency * 0.8, 0.16), i * 70)); },
  hazard() { tone('sawtooth', 180, 38, 0.38, 0.07); },
  miss() { tone('square', 220, 80, 0.16, 0.03); },
  overclock() { tone('sine', 260, 1040, 0.5, 0.06); },
};
