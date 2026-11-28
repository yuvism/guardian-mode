import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  BadgeCheck,
  Bell,
  CalendarDays,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  EyeOff,
  Flag,
  Flashlight,
  Home as HomeIcon,
  Lock,
  MonitorUp,
  Phone,
  PhoneCall,
  PhoneOff,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Siren,
  TrendingUp,
  UserPlus,
  Users,
  X,
} from 'lucide-react'
import { assess, inr, type SignalId } from '../demo/engine'
import { SCAM, type LogEntry, type NotifKind } from '../demo/flow'
import { chime, hhmmss, istDate, istTime, mmss, useDemo, useNow } from '../demo/store'
import { Avatar, PhoneToast, Screen, SideCtx, StatusBar, Tap, cn } from './ui'

export function GuardianApp() {
  const { node } = useDemo()
  const g = node.guardian
  return (
    <SideCtx.Provider value="guardian">
    <div className="absolute inset-0">
      {g === 'lock' && <LockScreen />}
      {g === 'alert' && <Alert />}
      {g === 'approveSheet' && <ApproveSheet />}
      {g === 'calling' && <Calling />}
      {g === 'dashboard' && <Dashboard />}
      {g === 'empty' && <Empty />}
      {g === 'pickContact' && <PickContact />}
      {g === 'rules' && <Rules />}
      {g === 'inviteSent' && <InviteSent />}
      {g === 'turnOffAlert' && <TurnOffAlert />}
      {node.guardianToast && <PhoneToast key={node.title} text={node.guardianToast} tone="success" />}
    </div>
    </SideCtx.Provider>
  )
}

function Btn({
  ev,
  children,
  variant = 'primary',
  className,
  disabled,
  onClick,
}: {
  ev?: string
  children: React.ReactNode
  variant?: 'primary' | 'danger' | 'outline' | 'dangerSoft'
  className?: string
  disabled?: boolean
  onClick?: () => void
}) {
  const v = {
    primary: 'bg-violet-700 text-white hover:bg-violet-800 shadow-md shadow-violet-700/20',
    danger: 'bg-red-600 text-white hover:bg-red-700 shadow-md shadow-red-600/20',
    dangerSoft: 'bg-red-50 text-red-700 ring-1 ring-red-200 hover:bg-red-100',
    outline: 'bg-white text-zinc-900 ring-1 ring-zinc-300 hover:bg-zinc-50',
  }[variant]
  return (
    <Tap
      ev={ev}
      disabled={disabled}
      onClick={onClick}
      className={cn('flex h-[50px] w-full items-center justify-center gap-2 rounded-xl text-[15.5px] font-semibold disabled:opacity-40', v, className)}
    >
      {children}
    </Tap>
  )
}

/* ───────────── Lock screen + notifications ───────────── */

const NOTIF: Record<NotifKind, { title: string; body: string; ev?: string; urgent?: boolean }> = {
  alert: {
    title: 'Papa is trying to send ₹98,000',
    body: 'To a new payee, during a call. 4 risk signals. The payment is paused. Tap to review.',
    ev: 'OPEN_ALERT',
    urgent: true,
  },
  missed: {
    title: 'Papa’s ₹98,000 payment was auto-cancelled',
    body: 'Nobody replied within 60 minutes, so his money is safe. Call him?',
  },
  cancelled: {
    title: 'Papa cancelled a risky payment',
    body: '₹98,000 to a new payee during a call. He stopped it after a Guardian Check. Call him?',
  },
  callcheck: {
    title: 'Papa checked a suspicious call',
    body: 'Scam signs found. He was told to hang up. Call him now.',
    urgent: true,
  },
}

