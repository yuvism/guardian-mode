import { useEffect, useState } from 'react'
import {
  BarChart3,
  ChevronUp,
  FileText,
  FlaskConical,
  Keyboard,
  MonitorSmartphone,
  Pause,
  Play,
  Presentation,
  RotateCcw,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react'
import { Narration } from './components/Narration'
import { Stage, ZoomToggle, useMedia, type Zoom } from './components/Stage'
import { cn } from './components/ui'
import { SCENARIOS, type ScenarioId } from './demo/flow'
import { DemoProvider, useDemo } from './demo/store'
import { Brief } from './pages/Brief'
import { Dashboard } from './pages/Dashboard'
import { Deck } from './pages/Deck'
import { Sandbox } from './pages/Sandbox'

export const REPO_URL = 'https://github.com/yuvism/guardian-mode'
export const LIVE_URL = 'https://yuvism.github.io/guardian-mode/'

export type Tab = 'demo' | 'brief' | 'deck' | 'sandbox' | 'dashboard'
const TABS: { id: Tab; label: string; short: string; key: string; icon: React.ReactNode; tool?: boolean }[] = [
  { id: 'demo', label: 'Prototype', short: 'Demo', key: 'P', icon: <MonitorSmartphone size={15} /> },
  { id: 'brief', label: 'Product brief', short: 'Brief', key: 'B', icon: <FileText size={15} /> },
  { id: 'deck', label: 'Deck', short: 'Deck', key: 'D', icon: <Presentation size={15} />, tool: true },
  { id: 'sandbox', label: 'Sandbox', short: 'Sandbox', key: 'S', icon: <FlaskConical size={15} />, tool: true },
  { id: 'dashboard', label: 'PM dashboard', short: 'Metrics', key: 'M', icon: <BarChart3 size={15} />, tool: true },
]

function tabFromUrl(): Tab {
  const q = new URLSearchParams(window.location.search).get('tab')
  const h = window.location.hash.replace('#', '')
  const t = (q || h) as Tab
  return TABS.some((x) => x.id === t) ? t : 'demo'
}

export default function App() {
  const [tab, setTab] = useState<Tab>(tabFromUrl)
  const [help, setHelp] = useState(false)
  useEffect(() => {
    const on = () => setTab(tabFromUrl())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const go = (t: Tab) => {
    const url = new URL(window.location.href)
    url.searchParams.delete('tab')
    url.searchParams.delete('slide')
    url.hash = t === 'demo' ? '' : t
    window.history.replaceState(null, '', url)
    setTab(t)
  }

  // Global shortcuts: tab letters and the help overlay.
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === '?') {
        setHelp((h) => !h)
        return
      }
      if (e.key === 'Escape') setHelp(false)
      const t = TABS.find((x) => x.key === e.key.toUpperCase())
      if (t && !(tab === 'deck' && ['F', 'G', 'N'].includes(e.key.toUpperCase()))) go(t.id)
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [tab]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <DemoProvider>
      <div className={cn('stage-bg flex min-h-full flex-col', tab === 'demo' && 'lg:h-full')}>
        <Header tab={tab} go={go} openHelp={() => setHelp(true)} />
        {tab === 'demo' && <DemoView />}
        {tab === 'brief' && <Brief />}
        {tab === 'deck' && <Deck />}
        {tab === 'sandbox' && <Sandbox />}
        {tab === 'dashboard' && <Dashboard />}
        {tab !== 'demo' && <Footer />}
        {help && <HelpOverlay onClose={() => setHelp(false)} />}
      </div>
    </DemoProvider>
  )
}

export function Footer({ className }: { className?: string }) {
  return (
    <footer className={cn('no-print relative px-4 pb-3 pt-2 text-[12px] text-[var(--text-muted)] lg:px-6', className)}>
      Concept prototype for a PM assignment. Not affiliated with PhonePe. No real payments and no real data.
    </footer>
  )
}

function GithubMark({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

function Header({ tab, go, openHelp }: { tab: Tab; go: (t: Tab) => void; openHelp: () => void }) {
  return (
    <header className="no-print relative z-20 flex items-center justify-between gap-3 border-b border-[var(--border)] bg-black/20 px-4 py-3 backdrop-blur-xl lg:px-6">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30">
          <ShieldCheck size={20} />
        </span>
        <div className="hidden min-w-0 leading-tight md:block">
          <div className="truncate text-[15px] font-bold text-white">
            Guardian Mode <span className="font-medium text-[var(--text-muted)]">for PhonePe</span>
          </div>
          <div className="truncate text-[12px] text-[var(--text-muted)]">A family pause button for risky UPI payments</div>
        </div>
      </div>
      <nav className="no-scrollbar flex min-w-0 overflow-x-auto rounded-full border border-white/10 bg-white/5 p-1 text-[13px] font-semibold" aria-label="Sections">
        {TABS.map((t, i) => (
          <span key={t.id} className="flex items-center">
            {t.tool && TABS[i - 1] && !TABS[i - 1].tool && <span className="mx-1 h-4 w-px bg-white/15" aria-hidden="true" />}
            <button
              type="button"
              onClick={() => go(t.id)}
              aria-current={tab === t.id ? 'page' : undefined}
              title={`${t.label}${t.tool ? ' (presentation tool, not a product feature)' : ''} · key ${t.key}`}
              className={cn(
                'flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1.5 transition sm:px-3.5',
                tab === t.id ? 'bg-white text-zinc-900 shadow' : 'text-zinc-300 hover:text-white',
              )}
            >
              {t.icon}
              <span className="hidden lg:inline">{t.label}</span>
              <span className="lg:hidden">{t.short}</span>
            </button>
          </span>
        ))}
      </nav>
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={openHelp}
          className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-[13px] font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white md:flex"
          title="Keyboard shortcuts (?)"
        >
          <Keyboard size={15} /> <span className="hidden xl:inline">Shortcuts</span>
        </button>
        <a
          href={REPO_URL}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-full border border-white/10 px-3.5 py-1.5 text-[13px] font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white md:flex"
        >
          <GithubMark /> <span className="hidden xl:inline">Source</span>
        </a>
      </div>
    </header>
  )
}

function ScenarioButtons({ onPick }: { onPick?: () => void }) {
  const { scenario, startScenario } = useDemo()
  return (
    <>
      {SCENARIOS.map((sc) => {
        const active = sc.id === scenario.id
        return (
          <button
            key={sc.id}
            type="button"
            onClick={() => {
              startScenario(sc.id)
              onPick?.()
            }}
            aria-pressed={active}
            className={cn(
              'group flex min-w-[150px] shrink-0 cursor-pointer items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition active:scale-[0.98]',
              active
                ? 'border-violet-400/50 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/10 shadow-lg shadow-violet-900/30'
                : 'border-white/[0.08] bg-white/[0.03] hover:border-white/15 hover:bg-white/[0.06]',
            )}
          >
            <span className={cn('grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-bold', active ? 'bg-white text-violet-700' : 'bg-white/10 text-zinc-300')}>
              {sc.n}
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 text-[13.5px] font-semibold text-white">
                {sc.title}
                {sc.id === 's2' && (
                  <span className="flex items-center gap-0.5 rounded-full bg-fuchsia-400/15 px-1.5 py-px text-[10px] font-bold uppercase tracking-wide text-fuchsia-100">
                    <Star size={9} fill="currentColor" /> Hero
                  </span>
                )}
              </span>
              <span className="block truncate text-[12px] text-[var(--text-muted)]">{sc.sub}</span>
            </span>
          </button>
        )
      })}
    </>
  )
}

/** Step durations for the 90-second autoplay, timed to the demo script (ms). */
const DUR: Record<string, number> = {
  s1_start: 3500, s1_amount: 4000, s1_pin: 3000, s1_success: 4500,
  s2_start: 4500, s2_ring: 3500, s2_call: 6500, s2_home: 3500, s2_send: 4000, s2_check: 7500, s2_alert: 6000,
  s2_ringPapa: 3500, s2_talk: 5000, s2_blocked: 5500, s2_report: 4000,
  s3_start: 4500, s3_q: 1900, s3_verdict: 4500, s3_done: 5000,
}
const AUTO_ORDER: ScenarioId[] = ['s1', 's2', 's3']

function useAutoplay() {
  const { autoplay, setAutoplay, node, s, send, startScenario } = useDemo()
  useEffect(() => {
    if (!autoplay || node.auto) return
    const id = window.setTimeout(() => {
      if (node.next && !node.next.event.startsWith('GOTO_')) send(node.next.event)
      else {
        const i = AUTO_ORDER.indexOf(node.scenario)
        if (i >= 0 && i < AUTO_ORDER.length - 1) startScenario(AUTO_ORDER[i + 1])
        else setAutoplay(false)
      }
    }, DUR[s.node] ?? 3500)
    return () => window.clearTimeout(id)
  }, [autoplay, s.node, s.answers.length]) // eslint-disable-line react-hooks/exhaustive-deps
}

function DemoView() {
  const { node, scenario, send, back, startScenario, autoplay, setAutoplay } = useDemo()
  const narrow = useMedia('(max-width: 899px)')
  const [zoom, setZoom] = useState<Zoom>('fit')
  const [sheet, setSheet] = useState(false)
  useAutoplay()

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === 'ArrowRight' && node.next) {
        e.preventDefault()
        send(node.next.event)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        back()
      } else if (/^[1-5]$/.test(e.key)) {
        startScenario(SCENARIOS[Number(e.key) - 1].id)
      } else if (e.key.toLowerCase() === 'r') {
        startScenario(scenario.id)
      } else if (e.key === 'Escape' && autoplay) {
        setAutoplay(false)
      }
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [node, send, back, startScenario, scenario.id, autoplay, setAutoplay])

  const playDemo = () => {
    if (autoplay) return setAutoplay(false)
    startScenario('s1')
    setAutoplay(true)
  }

  return (
    <div className="relative flex flex-1 flex-col lg:min-h-0">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      {!narrow && (
        <div className="relative z-10 px-4 pb-3 pt-4 lg:px-6">
          <div className="no-scrollbar flex items-stretch gap-2 overflow-x-auto pb-1">
            <ScenarioButtons />
            <div className="ml-auto flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={playDemo}
                className={cn(
                  'flex h-full cursor-pointer items-center gap-1.5 rounded-2xl px-3.5 text-[13px] font-semibold transition active:scale-[0.98]',
                  autoplay ? 'bg-white text-zinc-900' : 'border border-white/[0.08] text-zinc-200 hover:bg-white/[0.06]',
                )}
              >
                {autoplay ? <Pause size={14} /> : <Play size={14} />} {autoplay ? 'Stop demo' : '90-sec demo'}
              </button>
              <button
                type="button"
                onClick={() => startScenario(scenario.id)}
                className="flex h-full cursor-pointer items-center gap-1.5 rounded-2xl border border-white/[0.08] px-3.5 text-[13px] font-medium text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
                title="Restart the current scenario (R)"
              >
                <RotateCcw size={14} /> Reset
              </button>
            </div>
          </div>
        </div>
      )}
      <main className={cn('relative flex flex-1 flex-col gap-5 px-4 pb-3 lg:min-h-0 lg:flex-row lg:px-6', narrow && 'pb-24 pt-4')}>
        <section className="relative h-auto min-[900px]:h-[86vh] lg:h-auto lg:min-h-0 lg:flex-1">
          <Stage zoom={zoom} />
          {!narrow && (
            <div className="absolute right-0 top-0 z-20">
              <ZoomToggle zoom={zoom} setZoom={setZoom} />
            </div>
          )}
          {autoplay && (
            <div className="pointer-events-none absolute inset-x-0 bottom-2 z-30 flex justify-center px-4">
              <div key={node.title} className="animate-fade-up rounded-2xl bg-black/80 px-5 py-3 text-center shadow-2xl ring-1 ring-white/10 backdrop-blur">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-fuchsia-200">
                  Demo · Scenario {scenario.n} · {scenario.title}
                </div>
                <div className="text-[17px] font-semibold text-white">{node.title}</div>
              </div>
            </div>
          )}
        </section>
        <div className="shrink-0 lg:h-full lg:w-[360px] xl:w-[384px]">
          <Narration />
        </div>
      </main>
      <footer className="relative flex flex-wrap items-center justify-between gap-2 px-4 pb-3 text-[12px] text-[var(--text-muted)] lg:px-6">
        <span>Concept prototype for a PM assignment. Not affiliated with PhonePe. No real payments and no real data.</span>
        <span className="hidden lg:inline">
          Click inside either phone, or use <kbd className="rounded border border-white/15 px-1">←</kbd>{' '}
          <kbd className="rounded border border-white/15 px-1">→</kbd> · <kbd className="rounded border border-white/15 px-1">?</kbd> for all shortcuts
        </span>
      </footer>

      {narrow && (
        <>
          <button
            type="button"
            onClick={() => setSheet(true)}
            className="fixed inset-x-3 bottom-3 z-40 flex cursor-pointer items-center justify-between rounded-2xl border border-white/10 bg-[var(--surface-2)] px-4 py-3 text-left shadow-2xl"
            aria-expanded={sheet}
          >
            <span>
              <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">Scenario {scenario.n} of 5</span>
              <span className="text-[15px] font-semibold text-white">{scenario.title}</span>
            </span>
            <ChevronUp size={20} className="text-zinc-300" />
          </button>
          {sheet && (
            <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Choose a scenario">
              <button type="button" className="absolute inset-0 bg-black/60" aria-label="Close" onClick={() => setSheet(false)} />
              <div className="absolute inset-x-0 bottom-0 animate-fade-up rounded-t-3xl border-t border-white/10 bg-[var(--surface-1)] p-4 pb-6">
                <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-white/20" />
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[15px] font-semibold text-white">Scenarios</span>
                  <button type="button" onClick={playDemo} className="flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-zinc-900">
                    {autoplay ? <Pause size={13} /> : <Play size={13} />} {autoplay ? 'Stop' : '90-sec demo'}
                  </button>
                </div>
                <div className="flex flex-col gap-2 [&>button]:min-w-0">
                  <ScenarioButtons onPick={() => setSheet(false)} />
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

function HelpOverlay({ onClose }: { onClose: () => void }) {
  const rows: [string, string][] = [
    ['→ / ←', 'Next step / previous step (prototype); next / previous slide (deck)'],
    ['1 – 5', 'Jump to scenario 1–5'],
    ['R', 'Restart the current scenario'],
    ['P · B · D · S · M', 'Prototype · Brief · Deck · Sandbox · PM dashboard'],
    ['F · G · N', 'Deck: fullscreen · grid overview · speaker notes'],
    ['Esc', 'Stop the autoplay demo, close this panel'],
    ['?', 'Show or hide this panel'],
  ]
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts">
      <button type="button" className="absolute inset-0 bg-black/70" aria-label="Close" onClick={onClose} />
      <div className="relative w-full max-w-lg animate-fade-up rounded-3xl border border-white/10 bg-[var(--surface-1)] p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-[18px] font-semibold text-white">
            <Keyboard size={18} /> Keyboard shortcuts
          </h2>
          <button type="button" onClick={onClose} className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-zinc-300 hover:bg-white/10" aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <dl className="divide-y divide-white/10">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-start gap-4 py-2.5 text-[14px]">
              <dt className="w-32 shrink-0 font-mono font-semibold text-violet-200">{k}</dt>
              <dd className="text-[var(--text)]">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[12.5px] text-[var(--text-muted)]">
          Deck, Sandbox and PM dashboard are presentation tools around the prototype, not product features.
        </p>
      </div>
    </div>
  )
}
