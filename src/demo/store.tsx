import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import { NODES, SCENARIOS, baseState, type DemoState, type FlowNode, type ScenarioId } from './flow'
import { STRINGS, type Lang } from './i18n'

export const CALL_QUESTIONS = 4
export const HOLD_MS = 60 * 60 * 1000

type Action =
  | { type: 'EVENT'; event: string }
  | { type: 'START'; scenario: ScenarioId }
  | { type: 'LANG'; lang: Lang }
  | { type: 'TICK_APPROVE'; value: boolean }
  | { type: 'BLOCK_NUMBER' }
  | { type: 'BACK' }
  | { type: 'SET'; state: DemoState }

interface Store {
  s: DemoState
  past: DemoState[]
}

function go(s: DemoState, id: string): DemoState {
  const n = NODES[id]
  if (!n) {
    console.warn('Unknown node', id)
    return s
  }
  const ns: DemoState = { ...s, node: id }
  return n.enter ? { ...ns, ...n.enter(ns) } : ns
}

function start(scenario: ScenarioId, lang: Lang): DemoState {
  const b = baseState(scenario, lang)
  return go(b, b.node)
}

/** Pure step function for flow events (no history). */
function step(s: DemoState, ev: string): DemoState {
  if (ev.startsWith('GOTO_')) return start(ev.slice(5) as ScenarioId, s.lang)
  if (ev === 'SPEED') {
    if (s.holdStart === null || s.holdSpeed === 60) return s
    const now = Date.now()
    return { ...s, holdBase: s.holdBase + (now - s.holdStart) * s.holdSpeed, holdStart: now, holdSpeed: 60 }
  }
  if (s.node === 's3_q' && (ev === 'ANSWER_YES' || ev === 'ANSWER_NO')) {
    const answers = [...s.answers, ev === 'ANSWER_YES']
    const ns = { ...s, answers }
    return answers.length >= CALL_QUESTIONS ? go(ns, 's3_verdict') : ns
  }
  if (ev === 'CONFIRM_APPROVE') s = { ...s, approveTicked: true }
  const target = NODES[s.node]?.on[ev]
  return target ? go(s, target) : s
}

function reducer(st: Store, a: Action): Store {
  const push = (next: DemoState) => (next === st.s ? st : { s: next, past: [...st.past.slice(-60), st.s] })
  switch (a.type) {
    case 'START':
      return { s: start(a.scenario, st.s.lang), past: [] }
    case 'SET':
      return { s: a.state, past: [] }
    case 'LANG':
      return { ...st, s: { ...st.s, lang: a.lang } }
    case 'TICK_APPROVE':
      return { ...st, s: { ...st.s, approveTicked: a.value } }
    case 'BLOCK_NUMBER':
      return { ...st, s: { ...st.s, numberBlocked: true } }
    case 'BACK': {
      if (!st.past.length) return st
      const prev = st.past[st.past.length - 1]
      return { s: { ...prev, lang: st.s.lang }, past: st.past.slice(0, -1) }
    }
    case 'EVENT': {
      const next = step(st.s, a.event)
      if (a.event.startsWith('GOTO_')) return { s: next, past: [] }
      return push(next)
    }
  }
}

/** Events that walk the main path of a scenario (guided "next", or the auto-advance). */
function pathTo(target: string): string[] | null {
  const sc = SCENARIOS.find((x) => x.id === NODES[target]?.scenario)
  if (!sc) return null
  const queue: { id: string; path: string[] }[] = [{ id: sc.start, path: [] }]
  const seen = new Set([sc.start])
  while (queue.length) {
    const { id, path } = queue.shift()!
    if (id === target) return path
    const n = NODES[id]
    const edges = Object.entries(n.on)
    if (id === 's3_q') edges.push(['ANSWER_YES', 's3_verdict'])
    for (const [ev, to] of edges) {
      if (seen.has(to)) continue
      seen.add(to)
      const evs = id === 's3_q' && ev === 'ANSWER_YES' ? Array(CALL_QUESTIONS).fill(ev) : [ev]
      queue.push({ id: to, path: [...path, ...evs] })
    }
  }
  return null
}

/** Build the state at any node by replaying the shortest event path through the reducer. */
export function stateAt(target: string, lang: Lang): DemoState | null {
  const path = pathTo(target)
  if (!path) return null
  let s = start(NODES[target].scenario, lang)
  for (const ev of path) s = step(s, ev)
  return s
}

/** The guided main path of a scenario: follow `next`, or `auto`, from its start node. */
export function mainPath(scenario: ScenarioId): string[] {
  const sc = SCENARIOS.find((x) => x.id === scenario)!
  const out: string[] = []
  let id: string | undefined = sc.start
  const seen = new Set<string>()
  while (id && !seen.has(id)) {
    seen.add(id)
    out.push(id)
    const n: FlowNode = NODES[id]
    const ev = n.next?.event ?? n.auto?.event
    if (!ev || ev.startsWith('GOTO_')) break
    id = id === 's3_q' ? 's3_verdict' : n.on[ev]
  }
  return out
}

/**
 * Deep links: ?step=s2_alert opens the demo at that step (handy for interviews and screenshots),
 * &lang=hi switches the parent phone to Hindi.
 */
