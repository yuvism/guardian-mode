import { useMemo, useState } from 'react'
import { Bell, BellOff, Check, FlaskConical, PauseCircle, PlayCircle, ShieldAlert, ShieldCheck, ShieldX } from 'lucide-react'
import { cn } from '../components/ui'
import { CASES } from '../demo/cases'
import { LEVEL_POLICY, assess, inr, type FRI, type Level, type Payment, type PayeeHistory, type SignalId } from '../demo/engine'

type HistoryChoice = 'new' | 'recent' | 'established' | 'trusted'
const HISTORY: { id: HistoryChoice; label: string; maps: PayeeHistory }[] = [
  { id: 'new', label: 'New (never paid)', maps: 'NEW' },
  { id: 'recent', label: 'Paid in the last 30 days', maps: 'RECENT' },
  { id: 'established', label: 'Paid before, 30+ days ago', maps: 'ESTABLISHED' },
  { id: 'trusted', label: 'Marked trusted by Riya', maps: 'ESTABLISHED' },
]

const REASON: Record<SignalId, string> = {
  amount: 'It is a person-to-person payment of ₹10,000 or more.',
  newPayee: 'Papa hasn’t paid this person for 30+ days without a flag, and it’s ₹2,000 or more.',
  call: 'Papa is on a call (or just was), and it’s ₹2,000 or more.',
  screen: 'Papa’s screen is being shared, and it’s ₹2,000 or more.',
  fri: 'DoT has flagged the payee’s number as medium or high risk.',
}

const PAPA: Record<Level, { icon: React.ReactNode; text: string }> = {
  NONE: { icon: <PlayCircle size={18} />, text: 'Straight to the UPI PIN. No pause.' },
  EXEMPT: { icon: <PlayCircle size={18} />, text: 'Verified shop: straight to the UPI PIN. Never paused.' },
  NOTE: { icon: <PlayCircle size={18} />, text: 'Straight to the UPI PIN. No pause.' },
  MEDIUM: { icon: <PauseCircle size={18} />, text: 'Short pause with the reasons and a fact box. He can continue on his own.' },
  HIGH: { icon: <PauseCircle size={18} />, text: 'Paused before the PIN: Call Riya · Wait for Riya (60:00) · Cancel. Auto-cancels after 60 minutes.' },
  BLOCKED: { icon: <ShieldX size={18} />, text: 'Declined: the number is flagged as very high risk (existing protection).' },
}
const RIYA: Record<Level, { icon: React.ReactNode; text: string }> = {
  NONE: { icon: <BellOff size={18} />, text: 'Nothing. She never sees everyday payments.' },
  EXEMPT: { icon: <BellOff size={18} />, text: 'Nothing.' },
  NOTE: { icon: <Bell size={18} />, text: 'A quiet note in her log. No alert, no action needed.' },
  MEDIUM: { icon: <Bell size={18} />, text: 'An alert with the reasons, so she can call if she wants.' },
  HIGH: { icon: <ShieldAlert size={18} />, text: 'An urgent alert: Call Papa · Block · Approve (Approve needs “I spoke to Papa”).' },
  BLOCKED: { icon: <Bell size={18} />, text: 'A log entry that a flagged number was blocked.' },
}

const LEVEL_TONE: Record<Level, string> = {
  NONE: 'bg-emerald-500/15 text-emerald-200 ring-emerald-400/30',
  EXEMPT: 'bg-emerald-500/15 text-emerald-200 ring-emerald-400/30',
  NOTE: 'bg-sky-500/15 text-sky-200 ring-sky-400/30',
  MEDIUM: 'bg-amber-500/15 text-amber-200 ring-amber-400/30',
  HIGH: 'bg-red-500/15 text-red-200 ring-red-400/30',
  BLOCKED: 'bg-red-500/15 text-red-200 ring-red-400/30',
}

interface Controls {
  amount: number
  history: HistoryChoice
  merchant: boolean
  call: boolean
  screen: boolean
  fri: FRI
}

const toPayment = (c: Controls): Payment => ({
  payeeName: 'Payee',
  payeeId: 'payee@pay',
  amount: c.amount,
  kind: c.merchant ? 'P2M' : 'P2P',
  merchantVerified: c.merchant,
  payeeHistory: HISTORY.find((h) => h.id === c.history)!.maps,
  onActiveCall: c.call,
  minutesSinceCall: c.call ? 0 : null,
  screenShared: c.screen,
  payeeFRI: c.fri,
  usualAmount: 500,
})

const fromCase = (p: Payment): Controls => ({
  amount: p.amount,
  history: p.payeeHistory === 'NEW' ? 'new' : p.payeeHistory === 'RECENT' ? 'recent' : 'established',
  merchant: p.kind === 'P2M' && p.merchantVerified,
  call: p.onActiveCall,
  screen: p.screenShared,
  fri: p.payeeFRI,
})