function LockScreen() {
  const { node, s, sound } = useDemo()
  const now = useNow()
  const n = node.notif ? NOTIF[node.notif] : null
  useEffect(() => {
    if (n && sound) chime()
    try {
      // Browsers block vibration until the viewer has tapped the page, so only try after a real gesture.
      if (n?.urgent && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(180)
    } catch {
      /* vibration is optional */
    }
  }, [node.notif]) // eslint-disable-line react-hooks/exhaustive-deps
  const yes = s.answers.filter(Boolean).length
  const body = node.notif === 'callcheck' ? `${yes} of 4 scam signs. He was told to hang up. Call him now.` : n?.body
  return (
    <Screen id="lock" className="text-white">
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#0c4a6e_0%,#312e81_45%,#701a75_100%)]" />
      <div className="absolute -left-20 top-40 h-72 w-72 rounded-full bg-sky-400/30 blur-3xl" />
      <div className="absolute -right-24 bottom-24 h-80 w-80 rounded-full bg-fuchsia-500/30 blur-3xl" />
      <div className="relative z-10 flex h-full flex-col">
        <StatusBar tone="light" />
        <div className="flex flex-col items-center pt-4">
          <Lock size={18} className="text-white/80" />
          <div className="mt-2 text-[17px] font-medium text-white/85">
            {istDate(now)}
          </div>
          <div className="text-[84px] font-semibold leading-none tracking-tight tabular-nums">
            {istTime(now)}
          </div>
        </div>
        <div className="mt-8 space-y-2 px-3">
          {n && (
            <Tap
              ev={n.ev}
              hintEv={n.ev}
              className={cn(
                'block w-full origin-top animate-notif rounded-[22px] p-3.5 text-left shadow-xl shadow-black/20 backdrop-blur-xl',
                n.urgent ? 'bg-white/90 text-zinc-900' : 'bg-white/80 text-zinc-900',
              )}
            >
              <div className="flex items-center gap-2 text-[12.5px] font-semibold text-zinc-500">
                <span className={cn('grid h-5 w-5 place-items-center rounded-md text-white', n.urgent ? 'bg-red-600' : 'bg-violet-700')}>
                  <ShieldAlert size={13} />
                </span>
                GUARDIAN MODE
                <span className="ml-auto font-medium">now</span>
              </div>
              <div className="mt-1.5 flex items-start gap-1.5 text-[15.5px] font-bold leading-snug">{n.title}</div>
              <div className="mt-0.5 text-[14px] leading-snug text-zinc-700">{body}</div>
            </Tap>
          )}
          <div className="rounded-[22px] bg-white/25 p-3.5 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-[12.5px] font-semibold text-white/80">
              <span className="grid h-5 w-5 place-items-center rounded-md bg-sky-600"><CalendarDays size={12} /></span>
              CALENDAR
              <span className="ml-auto font-medium">9 min ago</span>
            </div>
            <div className="mt-1 text-[15px] font-semibold">Sprint review · 11:00</div>
          </div>
        </div>
        <div className="mt-auto flex items-center justify-between px-12 pb-12">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-white/20 backdrop-blur"><Flashlight size={20} /></span>
          <span className="grid h-12 w-12 place-items-center rounded-full bg-white/20 backdrop-blur"><Camera size={20} /></span>
        </div>
      </div>
    </Screen>
  )
}

/* ───────────── Alert (G2) ───────────── */

const SIG_ICON: Record<SignalId, React.ReactNode> = {
  call: <PhoneCall size={16} />,
  newPayee: <UserPlus size={16} />,
  amount: <TrendingUp size={16} />,
  fri: <Flag size={16} />,
  screen: <MonitorUp size={16} />,
}
const SIG_TEXT: Record<SignalId, string> = {
  call: 'Papa is on a call right now (21+ min)',
  newPayee: 'First payment to this person',
  amount: '₹98,000 is ~196× his usual payment',
  fri: 'Payee’s number reported to DoT for fraud',
  screen: 'Papa’s screen is being shared',
}

function Alert() {
  const { node, s } = useDemo()
  const now = useNow()
  const v = assess(s.payment ?? SCAM)
  const fired = v.signals.filter((x) => x.fired)
  const onCall = node.variant === 'oncall'
  return (
    <Screen id={'alert' + (onCall ? '-call' : '')} className="bg-[#f6f6f8]">
      <div className="rounded-b-[26px] bg-gradient-to-br from-rose-600 via-red-600 to-orange-600 pb-4 text-white">
        <StatusBar tone="light" />
        {onCall && (
          <div className="mx-4 mb-1 flex items-center justify-center gap-2 rounded-full bg-emerald-500 py-1.5 text-[13px] font-bold">
            <Phone size={13} /> On call with Papa · {s.callStart ? mmss(now - s.callStart) : '00:00'}
          </div>
        )}
        <div className="flex items-center gap-2 px-3">
          <span className="grid h-10 w-10 place-items-center rounded-full"><ArrowLeft size={21} /></span>
          <span className="text-[15px] font-semibold text-white/90">Guardian alert</span>
          <span className="ml-auto mr-2 rounded-full bg-white/20 px-2.5 py-0.5 text-[12px] font-bold">PAUSED</span>
        </div>
        <div className="px-5 pt-1">
          <div className="text-[15px] text-white/85">Papa is trying to send</div>
          <div className="text-[42px] font-extrabold leading-none tracking-tight tabular-nums">{inr(SCAM.amount)}</div>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-[13px] font-bold uppercase tracking-wide">Risk</span>
            <div className="flex flex-1 gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className={cn('h-2 flex-1 rounded-full', i < fired.length ? 'bg-white' : 'bg-white/25')} />
              ))}
            </div>
            <span className="text-[13px] font-bold">High · {fired.length}/5</span>
          </div>
        </div>
      </div>

      <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-4 pb-3 pt-3">
        <div className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-zinc-200/70">
          <Avatar label="RS" className="h-11 w-11 bg-sky-100 text-[15px] text-sky-800" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[16px] font-bold">
              {SCAM.payeeName}
              <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[11px] font-bold text-amber-800">NEW</span>
              <span className="rounded-full bg-red-100 px-1.5 py-0.5 text-[11px] font-bold text-red-700">REPORTED</span>
            </div>
            <div className="truncate text-[13px] text-zinc-500">{SCAM.payeeId} · {SCAM.payeeSub}</div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-3 ring-1 ring-zinc-200/70">
          <div className="mb-1 text-[12px] font-bold uppercase tracking-wide text-zinc-500">Why it was paused</div>
          {fired.map((x) => (
            <div key={x.id} className="flex items-center gap-2.5 py-1.5 text-[14.5px] font-medium">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-red-50 text-red-600">{SIG_ICON[x.id]}</span>
              {SIG_TEXT[x.id]}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2.5 rounded-2xl bg-amber-50 px-3 py-2.5 text-[13.5px] text-amber-900 ring-1 ring-amber-200">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-600" />
          </span>
          Papa’s screen: payment paused, Guardian Check showing
        </div>

        <div className="flex gap-2.5 rounded-2xl bg-zinc-100 px-3 py-2.5 text-[13px] leading-snug text-zinc-600">
          <EyeOff size={16} className="mt-0.5 shrink-0" />
          You only see flagged payments. You can’t see Papa’s balance or his other payments.
        </div>
      </div>

      <div className="space-y-2 border-t border-zinc-200 bg-white px-4 pb-7 pt-3">
        {onCall ? (
          <Btn ev="BLOCK" variant="danger">
            <ShieldCheck size={18} /> Block payment
          </Btn>
        ) : (
          <Btn ev="CALL_PAPA">
            <PhoneCall size={18} /> Call Papa
          </Btn>
        )}
        <div className="grid grid-cols-2 gap-2">
          {!onCall && (
            <Btn ev="BLOCK" variant="dangerSoft">
              <X size={18} /> Block
            </Btn>
          )}
          <Btn ev="APPROVE" variant="outline" className={onCall ? 'col-span-2' : ''}>
            <Check size={18} /> Approve
          </Btn>
        </div>
      </div>
    </Screen>
  )
}

function ApproveSheet() {
  const { s, tickApprove } = useDemo()
  return (
    <div className="absolute inset-0">
      <Alert />
      <div className="absolute inset-0 z-[60] animate-screen-in bg-black/45" />
      <div className="absolute inset-x-0 bottom-0 z-[65] animate-fade-up rounded-t-[28px] bg-white px-5 pb-8 pt-3">
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-zinc-300" />
        <h3 className="text-[21px] font-bold">Approve ₹98,000?</h3>
        <p className="mt-1.5 text-[14.5px] leading-snug text-zinc-600">
          Only approve if you have spoken to Papa yourself and you know who R. Sharma is. Scammers often stay on the line and coach the person.
        </p>
        <button
          type="button"
          onClick={() => tickApprove(!s.approveTicked)}
          className={cn(
            'mt-4 flex w-full cursor-pointer items-center gap-3 rounded-xl p-3.5 text-left text-[15px] font-semibold ring-2 transition',
            s.approveTicked ? 'bg-violet-50 ring-violet-600' : 'bg-zinc-50 ring-zinc-200',
          )}
        >
          <span className={cn('grid h-6 w-6 shrink-0 place-items-center rounded-md', s.approveTicked ? 'bg-violet-700 text-white' : 'bg-white ring-2 ring-zinc-300')}>
            {s.approveTicked && <Check size={16} strokeWidth={3} />}
          </span>
          I have spoken to Papa on a number I know
        </button>
        <div className="mt-4 space-y-2">
          <Btn ev="CONFIRM_APPROVE" disabled={!s.approveTicked}>
            Approve payment
          </Btn>
          <Btn ev="BACK" variant="outline">
            Back
          </Btn>
        </div>
      </div>
    </div>
  )
}

function Calling() {
  return (
    <Screen id="calling" className="bg-gradient-to-b from-[#1f1147] to-black text-white">
      <StatusBar tone="light" />
      <div className="flex flex-1 flex-col items-center px-6 pt-16 text-center">
        <div className="relative">
          <span className="absolute inset-0 animate-ring rounded-full bg-violet-400/30" />
          <Avatar label="P" className="relative h-32 w-32 bg-gradient-to-br from-violet-500 to-indigo-600 text-[52px] text-white ring-4 ring-white/10" />
        </div>
        <div className="mt-8 text-[30px] font-bold">Papa</div>
        <div className="text-[16px] text-white/70">Calling… · mobile</div>
      </div>
      <div className="flex justify-center pb-16">
        <span className="grid h-[70px] w-[70px] place-items-center rounded-full bg-red-600"><PhoneOff size={28} /></span>
      </div>
    </Screen>
  )
}

/* ───────────── Dashboard (G3) ───────────── */

function Dashboard() {
  const { s } = useDemo()
  return (
    <Screen id="dashboard" className="bg-[#f6f6f8]">
      <div className="bg-white">
        <StatusBar />
        <div className="flex items-center justify-between px-5 pb-3">
          <div>
            <div className="text-[13px] font-semibold text-zinc-500">Riya’s app</div>
            <div className="text-[21px] font-bold">Guardian Mode</div>
          </div>
          <span className="relative grid h-10 w-10 place-items-center rounded-full bg-zinc-100">
            <Bell size={19} />
          </span>
        </div>
      </div>
      <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-4 pb-4 pt-3">
        <div className="rounded-3xl bg-gradient-to-br from-[#4c1d95] via-[#5b21b6] to-[#7c3aed] p-4 text-white shadow-lg shadow-violet-900/20">
          <div className="flex items-center gap-3">
            <Avatar label="P" className="h-12 w-12 bg-white/20 text-[20px] ring-2 ring-white/30" />
            <div className="flex-1">
              <div className="text-[17px] font-bold">{s.protectedOn ? 'Protecting Papa' : 'Papa · not protected'}</div>
              <div className="text-[13px] text-white/75">Ramesh · Kanpur</div>
            </div>
            <span className={cn('flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-bold', s.protectedOn ? 'bg-emerald-400/25 text-emerald-100' : 'bg-white/15')}>
              <span className={cn('h-1.5 w-1.5 rounded-full', s.protectedOn ? 'bg-emerald-300' : 'bg-white/60')} />
              {s.protectedOn ? 'Active' : 'Off'}
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <Stat label="days protected" value={s.protectedOn && s.stats.payments > 0 ? '23' : '0'} />
            <Stat label={s.stats.checks === 1 ? 'check' : 'checks'} value={String(s.stats.checks)} />
            <Stat label="stopped" value={inr(s.stats.stopped)} highlight={s.stats.stopped > 0} />
          </div>
          <div className="mt-2 text-center text-[11.5px] text-white/60">This month · flagged items only</div>
        </div>

        <div className="rounded-2xl bg-white p-3.5 ring-1 ring-zinc-200/70">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[12px] font-bold uppercase tracking-wide text-zinc-500">Flagged activity</span>
            <span className="text-[12px] text-zinc-400">only flagged items</span>
          </div>
          {s.log.length === 0 ? (
            <div className="py-3 text-[14px] text-zinc-500">No flagged payments yet. That’s good news.</div>
          ) : (
            s.log.map((e) => <LogRow key={e.id} e={e} />)
          )}
        </div>

        <div className="rounded-2xl bg-white p-3.5 ring-1 ring-zinc-200/70">
          <div className="mb-2 text-[12px] font-bold uppercase tracking-wide text-zinc-500">Signals (5 on)</div>
          <div className="flex flex-wrap gap-1.5">
            {['₹10,000+ to a person', 'New payee ₹2,000+', 'During a call', 'Screen shared', 'DoT-flagged number'].map((r) => (
              <span key={r} className="rounded-full bg-violet-50 px-2.5 py-1 text-[12.5px] font-semibold text-violet-800 ring-1 ring-violet-100">
                {r}
              </span>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[12.5px] text-zinc-500">
            <BadgeCheck size={14} className="text-emerald-600" /> Shops, bills and hospitals are never paused
          </div>
        </div>

        <div className="flex gap-2.5 rounded-2xl bg-zinc-100 px-3 py-2.5 text-[12.5px] leading-snug text-zinc-600">
          <EyeOff size={15} className="mt-0.5 shrink-0" />
          You never see Papa’s balance or everyday payments. You can’t make payments for him.
        </div>
      </div>
      <TabBar />
    </Screen>
  )
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={cn('rounded-xl px-1 py-2', highlight ? 'bg-emerald-400/25 ring-1 ring-emerald-300/40' : 'bg-white/12')}>
      <div className="text-[18px] font-extrabold tabular-nums leading-tight">{value}</div>
      <div className="text-[11.5px] text-white/75">{label}</div>
    </div>
  )
}

function LogRow({ e }: { e: LogEntry }) {
  const cfg = {
    stopped: { icon: <ShieldCheck size={16} />, cls: 'bg-emerald-50 text-emerald-700', tag: 'Stopped' },
    approved: { icon: <CheckCircle2 size={16} />, cls: 'bg-violet-50 text-violet-700', tag: 'Approved' },
    warn: { icon: <Siren size={16} />, cls: 'bg-amber-50 text-amber-700', tag: 'Call check' },
    info: { icon: <Bell size={16} />, cls: 'bg-zinc-100 text-zinc-600', tag: 'Info' },
  }[e.tone]
  return (
    <div className="flex animate-fade-up items-start gap-2.5 border-t border-zinc-100 py-2.5 first:border-0">
      <span className={cn('mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full', cfg.cls)}>{cfg.icon}</span>
      <div className="min-w-0 flex-1">
        <div className="text-[14px] font-semibold leading-snug">{e.title}</div>
        <div className="text-[12.5px] text-zinc-500">{e.detail}</div>
        <div className="text-[11.5px] text-zinc-400">{e.when}</div>
      </div>
      <span className={cn('rounded-full px-2 py-0.5 text-[11px] font-bold', cfg.cls)}>{cfg.tag}</span>
    </div>
  )
}

function TabBar() {
  return (
    <div className="grid grid-cols-3 border-t border-zinc-200 bg-white pb-6 pt-2 text-[11px] font-semibold text-zinc-500">
      <span className="flex flex-col items-center gap-0.5 text-violet-700"><HomeIcon size={20} />Home</span>
      <span className="flex flex-col items-center gap-0.5"><Bell size={20} />Alerts</span>
      <span className="flex flex-col items-center gap-0.5"><Settings size={20} />Settings</span>
    </div>
  )
}

/* ───────────── Setup (G1) ───────────── */

function Empty() {
  return (
    <Screen id="empty" className="bg-white">
      <StatusBar />
      <div className="flex flex-1 flex-col px-6 pt-6">
        <div className="relative mx-auto grid h-40 w-40 place-items-center">
          <span className="absolute inset-0 rounded-full bg-violet-100" />
          <span className="absolute inset-5 rounded-full bg-violet-200/70" />
          <ShieldCheck size={72} className="relative text-violet-700" strokeWidth={1.6} />
          <span className="absolute -right-1 bottom-4 grid h-12 w-12 place-items-center rounded-full bg-white shadow-lg ring-1 ring-zinc-100">
            <Users size={22} className="text-violet-700" />
          </span>
        </div>
        <h2 className="mt-7 text-center text-[25px] font-extrabold leading-tight">Protect a parent from payment scams</h2>
        <div className="mt-6 space-y-3.5">
          {[
            ['Risky payments wait until you’ve talked', <Clock key="a" size={18} />],
            ['You never see their balance or daily spending', <EyeOff key="b" size={18} />],
            ['Free, and takes 2 minutes', <BadgeCheck key="c" size={18} />],
          ].map(([text, icon]) => (
            <div key={String(text)} className="flex items-center gap-3 text-[15.5px] font-medium">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet-50 text-violet-700">{icon}</span>
              {text}
            </div>
          ))}
        </div>
      </div>
      <div className="px-5 pb-9">
        <Btn ev="ADD">
          <UserPlus size={18} /> Add a parent
        </Btn>
      </div>
    </Screen>
  )
}

function PickContact() {
  const contacts = [
    { name: 'Papa', sub: 'Ramesh · +91 94XXX XX318', ok: true, ev: 'PICK' },
    { name: 'Mummy', sub: 'Sunita · +91 94XXX XX902', ok: true },
    { name: 'Nani', sub: '+91 99XXX XX145', ok: false },
    { name: 'Rahul Bhaiya', sub: '+91 98XXX XX771', ok: true },
  ]
  return (
    <Screen id="pick" className="bg-white">
      <StatusBar />
      <div className="flex items-center gap-2 px-3 pb-2">
        <span className="grid h-10 w-10 place-items-center"><ArrowLeft size={21} /></span>
        <span className="text-[18px] font-bold">Who do you want to protect?</span>
      </div>
      <div className="mx-4 flex items-center gap-2 rounded-xl bg-zinc-100 px-3 py-2.5 text-[14.5px] text-zinc-500">
        <Search size={17} /> Name, number or UPI ID
      </div>
      <div className="mt-2 px-2">
        {contacts.map((c) => (
          <Tap key={c.name} ev={c.ev} className="flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left hover:bg-zinc-50">
            <Avatar label={c.name[0]} className="h-11 w-11 bg-violet-100 text-[17px] text-violet-800" />
            <div className="flex-1">
              <div className="text-[16px] font-semibold">{c.name}</div>
              <div className="text-[13px] text-zinc-500">{c.sub}</div>
            </div>
            {c.ok ? (
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11.5px] font-bold text-emerald-700">Uses UPI</span>
            ) : (
              <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11.5px] font-bold text-zinc-500">Invite to app</span>
            )}
            <ChevronRight size={18} className="text-zinc-400" />
          </Tap>
        ))}
      </div>
    </Screen>
  )
}

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onChange}
      className={cn('relative h-7 w-12 shrink-0 cursor-pointer rounded-full transition', on ? 'bg-violet-700' : 'bg-zinc-300')}
    >
      <span className={cn('absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all', on ? 'left-[22px]' : 'left-0.5')} />
    </button>
  )
}

