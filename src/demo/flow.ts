import type { Payment } from './engine'
import type { Lang } from './i18n'

export type ScenarioId = 's1' | 's2' | 's3' | 's4' | 's5'

export type ParentScreen =
  | 'home'
  | 'incoming'
  | 'scamCall'
  | 'scan'
  | 'amount'
  | 'send'
  | 'checking'
  | 'check'
  | 'riyaCalling'
  | 'talking'
  | 'safe'
  | 'report'
  | 'pin'
  | 'success'
  | 'callCheck'
  | 'verdict'
  | 'consent'
  | 'settings'
  | 'turnOffPending'
  | 'keepOnAsk'
  | 'autoCancelled'
  | 'bankSteps'

export type GuardianScreen =
  | 'lock'
  | 'alert'
  | 'approveSheet'
  | 'calling'
  | 'dashboard'
  | 'empty'
  | 'pickContact'
  | 'rules'
  | 'inviteSent'
  | 'turnOffAlert'

export type NotifKind = 'alert' | 'missed' | 'cancelled' | 'callcheck'

export interface Insight {
  tag: 'D' | 'J'
  text: string
  src?: string
  srcLabel?: string
}

export interface LogEntry {
  id: string
  when: string
  title: string
  detail: string
  tone: 'stopped' | 'approved' | 'info' | 'warn'
}

export interface DemoState {
  node: string
  lang: Lang
  protectedOn: boolean
  stats: { payments: number; checks: number; stopped: number }
  log: LogEntry[]
  callStart: number | null
  callWith: 'scammer' | 'riya' | null
  payment: Payment | null
  answers: boolean[]
  approveTicked: boolean
  waiting: boolean
  numberBlocked: boolean
  turnOffAt: number | null
  holdStart: number | null
  holdBase: number
  holdSpeed: number
}

export interface FlowNode {
  scenario: ScenarioId
  step: number
  parent: ParentScreen
  guardian: GuardianScreen
  notif?: NotifKind
  focus: 'parent' | 'guardian' | 'both'
  link?: 'p2g' | 'g2p'
  title: string
  body: string
  insight?: Insight
  next?: { label: string; event: string }
  branches?: { label: string; event: string }[]
  on: Record<string, string>
  auto?: { ms: number; event: string }
  enter?: (s: DemoState) => Partial<DemoState>
  engine?: boolean
  parentToast?: string // i18n key
  guardianToast?: string
  variant?: string
}

export const SABZI: Payment = {
  payeeName: 'Shri Ram Sabzi Bhandar',
  payeeId: 'shriram.sabzi@pay',
  payeeSub: 'Verified merchant',
  amount: 200,
  kind: 'P2M',
  merchantVerified: true,
  payeeHistory: 'ESTABLISHED',
  onActiveCall: false,
  minutesSinceCall: null,
  screenShared: false,
  payeeFRI: 'NONE',
  usualAmount: 500,
}

export const SCAM: Payment = {
  payeeName: 'R. Sharma',
  payeeId: 'rsharma.verify@pay',
  payeeSub: '+91 98XXX X2210',
  amount: 98_000,
  kind: 'P2P',
  merchantVerified: false,
  payeeHistory: 'NEW',
  onActiveCall: true,
  minutesSinceCall: 0,
  screenShared: false,
  payeeFRI: 'MEDIUM',
  usualAmount: 500,
  note: 'Verification deposit (refundable)',
}

const SRC = {
  rbi: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64026',
  rbiDraft: 'https://www.rbi.org.in/scripts/Bs_viewcontent.aspx?Id=5221',
  bt: 'https://www.businesstoday.in/technology/news/story/rbi-suggests-cooling-off-period-for-upi-bank-transfers-what-it-means-for-you-525178-2026-04-10',
  newsbytes:
    'https://www.newsbytesapp.com/news/science/india-s-digital-arrest-scam-causes-4-000cr-losses-in-3-years/story',
  i4c: 'https://theprint.in/india/cbi-ed-police-dont-arrest-people-through-video-calls-indian-cyber-crime-coordination-centre/2299608',
  upiLimit: 'https://support.google.com/pay/india/answer/7359498?hl=en',
  telangana:
    'https://telanganatoday.com/hyderabad-cybercrime-senior-citizens-lose-rs-102-crore-in-19-months',
  bs: 'https://www.business-standard.com/technology/tech-news/digital-arrest-scam-fear-educated-elderly-victim-users-fall-cyber-fraud-126062500485_1.html',
  dpdp: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf',
  monzo: 'https://monzo.com/help/account-security/trustedcontacts',
}

