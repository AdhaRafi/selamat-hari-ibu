/**
 * Tactile Web Audio API sound effects for the Hari Ibu digital envelope:
 * - Wax seal snap + cardstock paper flap rustle + gentle floral bloom shimmer
 * - Soft airy petal reveal swoosh
 * - Crisp paper card-turn brush
 * Zero external audio URLs; unlocks safely on first tap on iOS Safari & Android Chrome.
 */

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedCtx) {
      sharedCtx = new AudioCtx();
    }
    if (sharedCtx.state === "suspended") {
      void sharedCtx.resume();
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  // Warm pink-tinted paper noise (less harsh than raw white noise)
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + white * 0.029;
    b1 = 0.985 * b1 + white * 0.032;
    b2 = 0.95 * b2 + white * 0.048;
    data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.16) * 1.45));
  }
  return buffer;
}

/** Realistic wax seal pop + paper envelope opening rustle + gentle floral chime */
export function playEnvelopeOpenSfx(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    // 1. Crisp wax-seal release pop (0ms - 70ms)
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = "triangle";
    popOsc.frequency.setValueAtTime(210, now);
    popOsc.frequency.exponentialRampToValueAtTime(68, now + 0.055);
    popGain.gain.setValueAtTime(0.001, now);
    popGain.gain.linearRampToValueAtTime(0.18, now + 0.006);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    popOsc.connect(popGain);
    popGain.connect(ctx.destination);
    popOsc.start(now);
    popOsc.stop(now + 0.07);

    // Subtle crisp wax crack high transient
    const crackNoise = ctx.createBufferSource();
    crackNoise.buffer = createNoiseBuffer(ctx, 0.08);
    const crackFilter = ctx.createBiquadFilter();
    crackFilter.type = "bandpass";
    crackFilter.frequency.setValueAtTime(2600, now);
    crackFilter.Q.setValueAtTime(2.2, now);
    const crackGain = ctx.createGain();
    crackGain.gain.setValueAtTime(0.001, now);
    crackGain.gain.linearRampToValueAtTime(0.24, now + 0.008);
    crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    crackNoise.connect(crackFilter);
    crackFilter.connect(crackGain);
    crackGain.connect(ctx.destination);
    crackNoise.start(now);
    crackNoise.stop(now + 0.075);

    // 2. Textured cardstock flap lifting & paper slide rustle (45ms - 540ms)
    const rustle = ctx.createBufferSource();
    rustle.buffer = createNoiseBuffer(ctx, 0.56);

    const rustleFilter = ctx.createBiquadFilter();
    rustleFilter.type = "bandpass";
    rustleFilter.frequency.setValueAtTime(820, now + 0.045);
    rustleFilter.frequency.exponentialRampToValueAtTime(2150, now + 0.24);
    rustleFilter.frequency.exponentialRampToValueAtTime(1080, now + 0.5);
    rustleFilter.Q.setValueAtTime(1.15, now + 0.045);

    const rustleHigh = ctx.createBiquadFilter();
    rustleHigh.type = "highpass";
    rustleHigh.frequency.setValueAtTime(360, now + 0.045);

    const rustleGain = ctx.createGain();
    rustleGain.gain.setValueAtTime(0.001, now + 0.045);
    rustleGain.gain.linearRampToValueAtTime(0.28, now + 0.14);
    rustleGain.gain.linearRampToValueAtTime(0.16, now + 0.23);
    rustleGain.gain.linearRampToValueAtTime(0.32, now + 0.34);
    rustleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    rustle.connect(rustleFilter);
    rustleFilter.connect(rustleHigh);
    rustleHigh.connect(rustleGain);
    rustleGain.connect(ctx.destination);
    rustle.start(now + 0.045);
    rustle.stop(now + 0.58);

    // 3. Soft dreamy floral bloom harp shimmer (290ms - 1350ms)
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66]; // C5 E5 G5 B5 D6
    notes.forEach((freq, idx) => {
      const startAt = now + 0.28 + idx * 0.085;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startAt);
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(0.042 - idx * 0.004, startAt + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.72);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(startAt + 0.76);
    });
  } catch {
    // Audio playback is best-effort
  }
}

/** Soft petal parting swoosh when revealing the cards from the full flower canopy */
export function playBloomRevealSfx(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = createNoiseBuffer(ctx, 0.34);

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(620, now);
    filter.frequency.exponentialRampToValueAtTime(1680, now + 0.14);
    filter.frequency.exponentialRampToValueAtTime(720, now + 0.32);
    filter.Q.setValueAtTime(1.4, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.33);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.35);
  } catch {
    // Best-effort
  }
}

/** Subtle cardstock slide sound when flipping between cards */
export function playPageTurnSfx(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = createNoiseBuffer(ctx, 0.16);

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1150, now);
    filter.frequency.exponentialRampToValueAtTime(2200, now + 0.12);
    filter.Q.setValueAtTime(1.5, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.16);
  } catch {
    // Best-effort
  }
}

/** Immediately suspend Web Audio when the user leaves or closes the browser tab */
export function stopAllSfx(): void {
  if (!sharedCtx) return;
  try {
    if (sharedCtx.state === "running") {
      void sharedCtx.suspend();
    }
  } catch {
    // Ignore
  }
}
