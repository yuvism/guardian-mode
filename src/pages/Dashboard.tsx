import { useState } from 'react'
import { AlertTriangle, BarChart3, CheckCircle2, Info } from 'lucide-react'

/* Illustrative pilot data (J). Not real data. Shapes follow the metric definitions in the v3 brief §4.10. */
const MONTHS = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6']
const CONFIRMED = [1.2, 2.9, 4.1, 5.6, 7.4, 8.8] // ₹ lakh stopped, payee later flagged
const LIKELY = [0.8, 1.6, 2.2, 2.9, 3.1, 3.6] // ₹ lakh stopped, parent says it was a scam
const FALSE_HOLD = [7.9, 6.1, 5.2, 4.6, 4.1, 3.8] // %
const FUNNEL: [string, string, number][] = [
  ['Acquisition', 'Invites sent by children', 1000],
  ['Activation', 'Parent consented', 720],
  ['Retention', 'Pair active at 90 days', 590],
  ['Referral', 'Second guardian added', 210],
  ['Revenue', 'Guardian Plus subscribers', 21],
]
const HOURS = ['0–3', '3–6', '6–9', '9–12', '12–15', '15–18', '18–21', '21–24']
const P50 = [22, 14, 6, 9, 8, 7, 4, 9] // minutes
const P90 = [58, 41, 18, 26, 24, 21, 12, 31]

const INK = 'var(--ink)'
const MUTED = 'var(--ink-muted)'
const GRID = '#e4e4ea'

function HowMeasured({ text }: { text: string }) {
  return (
    <span className="group relative inline-flex">
      <button type="button" className="flex cursor-help items-center gap-1 rounded-full px-1.5 py-0.5 text-[11.5px] font-semibold text-[var(--ink-muted)] hover:bg-zinc-100 focus:bg-zinc-100">
        <Info size={13} /> How measured
      </button>
      <span
        role="tooltip"
        className="pointer-events-none absolute right-0 top-full z-30 mt-1 w-72 rounded-xl bg-zinc-900 p-3 text-[12.5px] leading-snug text-white opacity-0 shadow-xl transition group-hover:opacity-100 group-focus-within:opacity-100"
      >
        {text}
      </span>
    </span>
  )
}