const clock = () =>
  new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true })

const addLog = (s: DemoState, e: Omit<LogEntry, 'id' | 'when'>): LogEntry[] => [
  { id: Math.random().toString(36).slice(2), when: `Today, ${clock()}`, ...e },
  ...s.log,
]

const stopped = (s: DemoState, detail: string): Partial<DemoState> => ({
  holdStart: null,
  stats: { ...s.stats, checks: s.stats.checks + 1, stopped: s.stats.stopped + SCAM.amount },
  log: addLog(s, { title: '₹98,000 to R. Sharma (new payee)', detail, tone: 'stopped' }),
  callStart: null,
  callWith: null,
  waiting: false,
})

export const NODES: Record<string, FlowNode> = {
  // ───────────────────────── Scenario 1: everyday payment ─────────────────────────
  s1_start: {
    scenario: 's1',
    step: 1,
    parent: 'home',
    guardian: 'dashboard',
    focus: 'parent',
    title: 'Everyday life should feel exactly the same',
    body: 'Ramesh pays ₹200 at his usual vegetable stall. Watch what Guardian Mode does: nothing you can see.',
    insight: {
      tag: 'J',
      text: 'If Guardian Mode slows down sabzi payments, seniors will turn it off. Low friction is how we get adoption, not a nice-to-have.',
    },
    next: { label: 'Ramesh taps Scan & Pay', event: 'SCAN' },
    on: { SCAN: 's1_scan' },
  },
  s1_scan: {
    scenario: 's1',
    step: 2,
    parent: 'scan',
    guardian: 'dashboard',
    focus: 'parent',
    title: 'Scanning the stall’s QR code',
    body: 'The usual QR flow. Nothing new to learn.',
    on: { AUTO: 's1_amount' },
    auto: { ms: 1600, event: 'AUTO' },
    enter: () => ({ payment: SABZI }),
  },
  s1_amount: {
    scenario: 's1',
    step: 3,
    parent: 'amount',
    guardian: 'dashboard',
    focus: 'parent',
    engine: true,
    title: 'The risk engine runs silently',
    body: 'Before the PIN screen, five plain rules check the payment. This is a verified merchant and a small amount, so no rule fires and nothing pauses.',
    insight: {
      tag: 'D',
      text: 'Per RBI, transfers above ₹10,000 are ~45% of fraud cases by count but ~98.5% of fraud value. A ₹10,000 line covers almost all the money at risk and leaves daily spending alone.',
      src: SRC.bt,
      srcLabel: 'RBI via Business Today',
    },
    next: { label: 'Ramesh taps Pay', event: 'PROCEED' },
    on: { PROCEED: 's1_pin' },
  },
  s1_pin: {
    scenario: 's1',
    step: 4,
    parent: 'pin',
    guardian: 'dashboard',
    focus: 'parent',
    engine: true,
    title: 'UPI PIN as usual',
    body: 'Ramesh’s own PIN always approves the payment. Guardian Mode never replaces it and never adds a step here.',
    next: { label: 'Ramesh enters his PIN', event: 'PIN_DONE' },
    on: { PIN_DONE: 's1_success' },
  },
  s1_success: {
    scenario: 's1',
    step: 5,
    parent: 'success',
    guardian: 'dashboard',
    focus: 'both',
    engine: true,
    title: 'Paid in the usual time. Riya wasn’t disturbed.',
    body: 'Nothing new on Riya’s phone. She never sees everyday payments, only flagged ones. That promise is why parents say yes.',
    enter: (s: DemoState) => ({ stats: { ...s.stats, payments: s.stats.payments + 1 } }),
    next: { label: 'Next: the digital-arrest scam', event: 'GOTO_s2' },
    on: {},
  },

  // ───────────────────────── Scenario 2: digital-arrest scam (hero) ─────────────────────────
  s2_start: {
    scenario: 's2',
    step: 1,
    parent: 'home',
    guardian: 'lock',
    focus: 'both',
    title: 'A normal morning in Kanpur',
    body: 'Ramesh, 68, is a retired teacher with ₹18 lakh in savings. His daughter Riya is at work in Bengaluru, 1,800 km away.',
    insight: {
      tag: 'D',
      text: 'Digital-arrest scams: 2,97,727 complaints and ₹4,057.7 crore lost between 2022 and May 2026, about ₹1.36 lakh per complaint.',
      src: SRC.newsbytes,
      srcLabel: 'Govt data via NewsBytes',
    },
    next: { label: 'A “police” video call comes in', event: 'RING' },
    on: { RING: 's2_ring' },
  },
  s2_ring: {
    scenario: 's2',
    step: 2,
    parent: 'incoming',
    guardian: 'lock',
    focus: 'parent',
    title: 'The call: authority and fear',
    body: 'An unknown number claiming to be the Delhi Police Cyber Cell. These calls often come as WhatsApp or Skype video calls, so the victim can be watched on camera.',
    insight: {
      tag: 'D',
      text: 'The Indian Cyber Crime Coordination Centre (I4C) says CBI, ED and police never arrest anyone over a video call.',
      src: SRC.i4c,
      srcLabel: 'I4C advisory via ThePrint',
    },
    next: { label: 'Ramesh answers', event: 'ACCEPT' },
    on: { ACCEPT: 's2_call' },
  },
  s2_call: {
    scenario: 's2',
    step: 3,
    parent: 'scamCall',
    guardian: 'lock',
    focus: 'parent',
    title: 'Isolation: “Don’t tell your family”',
    body: 'Over 21 minutes (fast-forwarded here) the fake officer builds fear, keeps Ramesh on camera and forbids him from telling anyone. Then he asks for ₹98,000 as a “refundable deposit”.',
    insight: {
      tag: 'D',
      text: 'UPI caps person-to-person transfers at ₹1 lakh a day at most banks, which is why the demand in this demo is ₹98,000, just under the cap.',
      src: SRC.upiLimit,
      srcLabel: 'Google Pay help: UPI limits',
    },
    enter: () => ({ callStart: Date.now() - (21 * 60 + 12) * 1000, callWith: 'scammer' as const }),
    next: { label: 'Ramesh opens the payments app (call continues)', event: 'OPEN_APP' },
    on: { OPEN_APP: 's2_home' },
  },
  s2_home: {
    scenario: 's2',
    step: 4,
    parent: 'home',
    guardian: 'lock',
    focus: 'parent',
    title: 'He opens the app. The call is still running.',
    body: 'Note the green call timer at the top. The app can tell that a call is active without knowing who is calling, and that one signal does most of the work.',
    insight: {
      tag: 'J',
      text: 'Feasibility: Android and iOS let an app detect an active phone or internet call without restricted permissions. Reading the caller’s number needs call-log access that Play policy restricts. So our rule is “on any call”, not “on a call with an unknown number”. To be confirmed with platform engineers.',
    },
    next: { label: 'Ramesh taps Send money', event: 'SEND' },
    on: { SEND: 's2_send' },
  },
  s2_send: {
    scenario: 's2',
    step: 5,
    parent: 'send',
    guardian: 'lock',
    focus: 'parent',
    engine: true,
    title: '₹98,000 to someone he has never paid',
    body: 'The caller dictated the payee and the amount. In today’s apps the next screen is the PIN, and the money is gone in seconds.',
    enter: () => ({ payment: SCAM }),
    next: { label: 'Ramesh taps Proceed to pay', event: 'PROCEED' },
    on: { PROCEED: 's2_checking' },
  },
  s2_checking: {
    scenario: 's2',
    step: 6,
    parent: 'checking',
    guardian: 'lock',
    focus: 'parent',
    engine: true,
    title: 'Risk engine: 4 of 5 signals',
    body: 'Large amount, first payment to this person, on an active call, number reported to DoT. Two or more signals means high risk.',
    on: { AUTO: 's2_check' },
    auto: { ms: 1400, event: 'AUTO' },
  },
  s2_check: {
    scenario: 's2',
    step: 7,
    parent: 'check',
    guardian: 'lock',
    notif: 'alert',
    focus: 'both',
    enter: () => ({ holdStart: Date.now(), holdBase: 0, holdSpeed: 1 }),
    link: 'p2g',
    engine: true,
    title: 'The pause comes before the PIN',
    body: 'Ramesh sees calm reasons (try हिं for Hindi), a fact that breaks the scam’s story, and three choices. At the same moment Riya gets an alert. No money has moved, because the UPI request hasn’t been created yet.',
    insight: {
      tag: 'D',
      text: 'RBI’s 23 Nov 2026 draft lets any account holder name a trusted person who approves NEFT, RTGS and IMPS transfers within one hour, from Jul 2027. It excludes UPI. Guardian Mode covers UPI with the same model.',
      src: SRC.rbi,
      srcLabel: 'RBI press release, 23 Nov 2026',
    },
    next: { label: 'Riya taps the alert', event: 'OPEN_ALERT' },
    branches: [
      { label: 'Ramesh waits for Riya', event: 'WAIT' },
      { label: 'Ramesh cancels it himself', event: 'CANCEL' },
    ],
    on: { OPEN_ALERT: 's2_alert', CALL_RIYA: 's2_talk', WAIT: 's2_wait', CANCEL: 's2_cancelled' },
  },
  s2_wait: {
    scenario: 's2',
    step: 7,
    parent: 'check',
    guardian: 'lock',
    notif: 'alert',
    focus: 'both',
    engine: true,
    title: 'Waiting is the safe default',
    body: 'The countdown matches the 1-hour approval window in RBI’s Nov 2026 draft for bank transfers. If nobody confirms in time, the payment cancels itself.',
    enter: () => ({ waiting: true }),
    next: { label: 'Riya taps the alert', event: 'OPEN_ALERT' },
    branches: [
      { label: 'Fast-forward the countdown ×60 (demo)', event: 'SPEED' },
      { label: 'Skip to 60 min with no reply', event: 'TIMEOUT' },
    ],
    on: { OPEN_ALERT: 's2_alert', TIMEOUT: 's2_timeout', CALL_RIYA: 's2_talk', CANCEL: 's2_cancelled' },
  },
  s2_alert: {
    scenario: 's2',
    step: 8,
    parent: 'check',
    guardian: 'alert',
    focus: 'guardian',
    engine: true,
    variant: 'seen',
    title: 'Riya sees why, not everything',
    body: 'The alert shows the payee, the amount and the reasons. It never shows Papa’s balance or his other payments. The first button is Call, because a family voice is what breaks the isolation.',
    insight: {
      tag: 'J',
      text: 'Approve is the hardest button on purpose. Riya must confirm she spoke to Papa on a number she knows, so a busy daughter can’t approve on reflex.',
    },
    next: { label: 'Riya taps Call Papa', event: 'CALL_PAPA' },
    branches: [
      { label: 'Riya blocks it directly', event: 'BLOCK' },
      { label: 'Riya approves instead', event: 'APPROVE' },
      { label: 'Fast-forward the countdown ×60 (demo)', event: 'SPEED' },
      { label: 'Skip to 60 min with no reply', event: 'TIMEOUT' },
    ],
    on: {
      CALL_PAPA: 's2_ringPapa',
      BLOCK: 's2_blocked',
      APPROVE: 's2_approveSheet',
      TIMEOUT: 's2_timeout',
      CALL_RIYA: 's2_talk',
      CANCEL: 's2_cancelled',
    },
  },
  s2_ringPapa: {
    scenario: 's2',
    step: 9,
    parent: 'riyaCalling',
    guardian: 'calling',
    focus: 'both',
    link: 'g2p',
    title: 'Breaking the isolation',
    body: 'Riya’s call comes in on top of the scam call. The scammer said “don’t tell your family”. Now his family is on the line.',
    next: { label: 'Ramesh answers Riya', event: 'ANSWER' },
    on: { ANSWER: 's2_talk' },
  },
  s2_talk: {
    scenario: 's2',
    step: 10,
    parent: 'talking',
    guardian: 'alert',
    variant: 'oncall',
    focus: 'both',
    title: 'Two minutes with his daughter',
    body: 'Riya explains that police never ask for money on a call. While they talk, she can block the payment from the alert screen.',
    enter: () => ({ callWith: 'riya' as const, callStart: Date.now() }),
    next: { label: 'Riya taps Block payment', event: 'BLOCK' },
    on: { BLOCK: 's2_blocked', APPROVE: 's2_approveSheet' },
  },
  s2_blocked: {
    scenario: 's2',
    step: 11,
    parent: 'safe',
    variant: 'blocked',
    guardian: 'dashboard',
    focus: 'both',
    engine: true,
    title: '₹98,000 stayed in Ramesh’s account',
    body: 'Riya’s dashboard now shows “₹98,000 stopped”, our north-star metric. Ramesh gets a one-tap report to 1930 with the details already filled in.',
    insight: {
      tag: 'D',
      text: 'In Hyderabad alone, seniors lost ₹102 crore in 403 cases (Jan 2025 – Jul 2026). That is about ₹25 lakh per case, far above the ~₹82,000 national average per cyber-fraud case.',
      src: SRC.telangana,
      srcLabel: 'Telangana Today',
    },
    enter: (s: DemoState) => stopped(s, 'Blocked by you after a call with Papa'),
    guardianToast: 'Blocked. ₹98,000 is safe.',
    next: { label: 'Ramesh taps Report on 1930', event: 'REPORT' },
    on: { REPORT: 's2_report' },
  },
  s2_report: {
    scenario: 's2',
    step: 12,
    parent: 'report',
    guardian: 'dashboard',
    focus: 'parent',
    title: 'Reporting in one tap',
    body: 'The number, payee UPI ID, amount and time are pre-filled, so the complaint reaches 1930 quickly. A fast report is what gives police a chance to freeze mule accounts.',
    next: { label: 'Replay and try another branch', event: 'GOTO_s2' },
    on: { DONE: 's2_reportDone' },
  },
  s2_reportDone: {
    scenario: 's2',
    step: 12,
    parent: 'home',
    guardian: 'dashboard',
    focus: 'both',
    title: 'Back to normal',
    body: 'Ramesh is back on his home screen with his savings intact. Try the other branches: Riya approves, nobody replies, or Ramesh cancels it himself.',
    next: { label: 'Replay the scam scenario', event: 'GOTO_s2' },
    on: {},
  },
  s2_approveSheet: {
    scenario: 's2',
    step: 9,
    parent: 'check',
    guardian: 'approveSheet',
    focus: 'guardian',
    engine: true,
    variant: 'seen',
    title: 'Approving takes a deliberate step',
    body: 'Riya has to tick “I have spoken to Papa on a number I know” before Approve unlocks. Real large payments (a new carpenter, a deposit for a relative) still go through after a short pause.',
    next: { label: 'Riya ticks the box and approves', event: 'CONFIRM_APPROVE' },
    on: { CONFIRM_APPROVE: 's2_approved', BACK: 's2_alert' },
  },
  s2_approved: {
    scenario: 's2',
    step: 10,
    parent: 'pin',
    variant: 'approved',
    guardian: 'dashboard',
    focus: 'parent',
    engine: true,
    title: 'Approved, but Ramesh still pays with his own PIN',
    body: 'The guardian advises and never pays. Ramesh enters his own UPI PIN. Every approval is logged so we can track false holds.',
    enter: (s: DemoState) => ({
      stats: { ...s.stats, checks: s.stats.checks + 1 },
      log: addLog(s, {
        title: '₹98,000 to R. Sharma (new payee)',
        detail: 'Approved by you after speaking to Papa',
        tone: 'approved',
      }),
      waiting: false,
      holdStart: null,
    }),
    next: { label: 'Ramesh enters his PIN', event: 'PIN_DONE' },
    on: { PIN_DONE: 's2_paid' },
  },
  s2_paid: {
    scenario: 's2',
    step: 11,
    parent: 'success',
    variant: 'approved',
    guardian: 'dashboard',
    focus: 'both',
    title: 'Paid after a short pause',
    body: 'This is the false-hold path. We measure it: if more than 5% of checks turn out to be genuine payments, the rules are too tight and we loosen them.',
    enter: (s: DemoState) => ({
      stats: { ...s.stats, payments: s.stats.payments + 1 },
      callStart: null,
      callWith: null,
    }),
    next: { label: 'Replay the scam scenario', event: 'GOTO_s2' },
    on: {},
  },
  s2_timeout: {
    scenario: 's2',
    step: 11,
    parent: 'autoCancelled',
    guardian: 'lock',
    notif: 'missed',
    focus: 'both',
    title: 'No reply in 60 minutes, so it was cancelled',
    body: 'If Riya is stuck in a meeting, the safe default wins. Ramesh can try again after speaking to a second guardian (up to three guardians, all free, because backup is a safety feature).',
    enter: (s: DemoState) => stopped(s, 'Auto-cancelled after 60 min with no reply'),
    next: { label: 'Replay the scam scenario', event: 'GOTO_s2' },
    on: { REPORT: 's2_report' },
  },
  s2_cancelled: {
    scenario: 's2',
    step: 11,
    parent: 'safe',
    variant: 'self',
    guardian: 'lock',
    notif: 'cancelled',
    focus: 'both',
    title: 'Ramesh cancels it himself',
    body: 'Often the pause and the fact box are enough. Interrupting the urgency for even a few seconds lets people think again. Riya is still told, so she can call him.',
    enter: (s: DemoState) => stopped(s, 'Cancelled by Papa after a Guardian Check'),
    next: { label: 'Replay the scam scenario', event: 'GOTO_s2' },
    on: { REPORT: 's2_report' },
  },

  // ───────────────────────── Scenario 3: "Is this call real?" ─────────────────────────
  s3_start: {
    scenario: 's3',
    step: 1,
    parent: 'home',
    guardian: 'lock',
    focus: 'parent',
    title: 'A suspicious call, before any payment',
    body: 'A “customs officer” says a parcel in Ramesh’s name contains drugs. Ramesh isn’t sure. The big red button on his home screen is made for this moment.',
    insight: {
      tag: 'D',
      text: 'Fear-based scams fool educated, financially aware people too. The attack is psychological, not technical.',
      src: SRC.bs,
      srcLabel: 'Business Standard',
    },
    enter: () => ({ callStart: Date.now() - (6 * 60 + 40) * 1000, callWith: 'scammer' as const, answers: [] }),
    next: { label: 'Ramesh taps “Is this call real?”', event: 'CALLCHECK' },
    on: { CALLCHECK: 's3_q' },
  },
  s3_q: {
    scenario: 's3',
    step: 2,
    parent: 'callCheck',
    guardian: 'lock',
    focus: 'parent',
    title: 'Four yes-or-no questions',
    body: 'Each question is a known scam tactic: asking for money or an OTP, demanding secrecy, threatening arrest, claiming a relative is in trouble. No AI and no call recording, just a checklist Ramesh can answer while still on the phone.',
    next: { label: 'Answer “Yes”', event: 'ANSWER_YES' },
    on: {},
  },
  s3_verdict: {
    scenario: 's3',
    step: 3,
    parent: 'verdict',
    guardian: 'lock',
    notif: 'callcheck',
    focus: 'both',
    link: 'p2g',
    title: 'A verdict, and Riya is told',
    body: 'Two or more “yes” answers mean it is very likely a scam. Ramesh is told to hang up, and Riya gets a nudge to call him, even though no payment was attempted.',
    next: { label: 'Ramesh hangs up', event: 'HANG_UP' },
    on: { HANG_UP: 's3_done', CALL_RIYA: 's3_done' },
  },
  s3_done: {
    scenario: 's3',
    step: 4,
    parent: 'home',
    guardian: 'dashboard',
    focus: 'both',
    parentToast: 'toastHangup',
    title: 'Protection before any money is at risk',
    body: 'This feature is useful even on days nobody pays anyone, and it teaches the pattern, so the next scam call is easier to spot. Riya’s log records the check, not the call itself.',
    enter: (s: DemoState) => ({
      callStart: null,
      callWith: null,
      log: addLog(s, {
        title: 'Call check: scam signs found',
        detail: `${s.answers.filter(Boolean).length} of 4 scam signs · Papa hung up`,
        tone: 'warn',
      }),
    }),
    next: { label: 'Next: setting it up', event: 'GOTO_s4' },
    on: {},
  },

  // ───────────────────────── Scenario 4: setup ─────────────────────────
  s4_start: {
    scenario: 's4',
    step: 1,
    parent: 'home',
    guardian: 'empty',
    focus: 'guardian',
    title: 'The worried child starts it',
    body: 'Riya reads about digital-arrest scams in the news and opens Guardian Mode in her own app. The child is the one who worries, so the child is how we reach the parent.',
    insight: {
      tag: 'J',
      text: 'Go-to-market is “children first”: campus, alumni and workplace WhatsApp groups. The child sets it up in two minutes, then helps the parent accept.',
    },
    next: { label: 'Riya taps Add a parent', event: 'ADD' },
    on: { ADD: 's4_pick' },
  },
  s4_pick: {
    scenario: 's4',
    step: 2,
    parent: 'home',
    guardian: 'pickContact',
    focus: 'guardian',
    title: 'Pick the parent',
    body: 'Riya picks from her contacts or enters a UPI ID. The parent needs to use the same app.',
    next: { label: 'Riya picks Papa', event: 'PICK' },
    on: { PICK: 's4_rules' },
  },
  s4_rules: {
    scenario: 's4',
    step: 3,
    parent: 'home',
    guardian: 'rules',
    focus: 'guardian',
    title: 'Good defaults, few settings',
    body: 'Five signals, all on by default: ₹10,000+ to a person, a new or recent payee, a call in progress, screen sharing, and DoT-flagged numbers. The context signals only count from ₹2,000. Verified merchants and bills are never paused.',
    next: { label: 'Riya taps Send invite', event: 'SEND_INVITE' },
    on: { SEND_INVITE: 's4_sent' },
  },
  s4_sent: {
    scenario: 's4',
    step: 4,
    parent: 'consent',
    guardian: 'inviteSent',
    focus: 'parent',
    link: 'g2p',
    title: 'The parent decides',
    body: 'Under India’s DPDP Act, Ramesh owns this data, so his clear consent comes first, in large text, in Hindi or English. The screen lists what Riya cannot see before what she can.',
    insight: {
      tag: 'D',
      text: 'DPDP Rules 2025 were notified on 14 Nov 2025. Core duties such as notice and consent apply from about May 2027, so building them in now avoids a retrofit.',
      src: SRC.dpdp,
      srcLabel: 'PIB',
    },
    next: { label: 'Ramesh taps Accept', event: 'ACCEPT' },
    branches: [{ label: 'Ramesh taps Not now', event: 'NOT_NOW' }],
    on: { ACCEPT: 's4_bank', NOT_NOW: 's4_declined' },
  },
  s4_bank: {
    scenario: 's4',
    step: 5,
    parent: 'bankSteps',
    guardian: 'dashboard',
    focus: 'parent',
    title: 'Optional: two steps at Papa’s bank',
    body: 'Guardian Mode can only hold payments made in this app. Setup also points Ramesh to two bank-side settings (guidance, not new features): his bank’s trusted-person check for bank transfers (from Jul 2027), and a daily UPI limit, which applies across every UPI app.',
    insight: {
      tag: 'D',
      text: 'RBI’s Nov 2026 draft adds a trusted-person check for NEFT, RTGS and IMPS and customer-set channel limits. It leaves UPI out, which is the gap this product fills.',
      src: SRC.rbiDraft,
      srcLabel: 'RBI draft directions, Nov 2026',
    },
    enter: () => ({ protectedOn: true }),
    next: { label: 'Ramesh taps Done', event: 'DONE' },
    on: { DONE: 's4_done' },
  },
  s4_done: {
    scenario: 's4',
    step: 6,
    parent: 'home',
    guardian: 'dashboard',
    focus: 'both',
    parentToast: 'toastGuardian',
    title: 'Protected in under two minutes',
    body: 'Ramesh’s home screen now shows a green “Riya is your Guardian” badge. The badge also gives him a line to use on scammers: “my daughter checks big payments”.',
    enter: () => ({ protectedOn: true }),
    next: { label: 'Next: the “turn it off” trick', event: 'GOTO_s5' },
    on: {},
  },
  s4_declined: {
    scenario: 's4',
    step: 6,
    parent: 'home',
    guardian: 'inviteSent',
    variant: 'declined',
    focus: 'guardian',
    title: '“Not now” is respected',
    body: 'We don’t nag the parent. Riya gets a tip to talk to Papa first, and the invite is shown again once, after 7 days.',
    next: { label: 'Restart setup', event: 'GOTO_s4' },
    on: {},
  },

  // ───────────────────────── Scenario 5: turn-off attack ─────────────────────────
  s5_start: {
    scenario: 's5',
    step: 1,
    parent: 'home',
    guardian: 'dashboard',
    focus: 'parent',
    title: 'Scammers go after the safety net itself',
    body: 'A common script: “Your app has a security block. Go to settings and turn it off.” So turning Guardian Mode off can’t be instant.',
    enter: () => ({ callStart: Date.now() - (14 * 60 + 5) * 1000, callWith: 'scammer' as const }),
    next: { label: 'Ramesh taps his Guardian badge (settings)', event: 'SETTINGS' },
    on: { SETTINGS: 's5_settings' },
  },
  s5_settings: {
    scenario: 's5',
    step: 2,
    parent: 'settings',
    guardian: 'dashboard',
    focus: 'parent',
    title: 'Turning it off is allowed, just slow',
    body: 'Ramesh stays in control. He can turn it off or remove Riya at any time. It just takes 24 hours.',
    next: { label: 'Ramesh taps Turn off', event: 'TURN_OFF' },
    on: { TURN_OFF: 's5_pending', BACK: 's5_start' },
  },
  s5_pending: {
    scenario: 's5',
    step: 3,
    parent: 'turnOffPending',
    guardian: 'turnOffAlert',
    focus: 'both',
    link: 'p2g',
    title: '24 hours, and Riya is told',
    body: 'The delay outlasts any single scam call, and Riya can call to ask why. Protection stays fully on until the 24 hours are up. Changing your guardian also takes 24 hours.',
    insight: {
      tag: 'D',
      text: 'RBI’s Nov 2026 draft uses the same safeguard for bank transfers: a 24-hour cooling period to set up, change or opt out of a trusted person.',
      src: SRC.rbiDraft,
      srcLabel: 'RBI draft directions, Nov 2026',
    },
    enter: (s: DemoState) => ({ turnOffAt: s.turnOffAt ?? Date.now() + 24 * 3600 * 1000 }),
    next: { label: 'Riya taps “Ask Papa to keep it on”', event: 'KEEP_ON' },
    branches: [{ label: 'Riya calls Papa first', event: 'CALL_PAPA' }],
    on: { KEEP_ON: 's5_ask', CALL_PAPA: 's5_ask' },
  },
  s5_ask: {
    scenario: 's5',
    step: 4,
    parent: 'keepOnAsk',
    guardian: 'turnOffAlert',
    variant: 'asked',
    focus: 'parent',
    link: 'g2p',
    title: 'Riya asks. Ramesh decides.',
    body: 'Riya can’t force it to stay on. She can only ask. Ramesh’s choice wins, which protects his dignity and guards against a controlling guardian.',
    next: { label: 'Ramesh taps Keep it on', event: 'KEEP' },
    branches: [{ label: 'Ramesh keeps turning it off', event: 'CONTINUE' }],
    on: { KEEP: 's5_kept', CONTINUE: 's5_pending' },
  },
  s5_kept: {
    scenario: 's5',
    step: 5,
    parent: 'home',
    guardian: 'dashboard',
    focus: 'both',
    parentToast: 'toastKept',
    guardianToast: 'Papa kept Guardian Mode on',
    title: 'Protection stays on',
    body: 'That’s the whole product: three features with one job. No senior should move their savings alone while someone pressures them on a call.',
    enter: () => ({ turnOffAt: null, callStart: null, callWith: null }),
    next: { label: 'Replay the hero scenario', event: 'GOTO_s2' },
    on: {},
  },
}

