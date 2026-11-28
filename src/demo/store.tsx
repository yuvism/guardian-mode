import { createContext, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import { NODES, SCENARIOS, baseState, type DemoState, type FlowNode, type ScenarioId } from './flow'
import { STRINGS, type Lang } from './i18n'

type Action =
  | { type: 'EVENT'; event: string }
  | { type: 'START'; scenario: ScenarioId }
  | { type: 'LANG'; lang: Lang }
  | { type: 'TICK_APPROVE'; value: boolean }
  | { type: 'BLOCK_NUMBER' }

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

function reducer(s: DemoState, a: Action): DemoState {
  switch (a.type) {
    case 'START':
      return start(a.scenario, s.lang)
    case 'LANG':
      return { ...s, lang: a.lang }
    case 'TICK_APPROVE':
      return { ...s, approveTicked: a.value }
    case 'BLOCK_NUMBER':
      return { ...s, numberBlocked: true }
    case 'EVENT': {
      const ev = a.event
      if (ev.startsWith('GOTO_')) return start(ev.slice(5) as ScenarioId, s.lang)
      if (s.node === 's3_q' && (ev === 'ANSWER_YES' || ev === 'ANSWER_NO')) {
        const answers = [...s.answers, ev === 'ANSWER_YES']
        const ns = { ...s, answers }
        return answers.length >= 3 ? go(ns, 's3_verdict') : ns
      }
      if (ev === 'CONFIRM_APPROVE') s = { ...s, approveTicked: true }
      const target = NODES[s.node]?.on[ev]
      return target ? go(s, target) : s
    }
  }
}

/**
 * Deep links: ?step=s2_alert opens the demo at that step (handy for interviews and screenshots),
 * &lang=hi switches the parent phone to Hindi. The path is found by a breadth-first search over
 * the flow graph and replayed through the reducer, so the state is identical to clicking through.
 */
function initialState(): DemoState {
  const params = new URLSearchParams(window.location.search)
  const lang: Lang = params.get('lang') === 'hi' ? 'hi' : 'en'
  const target = params.get('step')
  const fallback = start('s2', lang)
  if (!target || !NODES[target]) return fallback
  const sc = SCENARIOS.find((x) => x.id === NODES[target].scenario)!
  const queue: { id: string; path: string[] }[] = [{ id: sc.start, path: [] }]
  const seen = new Set([sc.start])
  while (queue.length) {
    const { id, path } = queue.shift()!
    if (id === target) {
      let st = start(sc.id, lang)
      for (const ev of path) st = reducer(st, { type: 'EVENT', event: ev })
      return st
    }
    const n = NODES[id]
    const edges = Object.entries(n.on)
    if (id === 's3_q') edges.push(['ANSWER_YES', 's3_verdict'])
    for (const [ev, to] of edges) {
      if (seen.has(to)) continue
      seen.add(to)
      queue.push({ id: to, path: id === 's3_q' && ev === 'ANSWER_YES' ? [...path, ev, ev, ev] : [...path, ev] })
    }
  }
  return fallback
}

interface Ctx {
  s: DemoState
  node: FlowNode
  scenario: (typeof SCENARIOS)[number]
  send: (event: string) => void
  startScenario: (id: ScenarioId) => void
  setLang: (l: Lang) => void
  tickApprove: (v: boolean) => void
  blockNumber: () => void
  t: (typeof STRINGS)['en']
}

const DemoCtx = createContext<Ctx | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [s, dispatch] = useReducer(reducer, undefined, initialState)
  const node = NODES[s.node]

  useEffect(() => {
    if (!node.auto) return
    const id = window.setTimeout(() => dispatch({ type: 'EVENT', event: node.auto!.event }), node.auto.ms)
    return () => window.clearTimeout(id)
  }, [s.node, node.auto])

  const value = useMemo<Ctx>(
    () => ({
      s,
      node,
      scenario: SCENARIOS.find((x) => x.id === node.scenario)!,
      send: (event) => dispatch({ type: 'EVENT', event }),
      startScenario: (scenario) => dispatch({ type: 'START', scenario }),
      setLang: (lang) => dispatch({ type: 'LANG', lang }),
      tickApprove: (value) => dispatch({ type: 'TICK_APPROVE', value }),
      blockNumber: () => dispatch({ type: 'BLOCK_NUMBER' }),
      t: STRINGS[s.lang],
    }),
    [s, node],
  )
  return <DemoCtx.Provider value={value}>{children}</DemoCtx.Provider>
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

export function speak(text: string, lang: Lang) {
  try {
    const synth = window.speechSynthesis
    if (!synth) return
    synth.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = lang === 'hi' ? 'hi-IN' : 'en-IN'
    u.rate = 0.92
    synth.speak(u)
  } catch {
    /* speech is a nice-to-have */
  }
}
