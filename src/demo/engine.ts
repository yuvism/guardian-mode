// Guardian Mode risk engine (v3).
// Deliberately simple and explainable: five rules, each shown to the user in plain words.
// No black box, no audio analysis, no reading of who is calling.

export type FRI = 'NONE' | 'MEDIUM' | 'HIGH' | 'VERY_HIGH'

/**
 * NEW         never paid before.
 * RECENT      first paid less than 30 days ago, or the last payment to them went through a Guardian Check.
 *             (So day 2 of a daily ₹98,000 "drip" to a scammer still counts as risky.)
 * ESTABLISHED first paid 30+ days ago and never flagged, or marked "trusted" by the guardian.
 */
export type PayeeHistory = 'NEW' | 'RECENT' | 'ESTABLISHED'

export interface Payment {
  payeeName: string
  payeeId: string
  payeeSub?: string
  amount: number
  kind: 'P2P' | 'P2M'
  merchantVerified: boolean
  payeeHistory: PayeeHistory
  onActiveCall: boolean
  minutesSinceCall: number | null
  screenShared: boolean
  payeeFRI: FRI
  usualAmount: number
  note?: string
}

export type SignalId = 'amount' | 'newPayee' | 'call' | 'screen' | 'fri'

export interface Signal {
  id: SignalId
  rule: string
  fired: boolean
}

export type Level = 'NONE' | 'NOTE' | 'MEDIUM' | 'HIGH' | 'BLOCKED' | 'EXEMPT'

export interface Verdict {
  level: Level
  signals: Signal[]
  fired: number
}

export const AMOUNT_THRESHOLD = 10_000 // ~98.5% of fraud value is in transfers above ₹10k (RBI)
export const FLOOR = 2_000 // payee and context signals only count at or above ₹2,000
export const CALL_WINDOW_MIN = 10
export const HOLD_MINUTES = 60 // matches the 1-hour approval window in RBI's Nov 2026 draft

export function assess(p: Payment): Verdict {
  const big = p.amount >= FLOOR
  const signals: Signal[] = [
    {
      id: 'amount',
      rule: 'Person-to-person payment of ₹10,000 or more',
      fired: p.kind === 'P2P' && p.amount >= AMOUNT_THRESHOLD,
    },
    {
      id: 'newPayee',
      rule: 'New or recent payee (₹2,000 or more)',
      fired: p.payeeHistory !== 'ESTABLISHED' && big,
    },
    {
      id: 'call',
      rule: 'On a phone or internet call, or one ended in the last 10 min (₹2,000+)',
      fired: (p.onActiveCall || (p.minutesSinceCall !== null && p.minutesSinceCall <= CALL_WINDOW_MIN)) && big,
    },
    {
      id: 'screen',
      rule: 'Screen is being shared (₹2,000+)',
      fired: p.screenShared && big,
    },
    {
      id: 'fri',
      rule: 'Payee number flagged by DoT (medium or high risk)',
      fired: p.payeeFRI === 'MEDIUM' || p.payeeFRI === 'HIGH',
    },
  ]
  const fired = signals.filter((s) => s.fired)
  const n = fired.length

  if (p.payeeFRI === 'VERY_HIGH') return { level: 'BLOCKED', signals, fired: n } // existing protection
  if (p.kind === 'P2M' && p.merchantVerified) {
    return { level: 'EXEMPT', signals: signals.map((s) => ({ ...s, fired: false })), fired: 0 }
  }

  const strong = fired.some((s) => s.id === 'newPayee' || s.id === 'fri' || s.id === 'screen')
  let level: Level = 'NONE'
  if (n >= 2 && strong) level = 'HIGH'
  else if (n === 1 && fired[0].id === 'amount' && p.payeeHistory === 'ESTABLISHED') level = 'NOTE'
  else if (n >= 1) level = 'MEDIUM'
  return { level, signals, fired: n }
}

export const LEVEL_POLICY: Record<Level, { label: string; action: string }> = {
  NONE: { label: 'No risk', action: 'Pay instantly, no pause' },
  EXEMPT: { label: 'Verified merchant', action: 'Never paused' },
  NOTE: { label: 'Note', action: 'Known payee, large amount: no pause; Riya gets a quiet note' },
  MEDIUM: { label: 'Medium', action: 'Pause with reasons; Riya told; Papa may continue' },
  HIGH: { label: 'High', action: 'Pause; needs Riya’s OK or auto-cancels in 60 min' },
  BLOCKED: { label: 'Very high', action: 'Declined by the existing DoT-flag protection' },
}

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN')
