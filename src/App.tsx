import { useEffect, useState } from 'react'
import { FileText, MonitorSmartphone, RotateCcw, ShieldCheck, Star } from 'lucide-react'
import { Narration } from './components/Narration'
import { Stage } from './components/Stage'
import { cn } from './components/ui'
import { SCENARIOS } from './demo/flow'
import { DemoProvider, useDemo } from './demo/store'
import { Brief } from './pages/Brief'

export const REPO_URL = 'https://github.com/yuvism/guardian-mode'
export const LIVE_URL = 'https://yuvism.github.io/guardian-mode/'

type Tab = 'demo' | 'brief'
const tabFromHash = (): Tab => (window.location.hash.startsWith('#brief') ? 'brief' : 'demo')

export default function App() {
  const [tab, setTab] = useState<Tab>(tabFromHash)
  useEffect(() => {
    const on = () => setTab(tabFromHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const go = (t: Tab) => {
    window.location.hash = t === 'brief' ? 'brief' : ''
    setTab(t)
  }
  return (
    <DemoProvider>
      <div className={cn('stage-bg flex min-h-full flex-col', tab === 'demo' && 'lg:h-full')}>
        <Header tab={tab} go={go} />
        {tab === 'demo' ? <DemoView /> : <Brief />}
      </div>
    </DemoProvider>
  )
}

function GithubMark({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

function Header({ tab, go }: { tab: Tab; go: (t: Tab) => void }) {
  return (
    <header className="no-print relative z-20 flex items-center justify-between gap-3 border-b border-white/[0.06] bg-black/20 px-4 py-3 backdrop-blur-xl lg:px-6">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30">
          <ShieldCheck size={20} />
        </span>
        <div className="min-w-0 leading-tight">
          <div className="truncate text-[15px] font-bold text-white">
            Guardian Mode <span className="font-medium text-zinc-500">for PhonePe</span>
          </div>
          <div className="hidden truncate text-[12px] text-zinc-400 sm:block">A family pause button for risky UPI payments</div>
        </div>
      </div>
      <nav className="flex shrink-0 rounded-full border border-white/10 bg-white/5 p-1 text-[13px] font-semibold">
        {(
          [
            ['demo', 'Prototype', <MonitorSmartphone key="d" size={15} />],
            ['brief', 'Product brief', <FileText key="b" size={15} />],
          ] as const
        ).map(([id, label, icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => go(id)}
            className={cn(
              'flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 transition sm:px-4',
              tab === id ? 'bg-white text-zinc-900 shadow' : 'text-zinc-300 hover:text-white',
            )}
          >
            {icon}
            <span className={cn(id === 'brief' && 'hidden sm:inline')}>{label}</span>
            {id === 'brief' && <span className="sm:hidden">Brief</span>}
          </button>
        ))}
      </nav>
      <a
        href={REPO_URL}
        target="_blank"
        rel="noreferrer"
        className="hidden shrink-0 items-center gap-2 rounded-full border border-white/10 px-3.5 py-1.5 text-[13px] font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white md:flex"
      >
        <GithubMark /> Source
      </a>
    </header>
  )
}

function ScenarioBar() {
  const { scenario, startScenario } = useDemo()
  return (
    <div className="relative z-10 px-4 pb-3 pt-4 lg:px-6">
      <div className="no-scrollbar flex items-stretch gap-2 overflow-x-auto pb-1">
        {SCENARIOS.map((sc) => {
          const active = sc.id === scenario.id
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => startScenario(sc.id)}
              className={cn(
                'group flex min-w-[178px] shrink-0 cursor-pointer items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition',
                active
                  ? 'border-violet-400/50 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/10 shadow-lg shadow-violet-900/30'
                  : 'border-white/[0.08] bg-white/[0.03] hover:border-white/15 hover:bg-white/[0.06]',
              )}
            >
              <span
                className={cn(
                  'grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-bold',
                  active ? 'bg-white text-violet-700' : 'bg-white/10 text-zinc-300',
                )}
              >
                {sc.n}
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 text-[13.5px] font-semibold text-white">
                  {sc.title}
                  {sc.id === 's2' && (
                    <span className="flex items-center gap-0.5 rounded-full bg-fuchsia-400/15 px-1.5 py-px text-[10px] font-bold uppercase tracking-wide text-fuchsia-200">
                      <Star size={9} fill="currentColor" /> Hero
                    </span>
                  )}
                </span>
                <span className="block truncate text-[12px] text-zinc-400">{sc.sub}</span>
              </span>
            </button>
          )
        })}
        <button
          type="button"
          onClick={() => startScenario(scenario.id)}
          className="ml-auto flex shrink-0 cursor-pointer items-center gap-1.5 rounded-2xl border border-white/[0.08] px-3.5 text-[13px] font-medium text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
          title="Restart the current scenario"
        >
          <RotateCcw size={14} /> Reset
        </button>
      </div>
    </div>
  )
}

function DemoView() {
  const { node, send } = useDemo()
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowRight' || e.metaKey || e.ctrlKey || e.altKey) return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (node.next) {
        e.preventDefault()
        send(node.next.event)
      }
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [node, send])

  return (
    <div className="relative flex flex-1 flex-col lg:min-h-0">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <ScenarioBar />
      <main className="relative flex flex-1 flex-col gap-5 px-4 pb-3 lg:min-h-0 lg:flex-row lg:px-6">
        <section className="h-auto min-[900px]:h-[86vh] lg:h-auto lg:min-h-0 lg:flex-1">
          <Stage />
        </section>
        <div className="shrink-0 lg:h-full lg:w-[360px] xl:w-[384px]">
          <Narration />
        </div>
      </main>
      <footer className="relative flex flex-wrap items-center justify-between gap-2 px-4 pb-3 text-[12px] text-zinc-500 lg:px-6">
        <span>Concept prototype for a PM assignment. Not affiliated with PhonePe. No real payments and no real data.</span>
        <span className="hidden lg:inline">
          Tip: click inside either phone, or press <kbd className="rounded border border-white/15 px-1">→</kbd> for the next step
        </span>
      </footer>
    </div>
  )
}