export function Sandbox() {
  const [c, setC] = useState<Controls>(() => fromCase(CASES[1].input))
  const [preset, setPreset] = useState<number | null>(2)
  const v = useMemo(() => assess(toPayment(c)), [c])
  const update = (patch: Partial<Controls>) => {
    setC((x) => ({ ...x, ...patch }))
    setPreset(null)
  }
  const presetCase = preset ? CASES.find((x) => x.n === preset) : undefined
  const policy = LEVEL_POLICY[v.level]

  return (
    <div className="flex-1 px-4 py-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[var(--accent-text)]">
              <FlaskConical size={14} /> Sandbox · presentation tool, not a product feature
            </div>
            <h1 className="mt-1 text-[26px] font-bold text-white">Try the risk engine</h1>
            <p className="mt-1 max-w-2xl text-[14.5px] text-[var(--text-muted)]">
              Change the payment and watch which of the five signals fire. The presets are the same ten cases the unit tests check, so the sandbox and the
              tests can’t disagree.
            </p>
          </div>
        </div>

        <section aria-label="Presets" className="mb-5">
          <h2 className="mb-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">Test-case presets</h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {CASES.map((k) => {
              const ok = assess(k.input).level === k.expect
              return (
                <button
                  key={k.n}
                  type="button"
                  onClick={() => {
                    setC(fromCase(k.input))
                    setPreset(k.n)
                  }}
                  aria-pressed={preset === k.n}
                  className={cn(
                    'cursor-pointer rounded-xl border p-2.5 text-left text-[12.5px] leading-snug transition active:scale-[0.98]',
                    preset === k.n ? 'border-violet-400/60 bg-violet-500/15' : 'border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]',
                  )}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-bold text-white">#{k.n}</span>
                    <span className={cn('rounded-md px-1.5 py-0.5 text-[10.5px] font-bold ring-1', LEVEL_TONE[k.expect])}>{k.expect}</span>
                  </span>
                  <span className="mt-1 block text-[var(--text)]">{k.label}</span>
                  <span className={cn('mt-1 flex items-center gap-1 text-[11px] font-semibold', ok ? 'text-emerald-300' : 'text-red-300')}>
                    {ok ? <Check size={12} /> : <ShieldX size={12} />} {ok ? 'matches unit test' : 'does NOT match test'}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
          <section aria-label="Payment controls" className="space-y-5 rounded-3xl border border-white/10 bg-[var(--surface-1)] p-5">
            <div>
              <label htmlFor="amt" className="flex items-baseline justify-between text-[13px] font-semibold text-[var(--text)]">
                Amount <span className="tnum text-[22px] font-bold text-white">{inr(c.amount)}</span>
              </label>
              <input
                id="amt"
                type="range"
                min={100}
                max={100000}
                step={100}
                value={c.amount}
                onChange={(e) => update({ amount: Number(e.target.value) })}
                className="mt-2 w-full accent-violet-500"
              />
              <div className="mt-1 flex justify-between text-[11.5px] text-[var(--text-muted)]">
                <span>₹100</span>
                <span>₹2,000 floor</span>
                <span>₹10,000 line</span>
                <span>₹1,00,000 (UPI P2P cap)</span>
              </div>
            </div>

            <fieldset>
              <legend className="mb-2 text-[13px] font-semibold text-[var(--text)]">Who is being paid?</legend>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { v: false, label: 'A person (P2P)' },
                  { v: true, label: 'A verified shop (P2M)' },
                ].map((o) => (
                  <label
                    key={o.label}
                    className={cn(
                      'cursor-pointer rounded-xl border px-3 py-2.5 text-[13.5px] transition',
                      c.merchant === o.v ? 'border-violet-400/60 bg-violet-500/15 text-white' : 'border-white/10 text-[var(--text)] hover:bg-white/[0.05]',
                    )}
                  >
                    <input type="radio" name="kind" className="sr-only" checked={c.merchant === o.v} onChange={() => update({ merchant: o.v })} />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-[13px] font-semibold text-[var(--text)]">Payee history</legend>
              <div className="grid grid-cols-2 gap-2">
                {HISTORY.map((h) => (
                  <label
                    key={h.id}
                    className={cn(
                      'cursor-pointer rounded-xl border px-3 py-2.5 text-[13.5px] transition',
                      c.history === h.id ? 'border-violet-400/60 bg-violet-500/15 text-white' : 'border-white/10 text-[var(--text)] hover:bg-white/[0.05]',
                    )}
                  >
                    <input type="radio" name="hist" className="sr-only" checked={c.history === h.id} onChange={() => update({ history: h.id })} />
                    {h.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-2 gap-2">
              {[
                { k: 'call' as const, label: 'On a call right now' },
                { k: 'screen' as const, label: 'Screen being shared' },
              ].map((o) => (
                <label
                  key={o.k}
                  className={cn(
                    'flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 text-[13.5px] transition',
                    c[o.k] ? 'border-violet-400/60 bg-violet-500/15 text-white' : 'border-white/10 text-[var(--text)] hover:bg-white/[0.05]',
                  )}
                >
                  {o.label}
                  <input type="checkbox" checked={c[o.k]} onChange={(e) => update({ [o.k]: e.target.checked })} className="h-4 w-4 accent-violet-500" />
                </label>
              ))}
            </div>

            <div>
              <label htmlFor="fri" className="mb-2 block text-[13px] font-semibold text-[var(--text)]">
                DoT fraud-risk flag on the payee’s number
              </label>
              <select
                id="fri"
                value={c.fri}
                onChange={(e) => update({ fri: e.target.value as FRI })}
                className="w-full cursor-pointer rounded-xl border border-white/10 bg-[var(--surface-2)] px-3 py-2.5 text-[14px] text-white"
              >
                <option value="NONE">None</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="VERY_HIGH">Very high</option>
              </select>
            </div>
          </section>

          <section aria-label="Engine result" aria-live="polite" className="space-y-4">
            <div className={cn('rounded-3xl p-5 ring-1', LEVEL_TONE[v.level])}>
              <div className="text-[12px] font-bold uppercase tracking-[0.14em] opacity-80">Risk level</div>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-3">
                <span className="text-[30px] font-extrabold text-white">{v.level}</span>
                <span className="text-[15px] font-semibold">{policy.label}{v.level !== 'EXEMPT' && ` · ${v.fired} of 5 signals`}</span>
              </div>
              <p className="mt-1 text-[14.5px] text-white/90">{policy.action}</p>
              {presetCase && (
                <p className="mt-2 flex items-center gap-1.5 text-[12.5px] font-semibold text-white/90">
                  <Check size={14} /> Preset #{presetCase.n} expects {presetCase.expect}, and the engine says {v.level}.
                </p>
              )}
            </div>

            <div className="rounded-3xl border border-white/10 bg-[var(--surface-1)] p-5">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">Signals</h2>
              <ul className="mt-3 space-y-2.5">
                {v.signals.map((s) => (
                  <li key={s.id} className="flex items-start gap-3 text-[14px]">
                    <span
                      className={cn(
                        'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-bold',
                        s.fired ? 'bg-red-500 text-white' : 'bg-white/10 text-[var(--text-muted)]',
                      )}
                      aria-hidden="true"
                    >
                      {s.fired ? '!' : '–'}
                    </span>
                    <span>
                      <span className={cn('font-semibold', s.fired ? 'text-white' : 'text-[var(--text-muted)]')}>{s.rule}</span>
                      <span className="sr-only">{s.fired ? ' (fired)' : ' (not fired)'}</span>
                      {s.fired && <span className="block text-[13px] text-[var(--text)]">{REASON[s.id]}</span>}
                    </span>
                  </li>
                ))}
              </ul>
              {v.level === 'HIGH' && (
                <p className="mt-3 text-[12.5px] text-[var(--text-muted)]">HIGH needs two or more signals including a payee, DoT or screen-share signal.</p>
              )}
              {v.level === 'NOTE' && (
                <p className="mt-3 text-[12.5px] text-[var(--text-muted)]">Only the amount fired, and Papa has paid this person safely for 30+ days, so nothing pauses.</p>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Preview who="What Papa sees" tone="papa" {...PAPA[v.level]} />
              <Preview who="What Riya sees" tone="riya" {...RIYA[v.level]} />
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

function Preview({ who, icon, text, tone }: { who: string; icon: React.ReactNode; text: string; tone: 'papa' | 'riya' }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white p-4 text-zinc-900">
      <div className="flex items-center gap-2">
        <span
          className={cn(
            'grid h-8 w-8 place-items-center rounded-full text-[13px] font-bold text-white',
            tone === 'papa' ? 'bg-gradient-to-br from-violet-500 to-indigo-600' : 'bg-gradient-to-br from-pink-500 to-orange-500',
          )}
          aria-hidden="true"
        >
          {tone === 'papa' ? <ShieldCheck size={15} /> : 'R'}
        </span>
        <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-zinc-600">{who}</span>
      </div>
      <p className="mt-2.5 flex items-start gap-2 text-[15px] font-medium leading-snug">
        <span className="mt-0.5 shrink-0 text-violet-700">{icon}</span>
        {text}
      </p>
    </div>
  )
}
