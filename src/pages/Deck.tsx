import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Download, Grid3x3, Maximize, NotebookText } from 'lucide-react'
import qrSvg from '../assets/qr.svg?raw'
import { GuardianApp } from '../components/GuardianApp'
import { ParentApp } from '../components/ParentApp'
import { PhoneFrame, cn } from '../components/ui'
import { DemoProvider } from '../demo/store'

const SW = 1280
const SH = 720
const LIVE = 'https://yuvism.github.io/guardian-mode/'

/* ───────────── slide chrome ───────────── */

function Chip({ k }: { k: string }) {
  const d = k.startsWith('D')
  return (
    <span
      className="rounded px-1.5 py-0.5 text-[12px] font-extrabold"
      style={{ background: d ? '#DCFCE7' : '#FEF3C7', color: d ? '#166534' : '#92400E' }}
    >
      {k}
    </span>
  )
}

function Slide({ n, dark, chips = [], children }: { n: number; dark?: boolean; chips?: string[]; children: ReactNode }) {
  return (
    <div
      className="tnum relative overflow-hidden"
      style={{
        width: SW,
        height: SH,
        background: dark
          ? 'radial-gradient(60% 50% at 15% 0%, rgba(124,58,237,.30), transparent 70%), radial-gradient(50% 40% at 90% 100%, rgba(20,184,166,.14), transparent 70%), #0B1020'
          : '#F7F7FB',
        color: dark ? '#E8EAF3' : '#0F172A',
        fontFamily: 'Inter, "Noto Sans Devanagari", sans-serif',
      }}
    >
      <div className="absolute inset-0 flex flex-col" style={{ padding: '56px 72px 64px' }}>
        {children}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-[72px] pb-6 text-[13px] leading-[18px]" style={{ color: dark ? '#A3ACC2' : '#475569' }}>
        <span className="flex items-center gap-2">
          {chips.map((c) => (
            <Chip key={c} k={c} />
          ))}
          {chips.length > 0 && <span className="mx-1">·</span>}
          Concept prototype for a PM assignment · not affiliated with PhonePe
        </span>
        <span className="font-semibold">{n} / 10</span>
      </div>
    </div>
  )
}

const Kicker = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <div className="text-[15px] font-bold uppercase tracking-[0.16em]" style={{ color: dark ? '#A78BFA' : '#6D28D9' }}>
    {children}
  </div>
)
const Title = ({ children }: { children: ReactNode }) => <h2 className="mt-2 max-w-[1080px] text-[44px] font-bold leading-[52px] tracking-[-0.01em]">{children}</h2>

function MiniPhone({ step, who, label }: { step: string; who: 'parent' | 'guardian'; label: string }) {
  const scale = 0.52
  return (
    <figure className="flex flex-col items-center">
      <div style={{ width: 360 * scale, height: 760 * scale, overflow: 'hidden' }} className="relative rounded-[30px]">
        {/* CSS zoom (not transform) so print fragmentation sees the scaled box */}
        <div style={{ zoom: scale }}>
          <DemoProvider initialStep={step}>
            <PhoneFrame>{who === 'parent' ? <ParentApp /> : <GuardianApp />}</PhoneFrame>
          </DemoProvider>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-[20px] font-semibold leading-[28px]">{label}</figcaption>
    </figure>
  )
}

/* ───────────── the 10 slides ───────────── */

interface SlideDef {
  title: string
  notes: string
  render: (n: number) => ReactNode
}

