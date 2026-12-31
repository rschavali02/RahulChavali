"use client"

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import { audio, sound, VOICE_IDS, VOICES, type Voice } from "@/lib/drums"

const STEPS = 16
const STEP_SECONDS = 60 / 96 / 4 // sixteenth notes at 96 bpm
const LOOKAHEAD = 0.1

type Pattern = Record<Voice, boolean[]>

const makePattern = (hits: Partial<Record<Voice, number[]>> = {}) =>
  Object.fromEntries(
    VOICE_IDS.map((v) => [v, Array.from({ length: STEPS }, (_, i) => !!hits[v]?.includes(i))]),
  ) as Pattern

const STARTER = makePattern({
  hihat: [0, 2, 4, 6, 8, 10, 12, 14],
  snare: [4, 12],
  kick: [0, 7, 8, 10],
})

/* ---------- Drawing ---------- */

const Stand = ({ x, y }: { x: number; y: number }) => (
  <path className="stand" d={`M${x} ${y}V205M${x} 188L${x - 13} 205M${x} 188L${x + 13} 205`} />
)

function Drum({ cx, y, rx, ry, h }: { cx: number; y: number; rx: number; ry: number; h: number }) {
  const hoop = (at: number) => `M${cx - rx} ${at}A${rx} ${ry} 0 0 0 ${cx + rx} ${at}`
  return (
    <>
      <path d={`M${cx - rx} ${y}V${y + h}A${rx} ${ry} 0 0 0 ${cx + rx} ${y + h}V${y}`} />
      <path className="thin" d={hoop(y + h - 5) + hoop(y + 5)} />
      <ellipse className="head" cx={cx} cy={y} rx={rx} ry={ry} />
    </>
  )
}

const Cymbal = ({ cx, y, rx, tilt }: { cx: number; y: number; rx: number; tilt: number }) => (
  <g transform={`rotate(${tilt} ${cx} ${y})`}>
    <ellipse className="head" cx={cx} cy={y} rx={rx} ry={6} />
    <path d={`M${cx - 8} ${y - 2}Q${cx} ${y - 11} ${cx + 8} ${y - 2}`} />
  </g>
)

// Back to front.
const PIECES: [Voice, ReactNode][] = [
  ["crash", <Cymbal key="crash" cx={116} y={40} rx={40} tilt={-9} />],
  ["ride", <Cymbal key="ride" cx={280} y={48} rx={44} tilt={9} />],
  [
    "kick",
    <g key="kick">
      <circle cx={182} cy={153} r={51} />
      <circle className="head" cx={182} cy={153} r={44} />
      <circle className="thin" cx={182} cy={153} r={13} />
    </g>,
  ],
  ["tom1", <Drum key="tom1" cx={151} y={68} rx={27} ry={7} h={28} />],
  ["tom2", <Drum key="tom2" cx={213} y={68} rx={27} ry={7} h={28} />],
  ["floor", <Drum key="floor" cx={279} y={122} rx={34} ry={8} h={54} />],
  ["snare", <Drum key="snare" cx={92} y={122} rx={31} ry={7} h={20} />],
  [
    "hihat",
    <g key="hihat">
      <ellipse cx={44} cy={102} rx={28} ry={5} />
      <ellipse className="head" cx={44} cy={96} rx={28} ry={5} />
      <path d="M38 92Q44 86 50 92M44 88V76" />
    </g>,
  ],
]

/* ---------- Component ---------- */

