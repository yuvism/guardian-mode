// The ten reference cases from the v3 brief. Used by the unit tests AND the Sandbox presets,
// so the presets can never drift from what the tests prove.
import type { Level, Payment } from './engine'

const base: Payment = {
  payeeName: 'Payee',
  payeeId: 'payee@pay',
  amount: 0,
  kind: 'P2P',
  merchantVerified: false,
  payeeHistory: 'NEW',
  onActiveCall: false,
  minutesSinceCall: null,
  screenShared: false,
  payeeFRI: 'NONE',
  usualAmount: 500,
}

export interface EngineCase {
  n: number
  label: string
  input: Payment
  expect: Level
  fired?: number
}

export const CASES: EngineCase[] = [
  { n: 1, label: '₹200 at a verified shop', input: { ...base, amount: 200, kind: 'P2M', merchantVerified: true, payeeHistory: 'ESTABLISHED' }, expect: 'EXEMPT' },
  {
    n: 2,
    label: 'Hero: ₹98,000 to a new payee on a 22-min call, DoT-flagged',
    input: { ...base, amount: 98_000, payeeHistory: 'NEW', onActiveCall: true, minutesSinceCall: 0, payeeFRI: 'MEDIUM' },
    expect: 'HIGH',
    fired: 4,
  },
  { n: 3, label: '₹15,000 to the grandson, while on a call', input: { ...base, amount: 15_000, payeeHistory: 'ESTABLISHED', onActiveCall: true }, expect: 'MEDIUM' },
  { n: 4, label: '₹12,000 monthly rent to the landlord', input: { ...base, amount: 12_000, payeeHistory: 'ESTABLISHED' }, expect: 'NOTE' },
  { n: 5, label: '₹98,000 to R. Sharma, first paid yesterday, on a call', input: { ...base, amount: 98_000, payeeHistory: 'RECENT', onActiveCall: true }, expect: 'HIGH' },
  { n: 6, label: '₹5,000 to a new payee, no call', input: { ...base, amount: 5_000, payeeHistory: 'NEW' }, expect: 'MEDIUM' },
  { n: 7, label: '₹20,000 to a known payee, on a call with screen shared', input: { ...base, amount: 20_000, payeeHistory: 'ESTABLISHED', onActiveCall: true, screenShared: true }, expect: 'HIGH' },
  { n: 8, label: 'Any amount to a “very high” DoT-flagged number', input: { ...base, amount: 500, payeeFRI: 'VERY_HIGH' }, expect: 'BLOCKED' },
  { n: 9, label: '₹200 to an unverified sabzi seller, on a call', input: { ...base, amount: 200, onActiveCall: true }, expect: 'NONE' },
  { n: 10, label: '₹1,500 to a new payee, on a call', input: { ...base, amount: 1_500, payeeHistory: 'NEW', onActiveCall: true }, expect: 'NONE' },
]
