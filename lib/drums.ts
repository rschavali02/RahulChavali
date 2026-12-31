/** Synthesized drum sounds (Web Audio). No samples to load. */

export const VOICES = {
  crash: { name: "Crash", key: "j" },
  ride: { name: "Ride", key: "k" },
  hihat: { name: "Hi-hat", key: "a" },
  tom1: { name: "High tom", key: "f" },
  tom2: { name: "Mid tom", key: "g" },
  floor: { name: "Floor tom", key: "h" },
  snare: { name: "Snare", key: "s" },
  kick: { name: "Kick", key: "d" },
} as const

export type Voice = keyof typeof VOICES
export const VOICE_IDS = Object.keys(VOICES) as Voice[]

let ctx: AudioContext | undefined
let out: GainNode
let noise: AudioBuffer

/** Browsers only allow sound after a user gesture, so call this from one. */
export function audio(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext()
    const comp = ctx.createDynamicsCompressor()
    comp.threshold.value = -14
    out = ctx.createGain()
    out.gain.value = 0.7
    out.connect(comp).connect(ctx.destination)
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    const d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }
  if (ctx.state !== "running") void ctx.resume()
  return ctx
}

function env(c: AudioContext, t: number, peak: number, decay: number) {
  const g = c.createGain()
  g.gain.setValueAtTime(peak, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + decay)
  g.connect(out)
  return g
}

function tone(c: AudioContext, t: number, type: OscillatorType, from: number, to: number, sweep: number, peak: number, decay: number) {
  const o = c.createOscillator()
  o.type = type
  o.frequency.setValueAtTime(from, t)
  o.frequency.exponentialRampToValueAtTime(to, t + sweep)
  o.connect(env(c, t, peak, decay))
  o.start(t)
  o.stop(t + decay)
}

function hiss(c: AudioContext, t: number, type: BiquadFilterType, freq: number, peak: number, decay: number) {
  const s = c.createBufferSource()
  s.buffer = noise
  const f = c.createBiquadFilter()
  f.type = type
  f.frequency.value = freq
  s.connect(f).connect(env(c, t, peak, decay))
  s.start(t, Math.random() * 0.4)
  s.stop(t + decay)
}

/** Clashing square waves: the shimmer in a cymbal. */
function metal(c: AudioContext, t: number, base: number, peak: number, decay: number) {
  const f = c.createBiquadFilter()
  f.type = "highpass"
  f.frequency.value = 5000
  f.connect(env(c, t, peak, decay))
  for (const ratio of [2, 3, 4.16, 5.43, 6.79, 8.21]) {
    const o = c.createOscillator()
    o.type = "square"
    o.frequency.value = base * ratio
    o.connect(f)
    o.start(t)
    o.stop(t + decay)
  }
}

type Play = (c: AudioContext, t: number, v: number) => void

const tom = (hz: number): Play => (c, t, v) => {
  tone(c, t, "sine", hz * 1.6, hz, 0.09, 0.75 * v, 0.42)
  hiss(c, t, "lowpass", 1800, 0.16 * v, 0.05)
}

const PLAY: Record<Voice, Play> = {
  hihat: (c, t, v) => {
    hiss(c, t, "highpass", 8000, 0.3 * v, 0.07)
    metal(c, t, 90, 0.05 * v, 0.06)
  },
  snare: (c, t, v) => {
    tone(c, t, "triangle", 260, 170, 0.05, 0.5 * v, 0.14)
    hiss(c, t, "highpass", 1500, 0.5 * v, 0.19)
  },
  kick: (c, t, v) => {
    tone(c, t, "sine", 160, 46, 0.11, v, 0.42)
    hiss(c, t, "lowpass", 3000, 0.22 * v, 0.02)
  },
  tom1: tom(165),
  tom2: tom(125),
  floor: tom(82),
  crash: (c, t, v) => {
    hiss(c, t, "highpass", 4200, 0.36 * v, 1.5)
    metal(c, t, 71, 0.05 * v, 1.1)
  },
  ride: (c, t, v) => {
    hiss(c, t, "highpass", 7500, 0.12 * v, 0.6)
    metal(c, t, 106, 0.07 * v, 0.8)
  },
}

/** Play now, or at an exact audio-clock time. */
export function sound(voice: Voice, when = 0, velocity = 1) {
  const c = audio()
  PLAY[voice](c, Math.max(when, c.currentTime), velocity)
}