export default function DrumMachine() {
  const [pattern, setPattern] = useState(STARTER)
  const [playing, setPlaying] = useState(false)

  const pieces = useRef<Partial<Record<Voice, SVGGElement | null>>>({})
  const grid = useRef<HTMLDivElement>(null)
  const latest = useRef(pattern)
  // Loop clock: audio time of step 0, the next unscheduled step, and live hits to skip once.
  const clock = useRef({ start: 0, next: 0, skip: new Set<string>() })

  useEffect(() => {
    latest.current = pattern
  }, [pattern])

  const setCell = useCallback((voice: Voice, step: number, on: boolean) => {
    setPattern((p) => ({ ...p, [voice]: p[voice].map((was, i) => (i === step ? on : was)) }))
  }, [])

  const flash = useCallback((voice: Voice) => {
    const el = pieces.current[voice]
    if (!el) return
    el.dataset.hit = ""
    setTimeout(() => delete el.dataset.hit, 90)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const art = el.querySelector(".art")!
    art.getAnimations().forEach((a) => a.cancel())
    if (voice === "crash" || voice === "ride" || voice === "hihat") {
      const small = voice === "hihat"
      const deg = small ? 2 : 6
      art.animate(
        [0, deg, -deg * 0.6, deg * 0.3, 0].map((r) => ({ transform: `rotate(${r}deg)` })),
        { duration: small ? 180 : 700, easing: "ease-out" },
      )
    } else {
      art.animate([{ transform: "scale(.965)" }, { transform: "scale(1)" }], { duration: 160, easing: "ease-out" })
    }
  }, [])

  const hit = useCallback(
    (voice: Voice) => {
      sound(voice, 0, 0.88 + Math.random() * 0.12)
      flash(voice)
      if (!playing) return
      const { start, next, skip } = clock.current
      const step = Math.max(0, Math.round((audio().currentTime - start) / STEP_SECONDS))
      if (step >= next) skip.add(voice + step) // already heard live, so don't repeat it this pass
      setCell(voice, step % STEPS, true)
    },
    [playing, flash, setCell],
  )

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
      const voice = VOICE_IDS.find((v) => VOICES[v].key === e.key.toLowerCase())
      if (voice) hit(voice)
    }
    addEventListener("keydown", onKey)
    return () => removeEventListener("keydown", onKey)
  }, [hit])

  useEffect(() => {
    if (!playing) return
    const ctx = audio()
    const c = clock.current
    c.start = ctx.currentTime + 0.08
    c.next = 0
    c.skip.clear()
    const timers = new Set<ReturnType<typeof setTimeout>>()

    const mark = (step: number) => {
      grid.current?.querySelectorAll("[data-now]").forEach((el) => el.removeAttribute("data-now"))
      grid.current?.querySelectorAll(`[data-step="${step}"]`).forEach((el) => el.setAttribute("data-now", ""))
    }

    const tick = () => {
      // If timers were held up, jump ahead instead of bunching up missed notes.
      c.next = Math.max(c.next, Math.ceil((ctx.currentTime - c.start) / STEP_SECONDS))
      while (c.start + c.next * STEP_SECONDS < ctx.currentTime + LOOKAHEAD) {
        const n = c.next++
        const step = n % STEPS
        const at = c.start + n * STEP_SECONDS
        const due = VOICE_IDS.filter((v) => latest.current[v][step] && !c.skip.delete(v + n))
        due.forEach((v) => sound(v, at, v === "hihat" && step % 4 ? 0.6 : 0.9))
        const timer = setTimeout(
          () => {
            timers.delete(timer)
            mark(step)
            due.forEach(flash)
          },
          Math.max(0, (at - ctx.currentTime) * 1000),
        )
        timers.add(timer)
      }
    }

    const interval = setInterval(tick, 25)
    const onHide = () => document.hidden && setPlaying(false)
    document.addEventListener("visibilitychange", onHide)
    return () => {
      clearInterval(interval)
      timers.forEach(clearTimeout)
      document.removeEventListener("visibilitychange", onHide)
      mark(-1)
    }
  }, [playing, flash])

  const toggle = (voice: Voice, step: number) => {
    const on = !pattern[voice][step]
    setCell(voice, step, on)
    if (on && !playing) {
      sound(voice)
      flash(voice)
    }
  }

  const onPieceKey = (e: KeyboardEvent, voice: Voice) => {
    if (e.repeat || (e.key !== "Enter" && e.key !== " ")) return
    e.preventDefault()
    hit(voice)
  }

  // Each row is one tab stop; arrows move along it.
  const onCellKey = (e: KeyboardEvent<HTMLButtonElement>, step: number) => {
    const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
    if (!by) return
    e.preventDefault()
    const row = e.currentTarget.parentElement!
    ;(row.children[(step + by + STEPS) % STEPS] as HTMLElement).focus()
  }

  return (
    <>
      <div className="kit-wrap">
        {/* onClick: iOS only unlocks audio on click, not pointerdown. */}
        <svg className="kit" viewBox="8 14 320 196" role="group" aria-label="Playable drum kit" onClick={() => audio()}>
          <Stand x={116} y={42} />
          <Stand x={280} y={50} />
          <Stand x={44} y={100} />
          <Stand x={92} y={142} />
          <path className="stand" d="M182 98V84M168 90H196M250 140V205M308 140V205M140 176L128 205M224 176L236 205" />
          {PIECES.map(([voice, art]) => (
            <g
              key={voice}
              ref={(el) => {
                pieces.current[voice] = el
              }}
              className="piece"
              role="button"
              tabIndex={0}
              aria-label={`${VOICES[voice].name} (${VOICES[voice].key.toUpperCase()})`}
              onPointerDown={(e) => e.button === 0 && hit(voice)}
              onKeyDown={(e) => onPieceKey(e, voice)}
            >
              <g className="art">{art}</g>
            </g>
          ))}
        </svg>
      </div>

      <div>
        <div className="loop" ref={grid} role="group" aria-label="Drum loop, 16 steps">
          {VOICE_IDS.map((voice) => (
            <div className="track" key={voice}>
              {pattern[voice].map((on, step) => (
                <button
                  key={step}
                  type="button"
                  className="cell"
                  data-step={step}
                  tabIndex={step ? -1 : 0}
                  aria-pressed={on}
                  aria-label={`${VOICES[voice].name}, step ${step + 1}`}
                  onClick={() => toggle(voice, step)}
                  onKeyDown={(e) => onCellKey(e, step)}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="controls">
          <button
            type="button"
            onClick={() => {
              audio()
              setPlaying(!playing)
            }}
          >
            {playing ? "Stop" : "Play loop"}
          </button>
          <button type="button" onClick={() => setPattern(makePattern())}>
            Clear
          </button>
        </div>
        <p className="hint">
          Play the loop, then hit the drums<span className="keys"> or use the keys from A to K</span> to add to it.
        </p>
      </div>
    </>
  )
}