function initialStore(): Store {
  const params = new URLSearchParams(window.location.search)
  const lang: Lang = params.get('lang') === 'hi' ? 'hi' : 'en'
  const target = params.get('step')
  const s = (target && NODES[target] && stateAt(target, lang)) || start('s2', lang)
  return { s, past: [] }
}

interface Ctx {
  s: DemoState
  node: FlowNode
  scenario: (typeof SCENARIOS)[number]
  canBack: boolean
  send: (event: string) => void
  back: () => void
  jumpTo: (nodeId: string) => void
  startScenario: (id: ScenarioId) => void
  setLang: (l: Lang) => void
  tickApprove: (v: boolean) => void
  blockNumber: () => void
  sound: boolean
  setSound: (v: boolean) => void
  autoplay: boolean
  setAutoplay: (v: boolean) => void
  t: (typeof STRINGS)['en']
}

const DemoCtx = createContext<Ctx | null>(null)

export function DemoProvider({ children, initialStep }: { children: ReactNode; initialStep?: string }) {
  const [st, dispatch] = useReducer(reducer, undefined, () =>
    initialStep ? { s: stateAt(initialStep, 'en') ?? start('s2', 'en'), past: [] } : initialStore(),
  )
  const [sound, setSound] = useState(false)
  const [autoplay, setAutoplay] = useState(false)
  const s = st.s
  const node = NODES[s.node]

  useEffect(() => {
    if (!node.auto) return
    const id = window.setTimeout(() => dispatch({ type: 'EVENT', event: node.auto!.event }), node.auto.ms)
    return () => window.clearTimeout(id)
  }, [s.node, node.auto])

  const send = useCallback((event: string) => dispatch({ type: 'EVENT', event }), [])
  const jumpTo = useCallback(
    (id: string) => {
      const ns = stateAt(id, s.lang)
      if (ns) dispatch({ type: 'SET', state: ns })
    },
    [s.lang],
  )

  const value = useMemo<Ctx>(
    () => ({
      s,
      node,
      scenario: SCENARIOS.find((x) => x.id === node.scenario)!,
      canBack: st.past.length > 0,
      send,
      back: () => dispatch({ type: 'BACK' }),
      jumpTo,
      startScenario: (scenario) => dispatch({ type: 'START', scenario }),
      setLang: (lang) => dispatch({ type: 'LANG', lang }),
      tickApprove: (value) => dispatch({ type: 'TICK_APPROVE', value }),
      blockNumber: () => dispatch({ type: 'BLOCK_NUMBER' }),
      sound,
      setSound,
      autoplay,
      setAutoplay,
      t: STRINGS[s.lang],
    }),
    [s, node, st.past.length, send, jumpTo, sound, autoplay],
  )
  return (
    <DemoCtx.Provider value={value}>
      <HoldWatcher />
      {children}
    </DemoCtx.Provider>
  )
}

/** Fires TIMEOUT when the 60-minute hold runs out (in real time, or ×60 when fast-forwarded). */
function HoldWatcher() {
  const { s, node, send } = useContext(DemoCtx)!
  const now = useNow(500)
  const left = holdLeft(s, now)
  useEffect(() => {
    if (left !== null && left <= 0 && node.on.TIMEOUT) send('TIMEOUT')
  }, [left, node, send])
  return null
}

export function holdLeft(s: DemoState, now: number): number | null {
  if (s.holdStart === null) return null
  return HOLD_MS - (s.holdBase + (now - s.holdStart) * s.holdSpeed)
}

export function useDemo() {
  const c = useContext(DemoCtx)
  if (!c) throw new Error('useDemo outside provider')
  return c
}

/** True when the guided "next" step is this event. Used to pulse the right button. */
export function useHint(event: string) {
  const { node } = useDemo()
  return node.next?.event === event
}

export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])
  return now
}

export function mmss(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000))
  const m = Math.floor(total / 60)
  const sec = total % 60
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

export function hhmmss(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const sec = total % 60
  return [h, m, sec].map((v) => String(v).padStart(2, '0')).join(':')
}

/** Phone clocks always show India time, whatever the viewer's time zone. */
export function istTime(ms: number) {
  return new Date(ms).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' })
}
export function istDate(ms: number) {
  return new Date(ms).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' })
}

export function speak(text: string, lang: Lang) {
  try {
    const synth = window.speechSynthesis
    if (!synth) return
    synth.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = lang === 'hi' ? 'hi-IN' : 'en-IN'
    const voice = synth.getVoices().find((v) => v.lang === u.lang) ?? synth.getVoices().find((v) => v.lang.startsWith(lang))
    if (voice) u.voice = voice
    u.rate = 0.92
    synth.speak(u)
  } catch {
    /* speech is a nice-to-have; fail silently */
  }
}

/** A short, soft two-tone chime for the guardian's alert. Only plays when sound is switched on. */
export function chime() {
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new Ctx()
    ;[880, 1320].forEach((f, i) => {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.frequency.value = f
      g.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.16)
      g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + i * 0.16 + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.16 + 0.3)
      o.connect(g).connect(ctx.destination)
      o.start(ctx.currentTime + i * 0.16)
      o.stop(ctx.currentTime + i * 0.16 + 0.32)
    })
    window.setTimeout(() => ctx.close(), 900)
  } catch {
    /* no audio available */
  }
}
