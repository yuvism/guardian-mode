// Guardian Mode risk engine.
// Deliberately simple and explainable: five rules, each shown to the user in plain words.
// No black box, no audio analysis, no reading of who is calling.

export type FRI = 'NONE' | 'MEDIUM' | 'HIGH' | 'VERY_HIGH'

export interface Payment {
  payeeName: string
  payeeId: string
  payeeSub?: string
  amount: number
  kind: 'P2P' | 'P2M'
  merchantVerified: boolean
  isNewPayee: boolean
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

export type Level = 'NONE' | 'MEDIUM' | 'HIGH' | 'BLOCKED' | 'EXEMPT'

export interface Verdict {
  level: Level
  signals: Signal[]
  fired: number
}

export const AMOUNT_THRESHOLD = 10_000 // matches RBI's proposed 1-hour-lag threshold
export const NEW_PAYEE_MIN = 2_000
export const CALL_WINDOW_MIN = 10
export const HOLD_MINUTES = 60 // mirrors RBI's proposed "golden hour"

export function assess(p: Payment): Verdict {
  const signals: Signal[] = [
    {
      id: 'amount',
      rule: 'Person-to-person payment of ₹10,000 or more',
      fired: p.kind === 'P2P' && p.amount >= AMOUNT_THRESHOLD,
    },
    {
      id: 'newPayee',
      rule: 'First payment to this person (₹2,000 or more)',
      fired: p.isNewPayee && p.amount >= NEW_PAYEE_MIN,
    },
    {
      id: 'call',
      rule: 'On a phone or internet call, or one ended in the last 10 min',
      fired:
        p.onActiveCall || (p.minutesSinceCall !== null && p.minutesSinceCall <= CALL_WINDOW_MIN),
    },
    {
      id: 'screen',
      rule: 'Screen is being shared',
      fired: p.screenShared,
    },
    {
      id: 'fri',
      rule: 'Payee number flagged by DoT (medium or high risk)',
      fired: p.payeeFRI === 'MEDIUM' || p.payeeFRI === 'HIGH',
    },
  ]

  if (p.payeeFRI === 'VERY_HIGH') {
    return { level: 'BLOCKED', signals, fired: signals.filter((s) => s.fired).length }
  }
  if (p.kind === 'P2M' && p.merchantVerified) {
    return { level: 'EXEMPT', signals: signals.map((s) => ({ ...s, fired: false })), fired: 0 }
  }
  const fired = signals.filter((s) => s.fired).length
  const level: Level = fired >= 2 ? 'HIGH' : fired === 1 ? 'MEDIUM' : 'NONE'
  return { level, signals, fired }
}

export const LEVEL_POLICY: Record<Level, { label: string; action: string }> = {
  NONE: { label: 'No risk', action: 'Pay instantly, no pause' },
  EXEMPT: { label: 'Verified merchant', action: 'Never paused' },
  MEDIUM: { label: 'Medium', action: 'Pause with reasons; guardian told; parent may continue' },
  HIGH: { label: 'High', action: 'Pause; needs guardian OK or auto-cancels in 60 min' },
  BLOCKED: { label: 'Very high', action: 'Declined by the existing DoT-flag protection' },
}

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN')
