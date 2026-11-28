import { useMemo } from 'react'
import { ArrowLeft, ArrowRight, Cpu, GitBranch, RotateCcw } from 'lucide-react'
import { LEVEL_POLICY, assess } from '../demo/engine'
import { NODES } from '../demo/flow'
import { mainPath, useDemo } from '../demo/store'
import { cn } from './ui'

export function Tag({ kind, source }: { kind: 'D' | 'J'; source?: string }) {
  const tip = kind === 'D' ? `Data · ${source ?? 'sourced'}` : 'Judgment: my assumption, to be validated'
  return (
    <span className="group relative inline-flex align-middle" tabIndex={0} aria-label={tip}>
      <span
        className={cn(
          'cursor-help rounded-md px-1.5 py-0.5 text-[10.5px] font-extrabold tracking-wider',
          kind === 'D' ? 'bg-emerald-400/15 text-emerald-300' : 'bg-amber-400/15 text-amber-300',
        )}
      >
        {kind === 'D' ? 'DATA' : 'JUDGMENT'}
      </span>
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-0 z-30 mb-1.5 w-max max-w-[260px] rounded-lg bg-zinc-950 px-2.5 py-1.5 text-[12px] font-medium normal-case tracking-normal text-zinc-100 opacity-0 shadow-xl ring-1 ring-white/10 transition group-hover:opacity-100 group-focus:opacity-100"
      >
        {tip}
      </span>
    </span>
  )
}

export function Narration() {
  const { node, scenario, send, s, startScenario, jumpTo, back, canBack } = useDemo()
  const path = useMemo(() => mainPath(scenario.id), [scenario.id])
  const idx = path.indexOf(s.node)
  return (
    <aside className="flex h-full min-h-0 flex-col rounded-3xl border border-white/10 bg-[var(--surface-1)]/70 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl">
      <div className="flex items-center justify-between text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
        <span>
          Scenario {scenario.n} · {scenario.title}
        </span>
        <span className="tabular-nums">
          {node.step}/{scenario.total}
        </span>
      </div>
      <nav className="mt-2.5 flex gap-1" aria-label="Steps in this scenario">
        {path.map((id, i) => {
          const done = idx === -1 ? NODES[id].step <= node.step : i <= idx
          return (
            <button
              key={id}
              type="button"
              onClick={() => jumpTo(id)}
              title={`Step ${i + 1}: ${NODES[id].title}`}
              aria-label={`Go to step ${i + 1}: ${NODES[id].title}`}
              aria-current={id === s.node ? 'step' : undefined}
              className="group flex h-4 flex-1 cursor-pointer items-center"
            >
              <span
                className={cn(
                  'h-1.5 w-full rounded-full transition group-hover:h-2',
                  done ? 'bg-gradient-to-r from-violet-400 to-fuchsia-400' : 'bg-white/12 group-hover:bg-white/25',
                  id === s.node && 'ring-2 ring-violet-300/40',
                )}
              />
            </button>
          )
        })}
      </nav>

      <div className="no-scrollbar mt-3 min-h-0 flex-1 overflow-y-auto">
        <div key={node.title} className="animate-fade-up">
          <h3 className="text-[19px] font-semibold leading-snug text-white">{node.title}</h3>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--text)] opacity-90">{node.body}</p>
        </div>

        {node.insight && (
          <div key={node.insight.text} className="mt-4 animate-fade-up rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
            <Tag kind={node.insight.tag} source={node.insight.srcLabel} />
            <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-200">{node.insight.text}</p>
            {node.insight.src && (
              <a
                href={node.insight.src}
                target="_blank"
                rel="noreferrer"
                className="mt-1.5 inline-block text-[12px] font-medium text-[var(--accent-text)] underline-offset-2 hover:underline"
              >
                Source: {node.insight.srcLabel} ↗
              </a>
            )}
          </div>
        )}

        {node.engine && s.payment && <EnginePanel />}
      </div>

      <div className="mt-4 space-y-2">
        {node.next && (
          <button
            type="button"
            onClick={() => send(node.next!.event)}
            className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-left text-[14.5px] font-semibold text-zinc-900 shadow-lg shadow-violet-500/10 transition hover:bg-violet-50 active:scale-[0.98]"
          >
            <span>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-violet-700">Next step</span>
              {node.next.label}
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="hidden rounded-md border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[11px] font-semibold text-zinc-600 lg:inline">→</kbd>
              <ArrowRight size={18} className="transition group-hover:translate-x-0.5" />
            </span>
          </button>
        )}
        {node.branches?.map((b) => (
          <button
            key={b.event}
            type="button"
            onClick={() => send(b.event)}
            className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-left text-[13.5px] font-medium text-zinc-200 transition hover:bg-white/[0.08] active:scale-[0.98]"
          >
            <GitBranch size={15} className="text-zinc-400" /> {b.label}
          </button>
        ))}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={back}
            disabled={!canBack}
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 text-[13px] font-medium text-zinc-300 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft size={14} /> Back <kbd className="hidden rounded border border-white/15 px-1 text-[11px] lg:inline">←</kbd>
          </button>
          <button
            type="button"
            onClick={() => startScenario(scenario.id)}
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 text-[13px] font-medium text-zinc-300 transition hover:text-white"
          >
            <RotateCcw size={14} /> Restart <kbd className="hidden rounded border border-white/15 px-1 text-[11px] lg:inline">R</kbd>
          </button>
        </div>
      </div>
    </aside>
  )
}

function EnginePanel() {
  const { s } = useDemo()
  const v = assess(s.payment!)
  const policy = LEVEL_POLICY[v.level]
  const tone =
    v.level === 'HIGH' || v.level === 'BLOCKED'
      ? 'bg-red-500/15 text-red-200 ring-red-400/30'
      : v.level === 'MEDIUM'
        ? 'bg-amber-500/15 text-amber-200 ring-amber-400/30'
        : 'bg-emerald-500/15 text-emerald-200 ring-emerald-400/30'
  return (
    <div className="mt-4 animate-fade-up rounded-2xl border border-white/10 bg-black/30 p-3.5">
      <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
        <Cpu size={14} /> Risk engine · explainable rules
      </div>
      <ul className="mt-2.5 space-y-1.5">
        {v.signals.map((sig) => (
          <li key={sig.id} className="flex items-start gap-2.5 text-[13px] leading-snug">
            <span
              className={cn(
                'mt-[5px] h-2 w-2 shrink-0 rounded-full transition',
                sig.fired ? 'bg-red-400 shadow-[0_0_10px_2px_rgba(248,113,113,0.6)]' : 'bg-zinc-600',
              )}
            />
            <span className={cn(sig.fired ? 'font-medium text-white' : 'text-zinc-400')}>
              {sig.rule}
              <span className="sr-only">{sig.fired ? ' (fired)' : ' (not fired)'}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className={cn('mt-3 flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-[12.5px] ring-1', tone)}>
        <span className="font-bold">
          {policy.label}
          {v.level !== 'EXEMPT' && ` · ${v.fired}/5`}
        </span>
        <span className="text-right">{policy.action}</span>
      </div>
      {s.payment!.kind === 'P2M' && <p className="mt-2 text-[12px] text-zinc-400">Verified merchants are exempt, so the rules don’t apply at all.</p>}
    </div>
  )
}