export const SCENARIOS: { id: ScenarioId; n: number; title: string; sub: string; start: string; total: number }[] = [
  { id: 's1', n: 1, title: 'Everyday payment', sub: '₹200 at the sabzi stall', start: 's1_start', total: 5 },
  { id: 's2', n: 2, title: 'Digital-arrest scam', sub: 'The hero flow', start: 's2_start', total: 12 },
  { id: 's3', n: 3, title: 'Is this call real?', sub: 'Check before paying', start: 's3_start', total: 4 },
  { id: 's4', n: 4, title: 'Setup', sub: 'Child invites parent', start: 's4_start', total: 6 },
  { id: 's5', n: 5, title: 'Turn-off attack', sub: 'The 24-hour safeguard', start: 's5_start', total: 5 },
]

export const INITIAL_LOG: LogEntry[] = [
  {
    id: 'seed1',
    when: '18 Nov, 4:10 pm',
    title: '₹15,000 to Verma Carpenters (new payee)',
    detail: 'Approved by you in 3 min',
    tone: 'approved',
  },
]

export function baseState(scenario: ScenarioId, lang: DemoState['lang']): DemoState {
  const setup = scenario === 's4'
  const sc = SCENARIOS.find((s) => s.id === scenario)!
  return {
    node: sc.start,
    lang,
    protectedOn: !setup,
    stats: setup ? { payments: 0, checks: 0, stopped: 0 } : { payments: 41, checks: 1, stopped: 0 },
    log: setup ? [] : INITIAL_LOG,
    callStart: null,
    callWith: null,
    payment: null,
    answers: [],
    approveTicked: false,
    waiting: false,
    numberBlocked: false,
    turnOffAt: null,
    holdStart: null,
    holdBase: 0,
    holdSpeed: 1,
  }
}