function Rules() {
  const [rules, setRules] = useState([true, true, true, true, true])
  const [threshold, setThreshold] = useState(10000)
  const list = [
    { t: 'Payments to a person above', sub: 'Transfers over ₹10k carry ~98.5% of fraud value (RBI)', icon: <TrendingUp size={17} /> },
    { t: 'New or recent payee', sub: '₹2,000 or more · paid for under 30 days', icon: <UserPlus size={17} /> },
    { t: 'Payment during a call', sub: 'Phone and internet calls · ₹2,000 or more', icon: <PhoneCall size={17} /> },
    { t: 'Screen being shared', sub: '₹2,000 or more', icon: <MonitorUp size={17} /> },
    { t: 'Numbers flagged by DoT', sub: 'Medium and high risk', icon: <Flag size={17} /> },
  ]
  return (
    <Screen id="rules" className="bg-[#f6f6f8]">
      <div className="bg-white">
        <StatusBar />
        <div className="flex items-center gap-2 px-3 pb-3">
          <span className="grid h-10 w-10 place-items-center"><ArrowLeft size={21} /></span>
          <span className="text-[18px] font-bold">Rules for Papa</span>
        </div>
      </div>
      <div className="no-scrollbar flex-1 space-y-2.5 overflow-y-auto px-4 pt-3">
        <div className="divide-y divide-zinc-100 rounded-2xl bg-white ring-1 ring-zinc-200/70">
          {list.map((r, i) => (
            <div key={r.t} className="p-3.5">
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-violet-50 text-violet-700">{r.icon}</span>
                <div className="flex-1">
                  <div className="text-[14.5px] font-semibold leading-snug">{r.t}{i === 0 && ` ${inr(threshold)}`}</div>
                  <div className="text-[12.5px] text-zinc-500">{r.sub}</div>
                </div>
                <Toggle on={rules[i]} onChange={() => setRules((x) => x.map((v, k) => (k === i ? !v : v)))} />
              </div>
              {i === 0 && (
                <div className="mt-2.5 flex gap-1.5 pl-11">
                  {[5000, 10000, 25000].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setThreshold(v)}
                      className={cn('cursor-pointer rounded-full px-3 py-1 text-[12.5px] font-bold ring-1', threshold === v ? 'bg-violet-700 text-white ring-violet-700' : 'bg-white text-zinc-700 ring-zinc-300')}
                    >
                      {inr(v)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2.5 rounded-2xl bg-emerald-50 px-3.5 py-3 text-[13px] font-medium text-emerald-900 ring-1 ring-emerald-100">
          <Lock size={15} className="shrink-0" /> Never paused: verified shops, bills, hospitals
        </div>
        <div className="flex gap-2.5 rounded-2xl bg-zinc-100 px-3.5 py-3 text-[12.5px] leading-snug text-zinc-600">
          <EyeOff size={15} className="mt-0.5 shrink-0" />
          Papa will be asked to agree. You’ll only see payments these rules flag.
        </div>
      </div>
      <div className="bg-white px-4 pb-8 pt-3">
        <Btn ev="SEND_INVITE">Send invite to Papa</Btn>
      </div>
    </Screen>
  )
}

function InviteSent() {
  const { node } = useDemo()
  const declined = node.variant === 'declined'
  return (
    <Screen id={'invite' + node.variant} className="bg-white">
      <StatusBar />
      <div className="flex flex-1 flex-col items-center px-6 pt-16 text-center">
        <span className={cn('grid h-24 w-24 animate-pop place-items-center rounded-full', declined ? 'bg-zinc-100 text-zinc-600' : 'bg-violet-100 text-violet-700')}>
          {declined ? <Clock size={44} /> : <Check size={48} strokeWidth={2.5} />}
        </span>
        <h2 className="mt-6 text-[24px] font-extrabold">{declined ? 'Papa said “Not now”' : 'Invite sent to Papa'}</h2>
        <p className="mt-2 text-[15px] leading-snug text-zinc-600">
          {declined ? 'We won’t keep asking him. We’ll show the invite once more in 7 days.' : 'Waiting for Papa to accept on his phone…'}
        </p>
        {!declined && <span className="mt-5 h-7 w-7 animate-spin rounded-full border-[3px] border-violet-100 border-t-violet-600" />}
        <div className="mt-8 flex gap-2.5 rounded-2xl bg-amber-50 p-3.5 text-left text-[13.5px] leading-snug text-amber-950 ring-1 ring-amber-200">
          <Phone size={16} className="mt-0.5 shrink-0" />
          Tip: call Papa and tell him why. Parents say yes more often when they hear it from you first.
        </div>
      </div>
    </Screen>
  )
}

/* ───────────── Turn-off alert (G4) ───────────── */

function TurnOffAlert() {
  const { s, node } = useDemo()
  const now = useNow()
  const asked = node.variant === 'asked'
  return (
    <Screen id={'turnoff' + node.variant} className="bg-[#f6f6f8]">
      <div className="rounded-b-[26px] bg-gradient-to-br from-amber-500 to-orange-600 pb-5 text-white">
        <StatusBar tone="light" />
        <div className="px-5 pt-1">
          <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[12px] font-bold">SECURITY ALERT</span>
          <h2 className="mt-3 text-[23px] font-extrabold leading-tight">Papa asked to turn off Guardian Mode</h2>
          <div className="mt-3 text-[13px] text-white/85">Switches off in</div>
          <div className="text-[34px] font-extrabold tabular-nums leading-none">{hhmmss((s.turnOffAt ?? now) - now)}</div>
        </div>
      </div>
      <div className="flex-1 space-y-3 px-4 pt-4">
        <div className="flex gap-2.5 rounded-2xl bg-white p-3.5 text-[14.5px] leading-snug ring-1 ring-zinc-200/70">
          <ShieldAlert size={18} className="mt-0.5 shrink-0 text-amber-600" />
          If someone told him to do this on a call, it may be a scam. Papa is still protected until the timer ends.
        </div>
        <div className="flex gap-2.5 rounded-2xl bg-white p-3.5 text-[13.5px] leading-snug text-zinc-600 ring-1 ring-zinc-200/70">
          <Phone size={16} className="mt-0.5 shrink-0" /> Papa was on a call when he asked (14+ min).
        </div>
        {asked && (
          <div className="flex animate-fade-up items-center gap-2.5 rounded-2xl bg-violet-50 p-3.5 text-[14px] font-semibold text-violet-900 ring-1 ring-violet-200">
            <span className="h-6 w-6 animate-spin rounded-full border-[3px] border-violet-200 border-t-violet-700" />
            Request sent. Waiting for Papa to decide.
          </div>
        )}
      </div>
      <div className="space-y-2 bg-white px-4 pb-8 pt-3">
        <Btn ev="CALL_PAPA">
          <PhoneCall size={18} /> Call Papa
        </Btn>
        <Btn ev="KEEP_ON" variant="outline" disabled={asked}>
          <ShieldCheck size={18} /> Ask Papa to keep it on
        </Btn>
      </div>
    </Screen>
  )
}
