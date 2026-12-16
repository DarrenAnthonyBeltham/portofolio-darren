// Lightweight procedural Web Audio synthesizer (100% muted until explicit user opt-in)

let sharedCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!sharedCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

// Warm Fmaj9 / Dmin9 Rhodes-style pentatonic scale frequencies
const PAD_FREQUENCIES = [
  261.63, // C4
  293.66, // D4
  329.63, // E4
  392.0,  // G4
  440.0,  // A4
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
];

const TRACK_FREQUENCIES = [220.0, 261.63, 329.63, 392.0];

function triggerWarmTone(freq, duration = 0.3, peakGain = 0.045, delay = 0) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;

    const oscFundamental = ctx.createOscillator();
    const oscHarmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    oscFundamental.type = 'sine';
    oscFundamental.frequency.setValueAtTime(freq, startTime);

    oscHarmonic.type = 'triangle';
    oscHarmonic.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, startTime);
    filter.frequency.exponentialRampToValueAtTime(480, startTime + duration);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    oscFundamental.connect(filter);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(env);
    env.connect(ctx.destination);

    oscFundamental.start(startTime);
    oscHarmonic.start(startTime);
    oscFundamental.stop(startTime + duration + 0.03);
    oscHarmonic.stop(startTime + duration + 0.03);
  } catch {
    // Ignore autoplay or audio hardware errors cleanly
  }
}

export function playPadTone(index = 0, enabled = false) {
  if (!enabled) return;
  const freq = PAD_FREQUENCIES[Math.abs(index) % PAD_FREQUENCIES.length];
  triggerWarmTone(freq, 0.32, 0.045, 0);
}

export function playWaveChord(enabled = false) {
  if (!enabled) return;
  const chord = [261.63, 329.63, 392.0, 523.25];
  chord.forEach((freq, idx) => {
    triggerWarmTone(freq, 0.42, 0.032, idx * 0.045);
  });
}

export function playTrackClick(trackIdx = 0, enabled = false) {
  if (!enabled) return;
  const base = TRACK_FREQUENCIES[Math.abs(trackIdx) % TRACK_FREQUENCIES.length];
  triggerWarmTone(base, 0.24, 0.04, 0);
  triggerWarmTone(base * 1.5, 0.3, 0.025, 0.055);
}