function Tile({ title, how, children, className }: { title: string; how: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-zinc-200 bg-[var(--viz-surface)] p-4 ${className ?? ''}`}>
      <div className="mb-2 flex items-start justify-between gap-2">
        <h2 className="text-[14px] font-semibold text-[var(--ink)]">{title}</h2>
        <HowMeasured text={how} />
      </div>
      {children}
    </section>
  )
}

function Stat({ label, value, sub, status }: { label: string; value: string; sub: string; status?: 'good' | 'critical' }) {
  return (
    <div>
      <div className="text-[12.5px] font-medium text-[var(--ink-muted)]">{label}</div>
      <div className="tnum mt-0.5 text-[30px] font-bold leading-tight text-[var(--ink)]">{value}</div>
      <div className="mt-1 flex items-center gap-1.5 text-[12.5px] text-[var(--ink-muted)]">
        {status === 'good' && <CheckCircle2 size={14} style={{ color: 'var(--status-good)' }} aria-label="On target" />}
        {status === 'critical' && <AlertTriangle size={14} style={{ color: 'var(--status-critical)' }} aria-label="Off target" />}
        {sub}
      </div>
    </div>
  )
}

function DataTable({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return (
    <details className="mt-2 text-[12.5px] text-[var(--ink-muted)]">
      <summary className="cursor-pointer select-none font-semibold">View as table</summary>
      <table className="tnum mt-2 w-full border-collapse text-left">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} className="border-b border-zinc-200 py-1 pr-3 font-semibold text-[var(--ink)]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="border-b border-zinc-100 py-1 pr-3">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  )
}

function Legend({ items }: { items: [string, string][] }) {
  return (
    <div className="mb-1 flex flex-wrap gap-4 text-[12.5px] text-[var(--ink-muted)]">
      {items.map(([label, color]) => (
        <span key={label} className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} aria-hidden="true" />
          {label}
        </span>
      ))}
    </div>
  )
}

/* North star: stacked bars (confirmed + likely), one y-axis in ₹ lakh. */
function NorthStarChart() {
  const [hover, setHover] = useState<number | null>(null)
  const W = 520, H = 220, L = 40, B = 26, T = 22
  const max = 14
  const bw = 40
  const step = (W - L - 10) / MONTHS.length
  const y = (v: number) => T + (H - T - B) * (1 - v / max)
  return (
    <div className="relative">
      <Legend items={[['Confirmed (payee later flagged)', 'var(--series-1)'], ['Likely (parent says scam)', 'var(--series-2)']]} />
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Rupees of scam payments stopped per month, confirmed and likely, illustrative">
        {[0, 4, 8, 12].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - 6} y1={y(v)} y2={y(v)} stroke={GRID} strokeWidth={1} />
            <text x={L - 6} y={y(v) + 4} textAnchor="end" fontSize={11} fill={MUTED} className="tnum">
              {v}
            </text>
          </g>
        ))}
        <text x={4} y={11} fontSize={10.5} fill={MUTED}>₹ lakh</text>
        {MONTHS.map((m, i) => {
          const x = L + i * step + (step - bw) / 2
          const c = CONFIRMED[i], l = LIKELY[i]
          const yC = y(c), yT = y(c + l)
          return (
            <g key={m} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <rect x={L + i * step} y={T} width={step} height={H - T - B} fill="transparent" />
              <path d={`M${x},${y(0)} V${yC} H${x + bw} V${y(0)} Z`} fill="var(--series-1)" opacity={hover === null || hover === i ? 1 : 0.45} />
              <path
                d={`M${x},${yC - 2} V${yT + 4} Q${x},${yT} ${x + 4},${yT} H${x + bw - 4} Q${x + bw},${yT} ${x + bw},${yT + 4} V${yC - 2} Z`}
                fill="var(--series-2)"
                opacity={hover === null || hover === i ? 1 : 0.45}
              />
              <text x={x + bw / 2} y={H - 8} textAnchor="middle" fontSize={11} fill={MUTED}>
                {m}
              </text>
              {i === MONTHS.length - 1 && (
                <text x={x + bw / 2} y={yT - 6} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={INK} className="tnum">
                  ₹{(c + l).toFixed(1)}L
                </text>
              )}
            </g>
          )
        })}
      </svg>
      {hover !== null && (
        <div className="pointer-events-none absolute right-2 top-8 rounded-lg bg-zinc-900 px-3 py-2 text-[12px] text-white shadow-lg">
          <div className="font-semibold">Pilot month {hover + 1}</div>
          <div className="tnum">Confirmed ₹{CONFIRMED[hover]} L · Likely ₹{LIKELY[hover]} L</div>
          <div className="tnum">False-hold rate {FALSE_HOLD[hover]}%</div>
        </div>
      )}
      <DataTable head={['Month', 'Confirmed ₹L', 'Likely ₹L', 'False holds %']} rows={MONTHS.map((m, i) => [m, CONFIRMED[i], LIKELY[i], FALSE_HOLD[i]])} />
    </div>
  )
}

/* False-hold rate: one line, one axis (%), dashed 5% target. Shown next to the north star, never on its axis. */
function FalseHoldChart() {
  const [hover, setHover] = useState<number | null>(null)
  const W = 300, H = 150, L = 30, B = 22, T = 10
  const max = 10
  const x = (i: number) => L + (i * (W - L - 12)) / (MONTHS.length - 1)
  const y = (v: number) => T + (H - T - B) * (1 - v / max)
  const d = FALSE_HOLD.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(' ')
  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label="False-hold rate by pilot month, falling from 7.9% to 3.8%, illustrative"
        onMouseLeave={() => setHover(null)}
        onMouseMove={(e) => {
          const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect()
          const px = ((e.clientX - r.left) / r.width) * W
          setHover(Math.max(0, Math.min(MONTHS.length - 1, Math.round(((px - L) / (W - L - 12)) * (MONTHS.length - 1)))))
        }}
      >
        {[0, 5, 10].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - 6} y1={y(v)} y2={y(v)} stroke={GRID} />
            <text x={L - 5} y={y(v) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
              {v}%
            </text>
          </g>
        ))}
        <line x1={L} x2={W - 6} y1={y(5)} y2={y(5)} stroke={MUTED} strokeDasharray="4 4" />
        <text x={W - 8} y={y(5) - 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
          target &lt; 5%
        </text>
        {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={T} y2={H - B} stroke="#c7c7d1" />}
        <path d={d} fill="none" stroke="var(--series-1)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        {FALSE_HOLD.map((v, i) => (
          <circle key={i} cx={x(i)} cy={y(v)} r={hover === i ? 5 : 4} fill="var(--series-1)" stroke="var(--viz-surface)" strokeWidth={2} />
        ))}
        {MONTHS.map((m, i) => (
          <text key={m} x={x(i)} y={H - 6} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            {m}
          </text>
        ))}
      </svg>
      {hover !== null && (
        <div className="tnum pointer-events-none absolute left-10 top-0 rounded-lg bg-zinc-900 px-2.5 py-1.5 text-[12px] text-white shadow-lg">
          {MONTHS[hover]}: {FALSE_HOLD[hover]}%
        </div>
      )}
    </div>
  )
}

function Funnel() {
  const [hover, setHover] = useState<number | null>(null)
  const max = FUNNEL[0][2]
  return (
    <div>
      <ul className="space-y-2">
        {FUNNEL.map(([stage, label, n], i) => (
          <li key={stage} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} className="relative">
            <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
              <span className="min-w-0 text-[var(--ink)]">
                <b>{stage}</b> · {label}
              </span>
              <span className="tnum ml-3 shrink-0 font-semibold text-[var(--ink)]">
                {n.toLocaleString('en-IN')}
                {i > 0 && <span className="ml-1.5 font-normal text-[var(--ink-muted)]">{Math.round((n / FUNNEL[i - 1][2]) * 100)}% of previous</span>}
              </span>
            </div>
            <div className="mt-1 h-3 w-full rounded bg-zinc-100">
              <div className="h-3 rounded" style={{ width: `${Math.max(1.5, (n / max) * 100)}%`, background: 'var(--series-1)', opacity: hover === null || hover === i ? 1 : 0.5 }} />
            </div>
          </li>
        ))}
      </ul>
      <DataTable head={['Stage', 'Definition', 'Pairs']} rows={FUNNEL.map((f) => [f[0], f[1], f[2]])} />
    </div>
  )
}

function ResponseChart() {
  const [hover, setHover] = useState<number | null>(null)
  const W = 520, H = 210, L = 36, B = 24, T = 22, R = 44
  const max = 60
  const x = (i: number) => L + (i * (W - L - R)) / (HOURS.length - 1)
  const y = (v: number) => T + (H - T - B) * (1 - v / max)
  const line = (arr: number[]) => arr.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(' ')
  return (
    <div className="relative">
      <Legend items={[['p50 (median)', 'var(--series-1)'], ['p90', 'var(--series-2)']]} />
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label="Guardian response time in minutes by hour of day, p50 and p90, illustrative"
        onMouseLeave={() => setHover(null)}
        onMouseMove={(e) => {
          const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect()
          const px = ((e.clientX - r.left) / r.width) * W
          setHover(Math.max(0, Math.min(HOURS.length - 1, Math.round(((px - L) / (W - L - R)) * (HOURS.length - 1)))))
        }}
      >
        {[0, 15, 30, 45, 60].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke={GRID} />
            <text x={L - 6} y={y(v) + 4} textAnchor="end" fontSize={11} fill={MUTED}>
              {v}
            </text>
          </g>
        ))}
        <text x={4} y={11} fontSize={10.5} fill={MUTED}>minutes</text>
        <line x1={L} x2={W - R} y1={y(15)} y2={y(15)} stroke={MUTED} strokeDasharray="4 4" />
        {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={T} y2={H - B} stroke="#c7c7d1" />}
        <path d={line(P90)} fill="none" stroke="var(--series-2)" strokeWidth={2} strokeLinejoin="round" />
        <path d={line(P50)} fill="none" stroke="var(--series-1)" strokeWidth={2} strokeLinejoin="round" />
        {[P90, P50].map((arr, k) =>
          arr.map((v, i) => (
            <circle key={`${k}${i}`} cx={x(i)} cy={y(v)} r={hover === i ? 5 : 3.5} fill={k ? 'var(--series-1)' : 'var(--series-2)'} stroke="var(--viz-surface)" strokeWidth={2} />
          )),
        )}
        <text x={x(HOURS.length - 1) + 8} y={y(P90[HOURS.length - 1]) + 4} fontSize={11} fill={INK}>p90</text>
        <text x={x(HOURS.length - 1) + 8} y={y(P50[HOURS.length - 1]) + 4} fontSize={11} fill={INK}>p50</text>
        {HOURS.map((h, i) => (
          <text key={h} x={x(i)} y={H - 6} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            {h}
          </text>
        ))}
      </svg>
      {hover !== null && (
        <div className="tnum pointer-events-none absolute right-2 top-6 rounded-lg bg-zinc-900 px-3 py-2 text-[12px] text-white shadow-lg">
          <div className="font-semibold">{HOURS[hover]} h (IST)</div>
          p50 {P50[hover]} min · p90 {P90[hover]} min
        </div>
      )}
      <p className="text-[12px] text-[var(--ink-muted)]">Dashed line: p90 target of 15 min. Night hours miss it, which is why a 2nd guardian is free.</p>
      <DataTable head={['Hour (IST)', 'p50 min', 'p90 min']} rows={HOURS.map((h, i) => [h, P50[i], P90[i]])} />
    </div>
  )
}

export function Dashboard() {
  return (
    <div className="flex-1 bg-[var(--paper)] px-4 py-6 text-[var(--ink)] lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[var(--paper-accent)]">
              <BarChart3 size={14} /> PM dashboard · presentation tool, not a product feature
            </div>
            <h1 className="mt-1 text-[26px] font-bold">How we’d know the pilot is working</h1>
          </div>
          <span className="rounded-full bg-amber-100 px-3 py-1.5 text-[13px] font-bold text-amber-900 ring-1 ring-amber-300">
            Illustrative, not real data <span className="ml-1 rounded bg-white px-1 text-[10px] font-extrabold text-[#92400E]">J</span>
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Tile
            className="lg:col-span-2"
            title="North star: ₹ of scam payments stopped per month"
            how="Confirmed = a held payment whose payee is later flagged by DoT FRI, MuleHunter or a 1930 complaint. Likely = the parent answers 'it was a scam' in a one-tap follow-up. Always reported next to the false-hold rate."
          >
            <NorthStarChart />
          </Tile>
          <Tile
            title="False-hold rate"
            how="Checks where the payment was later approved, or confirmed genuine by the parent, divided by all checks in the month. Target below 5%; kill criterion above 10%."
          >
            <Stat label="Pilot month 6" value="3.8%" sub="Below the 5% target" status="good" />
            <FalseHoldChart />
          </Tile>

          <Tile
            className="lg:col-span-2"
            title="Guardian response time by hour of day"
            how="Minutes from the guardian alert to the first guardian action (call, block or approve), in IST hour buckets. p50 = median; p90 = 9 in 10 respond faster than this."
          >
            <ResponseChart />
          </Tile>
          <Tile
            title="AARRR funnel (pairs)"
            how="Acquisition: invites sent. Activation: parent consents. Retention: pair active at 90 days (guardian reachable in the last 30 days). Referral: a 2nd guardian added. Revenue: Guardian Plus at a 3% base conversion."
          >
            <Funnel />
          </Tile>

          <Tile
            title="Leakage guardrail"
            how="Share of a protected senior’s large payments (₹10k+) that move to another UPI app within 24 hours of a hold, estimated from bank-side debit data shared with consent."
          >
            <Stat label="Large payments moved to other apps after a hold" value="6.2%" sub="Guardrail: under 10%" status="good" />
          </Tile>
          <Tile
            title="Opt-outs, split by context"
            how="Parent turn-off requests in 90 days. Requests made during, or within 1 hour of, a call are treated as suspicious: the guardian is alerted and the 24-hour delay applies."
          >
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-[12.5px]">
                  <span className="flex items-center gap-1.5">
                    <AlertTriangle size={14} style={{ color: 'var(--status-critical)' }} aria-hidden="true" /> During or within 1 h of a call (suspicious)
                  </span>
                  <span className="tnum font-semibold">1.1%</span>
                </div>
                <div className="mt-1 h-3 rounded bg-zinc-100">
                  <div className="h-3 rounded" style={{ width: '11%', background: 'var(--status-critical)' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[12.5px]">
                  <span>Other opt-outs</span>
                  <span className="tnum font-semibold">8.3%</span>
                </div>
                <div className="mt-1 h-3 rounded bg-zinc-100">
                  <div className="h-3 rounded" style={{ width: '83%', background: 'var(--series-1)' }} />
                </div>
              </div>
              <p className="text-[12px] text-[var(--ink-muted)]">Bars scaled to a 10% axis. Total opt-out 9.4%, under the 10% OKR.</p>
            </div>
          </Tile>
          <Tile
            title="Seniors (HEART)"
            how="Task success: share of checks resolved by a person (call, block, approve or parent cancel) rather than auto-cancel. Happiness: 'I still feel independent', asked 1–3 after each check."
          >
            <div className="grid grid-cols-2 gap-4">
              <Stat label="Checks resolved by a person in 60 min" value="86%" sub="Target over 80%" status="good" />
              <Stat label="“I still feel independent”" value="2.6/3" sub="Target 2.5 or more" status="good" />
            </div>
          </Tile>
        </div>
        <p className="mt-4 text-[12.5px] text-[var(--ink-muted)]">
          Measurement plan: a staggered city rollout (Kanpur, then Pune) compared with matched seniors who aren’t enrolled (difference-in-differences). No
          A/B holdout, because withholding protection would be unethical.
        </p>
      </div>
    </div>
  )
}
