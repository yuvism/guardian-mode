import { ArrowRight, Cpu, GitBranch, RotateCcw } from 'lucide-react'
import { LEVEL_POLICY, assess } from '../demo/engine'
import { useDemo } from '../demo/store'
import { cn } from './ui'

export function Narration() {
  const { node, scenario, send, s, startScenario } = useDemo()
  const pct = Math.min(100, (node.step / scenario.total) * 100)
  return (
    <aside className="flex h-full min-h-0 flex-col rounded-3xl border border-white/10 bg-white/[0.035] p-5 shadow-2xl shadow-black/40 backdrop-blur-xl">
      <div className="flex items-center justify-between text-[11.5px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
        <span>
          Scenario {scenario.n} · {scenario.title}
        </span>
        <span className="tabular-nums">
          {node.step}/{scenario.total}
        </span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400 transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>

      <div className="no-scrollbar mt-4 min-h-0 flex-1 overflow-y-auto">
        <div key={node.title} className="animate-fade-up">
          <h3 className="text-[19px] font-semibold leading-snug text-white">{node.title}</h3>
          <p className="mt-2 text-[14.5px] leading-relaxed text-zinc-300">{node.body}</p>
        </div>

        {node.insight && (
          <div key={node.insight.text} className="mt-4 animate-fade-up rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
            <span
              className={cn(
                'rounded-md px-1.5 py-0.5 text-[10.5px] font-extrabold tracking-wider',
                node.insight.tag === 'D' ? 'bg-emerald-400/15 text-emerald-300' : 'bg-amber-400/15 text-amber-300',
              )}
            >
              {node.insight.tag === 'D' ? 'DATA' : 'JUDGMENT'}
            </span>
            <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-200">{node.insight.text}</p>
            {node.insight.src && (
              <a href={node.insight.src} target="_blank" rel="noreferrer" className="mt-1.5 inline-block text-[12px] font-medium text-violet-300 underline-offset-2 hover:underline">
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
            className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-left text-[14.5px] font-semibold text-zinc-900 shadow-lg shadow-violet-500/10 transition hover:bg-violet-50"
          >
            <span>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-violet-600">Next step</span>
              {node.next.label}
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="hidden rounded-md border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[11px] font-semibold text-zinc-500 lg:inline">→</kbd>
              <ArrowRight size={18} className="transition group-hover:translate-x-0.5" />
            </span>
          </button>
        )}
        {node.branches?.map((b) => (
          <button
            key={b.event}
            type="button"
            onClick={() => send(b.event)}
            className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-left text-[13.5px] font-medium text-zinc-200 transition hover:bg-white/[0.08]"
          >
            <GitBranch size={15} className="text-zinc-400" /> {b.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => startScenario(scenario.id)}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 text-[13px] font-medium text-zinc-400 transition hover:text-white"
        >
          <RotateCcw size={14} /> Restart this scenario
        </button>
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
      ? 'bg-red-500/15 text-red-300 ring-red-400/30'
      : v.level === 'MEDIUM'
        ? 'bg-amber-500/15 text-amber-300 ring-amber-400/30'
        : 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/30'
  return (
    <div className="mt-4 animate-fade-up rounded-2xl border border-white/10 bg-black/30 p-3.5">
      <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.12em] text-zinc-400">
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
            <span className={cn(sig.fired ? 'font-medium text-white' : 'text-zinc-500')}>{sig.rule}</span>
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
      {s.payment!.kind === 'P2M' && (
        <p className="mt-2 text-[12px] text-zinc-500">Verified merchants are exempt, so the rules don’t apply at all.</p>
      )}
    </div>
  )
}