const SLIDES: SlideDef[] = [
  {
    title: 'Cover',
    notes:
      'One line: when an elderly parent starts a risky UPI payment, it pauses before it is sent and their child can call, block or approve. Everyday payments never slow down. Everything is live at the link on screen.',
    render: (n) => (
      <Slide n={n} dark>
        <div className="flex flex-1 items-center justify-between gap-16">
          <div className="max-w-[760px]">
            <Kicker dark>PM assignment · Option A · PhonePe</Kicker>
            <h1 className="mt-5 text-[64px] font-bold leading-[72px] tracking-[-0.02em] text-white">Guardian Mode: a family pause button for risky UPI payments</h1>
            <p className="mt-6 text-[24px] leading-[32px] text-[#A3ACC2]">Yuvraj Singh Meel · 28 Nov 2026</p>
            <p className="mt-2 text-[20px] leading-[28px] text-[#A78BFA]">{LIVE.replace('https://', '')}</p>
          </div>
          <div className="rounded-3xl bg-white p-5">
            <div className="h-[200px] w-[200px] [&_svg]:h-full [&_svg]:w-full" dangerouslySetInnerHTML={{ __html: qrSvg }} />
            <div className="mt-2 text-center text-[13px] font-semibold text-[#0F172A]">Scan for the live prototype</div>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    title: 'Problem',
    notes:
      'Digital arrest: fake police keep a senior on a video call and pressure them to move savings. ₹4,057.7 crore lost between 2022 and May 2026. Seniors in Hyderabad lost about ₹25 lakh per case. The victim types their own PIN, so the bank sees a valid payment.',
    render: (n) => (
      <Slide n={n} chips={['D1', 'D3', 'D24']}>
        <Kicker>Problem</Kicker>
        <Title>Seniors are talked into sending their own savings, and the bank sees a valid payment</Title>
        <div className="my-auto grid grid-cols-[1.3fr_1fr] items-center gap-12">
          <div>
            <div className="whitespace-nowrap text-[96px] font-bold leading-none tracking-[-0.03em] text-[#6D28D9]">₹4,057.7 cr</div>
            <div className="mt-3 text-[24px] leading-[32px] text-[#475569]">lost to “digital arrest” scams, 2022 to May 2026</div>
          </div>
          <ul className="space-y-6 text-[20px] leading-[28px]">
            <li>
              <b className="text-[32px]">₹1.36 lakh</b>
              <br />
              <span className="text-[#475569]">per complaint, on average</span>
            </li>
            <li>
              <b className="text-[32px]">~₹25 lakh</b>
              <br />
              <span className="text-[#475569]">per senior case in Hyderabad</span>
            </li>
            <li>
              <b className="text-[32px]">Own PIN</b>
              <br />
              <span className="text-[#475569]">the victim authorises it themselves</span>
            </li>
          </ul>
        </div>
      </Slide>
    ),
  },
  {
    title: 'Insight',
    notes:
      'Scams run on isolation, urgency and authority. Better detection cannot stop a payment the victim approves. The cheapest fix is to break the isolation for a few minutes, before the money leaves, by bringing in family.',
    render: (n) => (
      <Slide n={n} chips={['D4', 'J']}>
        <Kicker>Insight</Kicker>
        <Title>Break the isolation for a few minutes, before the money leaves</Title>
        <div className="my-auto flex items-stretch gap-6">
          {[
            ['1', 'The scam', 'Isolation + urgency + authority: “don’t tell your family”', '#E11D48'],
            ['2', 'The pause', 'A risky payment waits before the PIN, with plain reasons', '#6D28D9'],
            ['3', 'The family', 'Riya calls. A known voice breaks the spell. Money stays.', '#047857'],
          ].map(([k, h, b, c], i) => (
            <div key={k} className="flex flex-1 items-center gap-6">
              <div className="flex-1 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-[#E4E4EA]">
                <div className="grid h-12 w-12 place-items-center rounded-full text-[22px] font-bold text-white" style={{ background: c }}>
                  {k}
                </div>
                <div className="mt-4 text-[28px] font-bold leading-[34px]">{h}</div>
                <div className="mt-2 text-[20px] leading-[28px] text-[#475569]">{b}</div>
              </div>
              {i < 2 && <ChevronRight size={40} className="shrink-0 text-[#A3ACC2]" />}
            </div>
          ))}
        </div>
      </Slide>
    ),
  },
  {
    title: 'Why now',
    notes:
      'RBI’s 23 Nov 2026 draft brings a trusted-person check for NEFT, RTGS and IMPS from July 2027, but it explicitly excludes UPI. About 98.5% of fraud value is in payments above ₹10k. SIM binding from Jan 2027 and Supreme Court pressure add urgency. We cover the channel RBI left out.',
    render: (n) => (
      <Slide n={n} chips={['D5', 'D6']}>
        <Kicker>Why now</Kicker>
        <Title>RBI’s new trusted-person rule covers bank transfers, but leaves UPI out</Title>
        <div className="relative my-auto">
          <div className="absolute left-0 right-0 top-[22px] h-[3px] rounded bg-[#D9D6F5]" />
          <div className="relative grid grid-cols-4 gap-6">
            {[
              ['Apr 2026', 'RBI discussion paper: trusted person, cooling-off ideas'],
              ['23 Nov 2026', 'RBI draft: trusted person for NEFT/RTGS/IMPS. UPI excluded'],
              ['1 Jan 2027', 'SIM binding for WhatsApp and Telegram; bank negligence clauses'],
              ['1 Jul 2027', 'Banks’ trusted-person check goes live. UPI still uncovered'],
            ].map(([d, t], i) => (
              <div key={d}>
                <div className={cn('h-11 w-11 rounded-full border-[6px] border-[#F7F7FB]', i === 1 ? 'bg-[#E11D48]' : 'bg-[#6D28D9]')} />
                <div className="mt-4 text-[24px] font-bold leading-[32px]">{d}</div>
                <div className="mt-1 text-[20px] leading-[28px] text-[#475569]">{t}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-white px-6 py-4 text-[20px] leading-[28px] ring-1 ring-[#E4E4EA]">
            <b className="text-[#6D28D9]">~98.5%</b> of fraud value is in transfers above ₹10,000, the line where Guardian Mode starts looking.
          </div>
        </div>
      </Slide>
    ),
  },
  {
    title: 'Product',
    notes:
      'Three features only. Guardian Check pauses a risky payment before the PIN and alerts the guardian. “Is this call real?” is a four-question self-check. Setup and safe controls: consent in Hindi or English, and a 24-hour delay to switch off. These are live screens from the prototype.',
    render: (n) => (
      <Slide n={n} chips={['J']}>
        <Kicker>Product · three features only</Kicker>
        <Title>A pause, a self-check, and controls a scammer can’t rush</Title>
        <div className="my-auto flex items-end justify-center gap-20">
          <MiniPhone step="s2_check" who="parent" label="1 · Guardian Check" />
          <MiniPhone step="s3_q" who="parent" label="2 · “Is this call real?”" />
          <MiniPhone step="s4_sent" who="parent" label="3 · Setup and safe controls" />
        </div>
      </Slide>
    ),
  },
  {
    title: 'How the engine decides',
    notes:
      'Five explainable signals. Payee and context signals only count from ₹2,000. High risk needs two or more signals including a payee, DoT or screen-share signal, and it waits for the guardian or auto-cancels in 60 minutes. A big payment to a known payee only sends a quiet note. Ten unit tests lock this in.',
    render: (n) => (
      <Slide n={n} chips={['D5', 'D13', 'J']}>
        <Kicker>How the engine decides</Kicker>
        <Title>Five plain signals, a ₹2,000 floor, and a pause only when it matters</Title>
        <div className="my-auto grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-2.5 text-[18px] leading-[24px]">
          {[
            ['DoT says “very high risk”?', 'Blocked (existing protection)', '#E11D48'],
            ['Verified shop, bill or hospital?', 'Never paused', '#047857'],
            ['No signal fires (₹10k+ to a person · new payee · call · screen share · DoT flag)', 'Pay instantly', '#047857'],
            ['Only “₹10k+”, to a payee known for 30+ days', 'NOTE: no pause, quiet note', '#0F766E'],
            ['2+ signals, including payee, DoT or screen share', 'HIGH: wait for Riya, or cancel at 60 min', '#E11D48'],
            ['Anything else', 'MEDIUM: pause, Papa may continue', '#B45309'],
          ].map(([q, a, c], i) => (
            <div key={q} className="contents">
              <div className="flex items-center gap-4 rounded-2xl bg-white px-5 py-2.5 ring-1 ring-[#E4E4EA]">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#EDE9FE] text-[15px] font-bold text-[#6D28D9]">{i + 1}</span>
                <span className="max-w-[700px]">{q}</span>
              </div>
              <div className="flex items-center gap-3">
                <ChevronRight size={26} className="shrink-0 text-[#A3ACC2]" />
                <span className="whitespace-nowrap rounded-xl px-4 py-2 font-semibold text-white" style={{ background: c }}>
                  {a}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Slide>
    ),
  },
  {
    title: 'Market',
    notes:
      'Sized two ways and they agree: about 4.3 crore seniors pay by UPI. With PhonePe’s 45% share and a willing child, about 1.2 crore pairs. Year-3 target 6 lakh pairs, which is 5% of SAM. Digital-arrest losses alone are about ₹920 crore a year across all channels.',
    render: (n) => (
      <Slide n={n} chips={['D8', 'D9', 'D10', 'D11', 'D12', 'J']}>
        <Kicker>Market</Kicker>
        <Title>4.3 crore seniors pay by UPI; we aim to protect 6 lakh pairs by year 3</Title>
        <div className="my-auto grid grid-cols-[1.4fr_1fr] items-center gap-12">
          <div className="space-y-3">
            {[
              ['TAM', '4.3 cr', 'seniors paying by UPI (two methods agree)', 100],
              ['SAM', '1.2 cr', 'PhonePe parent–child pairs (45% share × 60% willing)', 28],
              ['SOM', '6 lakh', 'protected pairs in year 3 (5% of SAM)', 6],
            ].map(([k, v, d, w]) => (
              <div key={k as string}>
                <div className="flex items-baseline gap-3 text-[20px] leading-[28px]">
                  <b className="w-16">{k}</b>
                  <b className="w-[120px] whitespace-nowrap text-[32px]">{v}</b>
                  <span className="text-[#475569]">{d}</span>
                </div>
                <div className="mt-1.5 h-6 rounded-md bg-[#EDE9FE]">
                  <div className="h-6 rounded-md bg-[#6250d6]" style={{ width: `${Math.max(2, w as number)}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-3xl bg-white p-7 ring-1 ring-[#E4E4EA]">
            <div className="text-[20px] leading-[28px] text-[#475569]">Value at stake, digital arrest alone</div>
            <div className="mt-2 text-[64px] font-bold leading-none text-[#6D28D9]">₹920 cr</div>
            <div className="mt-2 text-[20px] leading-[28px] text-[#475569]">a year, all channels</div>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    title: 'Competition and global proof',
    notes:
      'The family-and-before-the-money quadrant exists: Monzo in the UK and banks’ trusted-person check from July 2027. But neither covers UPI. Guardian Mode is the only one there for UPI, across banks, with call context. Everyone else warns one person or monitors after the money moves.',
    render: (n) => (
      <Slide n={n} chips={['D13', 'D15', 'D16', 'D18', 'D19', 'D26']}>
        <Kicker>Competition and global proof</Kicker>
        <Title>The “family, before the money moves” quadrant has nobody on UPI, except us</Title>
        <div className="mt-6 grid flex-1 grid-cols-[1fr_360px] gap-10 pb-6">
          <div className="relative rounded-3xl bg-white ring-1 ring-[#E4E4EA]">
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
              <div className="border-b border-r border-[#E4E4EA]" />
              <div className="rounded-tr-3xl border-b border-[#E4E4EA] bg-[#F5F3FF]" />
              <div className="border-r border-[#E4E4EA]" />
              <div />
            </div>
            <span className="absolute left-4 top-3 text-[13px] font-semibold text-[#475569]">FAMILY</span>
            <span className="absolute bottom-3 left-4 text-[13px] font-semibold text-[#475569]">INDIVIDUAL</span>
            <span className="absolute bottom-3 right-4 text-[13px] font-semibold text-[#475569]">AFTER the money moves ← → BEFORE</span>
            {[
              ['Aura (US, monitoring)', 22, 30],
              ['Truecaller Family (call only)', 40, 16],
              ['Monzo (UK, one bank)', 64, 30],
              ['Banks’ TPM (no UPI)', 72, 42],
              ['Google in-call warning', 70, 60],
              ['Money Lock (SG)', 62, 76],
              ['PhonePe Protect', 84, 70],
            ].map(([l, x, y]) => (
              <span
                key={l as string}
                className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#F1F1F5] px-3 py-1 text-[15px] font-semibold text-[#475569] ring-1 ring-[#E4E4EA]"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                {l}
              </span>
            ))}
            <span className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#6D28D9] px-4 py-2 text-[18px] font-bold text-white shadow-lg" style={{ left: '80%', top: '14%' }}>
              Guardian Mode (UPI)
            </span>
          </div>
          <ul className="space-y-4 self-center text-[20px] leading-[28px]">
            <li><b>Monzo:</b> trusted contact advises; one bank only</li>
            <li><b>Money Lock:</b> 350k+ users once banks nudged</li>
            <li><b>True Link × Huntington:</b> banks pay, because caregivers bring the family</li>
          </ul>
        </div>
      </Slide>
    ),
  },
  {
    title: 'Business model',
    notes:
      'Core protection is free, including three guardians. Guardian Plus sells insurance and a human callback, never payment protection. Base case 3% conversion gives about ₹6.3 crore a year at SOM. Honestly, Plus alone does not repay acquisition. Retention, MDR on seniors’ merchant payments and cross-sell pay for the free tier. Survivors globally sell through institutions.',
    render: (n) => (
      <Slide n={n} chips={['D22', 'D29', 'D30', 'J']}>
        <Kicker>Business model</Kicker>
        <Title>Free safety, paid insurance, and banks as the real buyer</Title>
        <div className="my-auto grid grid-cols-3 gap-6">
          {[
            ['Free core', 'Guardian Check, call check, up to 3 guardians', 'Paid for by retention + 0.4% MDR on seniors’ merchant payments'],
            ['Guardian Plus · ₹499/yr', '₹50k cyber-fraud cover + human scam-check callback', '₹299 contribution (60%). LTV:CAC ≈ 1× fully loaded, so not the engine'],
            ['B2B · from 2027', 'Trusted-person-as-a-service for smaller banks', '~₹60 per account a year; RBI’s Jul 2027 rule creates demand'],
          ].map(([h, a, b]) => (
            <div key={h} className="rounded-3xl bg-white p-6 ring-1 ring-[#E4E4EA]">
              <div className="text-[24px] font-bold leading-[32px] text-[#6D28D9]">{h}</div>
              <div className="mt-3 text-[20px] leading-[28px]">{a}</div>
              <div className="mt-3 text-[17px] leading-[24px] text-[#475569]">{b}</div>
            </div>
          ))}
        </div>
        <div className="mb-6 flex items-center gap-8 rounded-2xl bg-white px-6 py-4 text-[20px] leading-[28px] ring-1 ring-[#E4E4EA]">
          <b>Year-3 revenue at Plus conversion:</b>
          <span>0.8% → ₹5.6 cr</span>
          <span className="rounded-lg bg-[#EDE9FE] px-2 font-bold text-[#6D28D9]">3% (base) → ₹6.3 cr</span>
          <span>8% → ₹7.8 cr</span>
        </div>
      </Slide>
    ),
  },
  {
    title: 'GTM, metrics, risks, ask',
    notes:
      'First 1,000 pairs through children: WhatsApp groups, RWAs and pension camps in Kanpur and Pune, and cyber-police drives, at a blended ₹70 CAC. North star: rupees of scam payments stopped, confirmed and likely, always next to the false-hold rate. The ask: a two-city, six-month pilot with kill criteria.',
    render: (n) => (
      <Slide n={n} chips={['D3', 'J']}>
        <Kicker>GTM · metrics · risks</Kicker>
        <Title>The ask: a 6-month free pilot in Kanpur and Pune, with kill criteria</Title>
        <div className="my-auto grid grid-cols-3 gap-6 text-[20px] leading-[28px]">
          <div className="rounded-3xl bg-white p-6 ring-1 ring-[#E4E4EA]">
            <div className="text-[22px] font-bold text-[#6D28D9]">First 1,000 pairs</div>
            <ul className="mt-3 space-y-2">
              <li>500 · children’s WhatsApp groups</li>
              <li>300 · RWAs and pension-day camps</li>
              <li>200 · cyber-police drives</li>
              <li className="font-semibold">Blended CAC ≈ ₹70 per pair</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-6 ring-1 ring-[#E4E4EA]">
            <div className="text-[22px] font-bold text-[#6D28D9]">Measure</div>
            <ul className="mt-3 space-y-2">
              <li>North star: ₹ stopped, confirmed + likely</li>
              <li>False holds &lt; 5%</li>
              <li>p90 guardian response &lt; 15 min</li>
              <li>Leakage to other apps</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-6 ring-1 ring-[#E4E4EA]">
            <div className="text-[22px] font-bold text-[#6D28D9]">Top risks</div>
            <ul className="mt-3 space-y-2">
              <li>False holds → ₹2k floor, NOTE level</li>
              <li>“Use another app” → bank UPI limit, NPCI flag</li>
              <li>Over-claiming → say “helps stop”</li>
              <li className="font-semibold">Kill if false holds &gt; 10% or opt-out &gt; 25%</li>
            </ul>
          </div>
        </div>
      </Slide>
    ),
  },
]

/* ───────────── deck shell ───────────── */

function slideFromUrl() {
  const n = Number(new URLSearchParams(window.location.search).get('slide'))
  return Number.isFinite(n) && n >= 1 && n <= SLIDES.length ? n - 1 : 0
}

export function Deck() {
  const printAll = new URLSearchParams(window.location.search).get('print') === '1'
  const [i, setI] = useState(slideFromUrl)
  const [grid, setGrid] = useState(false)
  const [notes, setNotes] = useState(false)
  const frame = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(() => Math.min(0.6, (window.innerWidth - 48) / SW))

  const goTo = useCallback((k: number) => {
    const n = Math.max(0, Math.min(SLIDES.length - 1, k))
    setI(n)
    const url = new URL(window.location.href)
    url.searchParams.set('tab', 'deck')
    url.searchParams.set('slide', String(n + 1))
    url.hash = ''
    window.history.replaceState(null, '', url)
  }, [])

  useLayoutEffect(() => {
    const el = frame.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(Math.min(e.contentRect.width / SW, (e.contentRect.height || 9999) / SH)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [grid])

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key
      if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') {
        e.preventDefault()
        goTo(i + 1)
      } else if (k === 'ArrowLeft' || k === 'PageUp') {
        e.preventDefault()
        goTo(i - 1)
      } else if (k.toLowerCase() === 'g') setGrid((g) => !g)
      else if (k.toLowerCase() === 'n') setNotes((v) => !v)
      else if (k.toLowerCase() === 'f') {
        const el = document.getElementById('deck-stage')
        if (document.fullscreenElement) document.exitFullscreen?.()
        else el?.requestFullscreen?.()
      }
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [i, goTo])

  if (printAll) {
    return (
      <div className="deck-print">
        <style>{`@page { size: ${SW}px ${SH}px; margin: 0; } html, body, #root { background: #fff !important; height: auto !important; } header, footer.no-print { display: none !important; } .deck-print > div { break-after: page; page-break-after: always; }`}</style>
        {SLIDES.map((s, k) => (
          <div key={s.title}>{s.render(k + 1)}</div>
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col px-4 py-5 lg:px-8">
      <style>{`@media print { @page { size: ${SW}px ${SH}px; margin: 0; } }`}</style>
      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col">
        <div className="no-print mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="text-[12.5px] text-[var(--text-muted)]">
            <b className="text-[var(--accent-text)]">Deck · appendix for the interview round.</b> The scored document is the 2-page brief.
          </div>
          <div className="flex items-center gap-1.5">
            <DeckBtn onClick={() => goTo(i - 1)} label="Previous slide (←)" disabled={i === 0}>
              <ChevronLeft size={16} />
            </DeckBtn>
            <span className="tnum px-2 text-[13px] font-semibold text-white">
              {i + 1} / {SLIDES.length}
            </span>
            <DeckBtn onClick={() => goTo(i + 1)} label="Next slide (→)" disabled={i === SLIDES.length - 1}>
              <ChevronRight size={16} />
            </DeckBtn>
            <DeckBtn onClick={() => setGrid((g) => !g)} label="Grid overview (G)" active={grid}>
              <Grid3x3 size={16} />
            </DeckBtn>
            <DeckBtn onClick={() => setNotes((v) => !v)} label="Speaker notes (N)" active={notes}>
              <NotebookText size={16} />
            </DeckBtn>
            <DeckBtn onClick={() => document.getElementById('deck-stage')?.requestFullscreen?.()} label="Fullscreen (F)">
              <Maximize size={16} />
            </DeckBtn>
            <a
              href="Guardian-Mode-Deck.pdf"
              className="ml-1 flex h-8 items-center gap-1.5 rounded-full bg-white px-3 text-[12.5px] font-semibold text-zinc-900 hover:bg-violet-50"
            >
              <Download size={14} /> PDF
            </a>
          </div>
        </div>

        {grid ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {SLIDES.map((s, k) => (
              <button
                key={s.title}
                type="button"
                onClick={() => {
                  goTo(k)
                  setGrid(false)
                }}
                className={cn('cursor-pointer overflow-hidden rounded-xl text-left ring-2 transition', k === i ? 'ring-violet-400' : 'ring-transparent hover:ring-white/30')}
              >
                <Thumb>{s.render(k + 1)}</Thumb>
                <div className="bg-[var(--surface-1)] px-2.5 py-1.5 text-[12px] font-semibold text-white">
                  {k + 1}. {s.title}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div id="deck-stage" className="flex flex-1 flex-col items-center justify-center bg-transparent">
            <div ref={frame} className="flex w-full flex-1 items-center justify-center" style={{ minHeight: 280 }}>
              <div style={{ width: SW * scale, height: SH * scale }} className="relative shrink-0 overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
                <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }} className="absolute left-0 top-0">
                  {SLIDES[i].render(i + 1)}
                </div>
              </div>
            </div>
            {notes && (
              <div className="mt-4 w-full max-w-[1280px] rounded-2xl border border-white/10 bg-[var(--surface-1)] p-4 text-[15px] leading-relaxed text-[var(--text)]">
                <div className="mb-1 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">Speaker notes · slide {i + 1}</div>
                {SLIDES[i].notes}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function Thumb({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(240)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const s = w / SW
  return (
    <div ref={ref} className="relative w-full" style={{ height: SH * s }}>
      <div style={{ transform: `scale(${s})`, transformOrigin: 'top left' }} className="pointer-events-none absolute left-0 top-0">
        {children}
      </div>
    </div>
  )
}

function DeckBtn({ children, onClick, label, disabled, active }: { children: ReactNode; onClick: () => void; label: string; disabled?: boolean; active?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      aria-pressed={active}
      className={cn(
        'grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-white/10 transition disabled:cursor-not-allowed disabled:opacity-40',
        active ? 'bg-white text-zinc-900' : 'text-zinc-200 hover:bg-white/10',
      )}
    >
      {children}
    </button>
  )
}
