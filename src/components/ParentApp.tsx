import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  BadgeCheck,
  Ban,
  Bell,
  Camera,
  Check,
  ChevronRight,
  Clock,
  Flag,
  History,
  Info,
  Landmark,
  Mic,
  MicOff,
  MonitorUp,
  Phone,
  PhoneCall,
  PhoneOff,
  QrCode,
  Send,
  Settings,
  ShieldAlert,
  ShieldCheck,
  ShieldOff,
  Smartphone,
  Store,
  Timer,
  TrendingUp,
  UserPlus,
  UserRound,
  Video,
  Volume2,
  X,
  Zap,
} from 'lucide-react'
import { assess, inr, type SignalId } from '../demo/engine'
import { fmt } from '../demo/i18n'
import { CALL_QUESTIONS, HOLD_MS, hhmmss, holdLeft, mmss, speak, useDemo, useHint, useNow } from '../demo/store'
import { Avatar, PhoneToast, Screen, StatusBar, Tap, cn } from './ui'

export function ParentApp() {
  const { node, s, t } = useDemo()
  const screen = node.parent
  const toastKey = node.parentToast as keyof typeof t | undefined
  return (
    <div lang={s.lang} className="absolute inset-0">
      {screen === 'home' && <Home key={node.scenario + screen} />}
      {screen === 'incoming' && <Incoming />}
      {screen === 'scamCall' && <ScamCall />}
      {screen === 'scan' && <Scan />}
      {screen === 'amount' && <Amount />}
      {screen === 'send' && <SendMoney />}
      {screen === 'checking' && <Checking />}
      {screen === 'check' && <GuardianCheck />}
      {screen === 'riyaCalling' && <RiyaCalling />}
      {screen === 'talking' && <Talking />}
      {screen === 'safe' && <Safe />}
      {screen === 'report' && <Report />}
      {screen === 'pin' && <Pin />}
      {screen === 'success' && <Success />}
      {screen === 'callCheck' && <CallCheck />}
      {screen === 'verdict' && <Verdict />}
      {screen === 'consent' && <Consent />}
      {screen === 'settings' && <SettingsScreen />}
      {screen === 'turnOffPending' && <TurnOffPending />}
      {screen === 'keepOnAsk' && <KeepOnAsk />}
      {screen === 'autoCancelled' && <AutoCancelled />}
      {screen === 'bankSteps' && <BankSteps />}
      {toastKey && <PhoneToast key={node.title} text={String(t[toastKey])} tone="success" />}
    </div>
  )
}

/* ───────────── shared bits ───────────── */

function LangToggle({ light = true }: { light?: boolean }) {
  const { s, setLang } = useDemo()
  return (
    <div
      className={cn(
        'flex rounded-full p-1 text-[15px] font-bold',
        light ? 'bg-white/15 ring-1 ring-white/25' : 'bg-zinc-100 ring-1 ring-zinc-200',
      )}
      role="group"
      aria-label="Language"
    >
      {(['en', 'hi'] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          className={cn(
            'h-9 min-w-11 cursor-pointer rounded-full px-3 transition',
            s.lang === l
              ? light
                ? 'bg-white text-violet-800'
                : 'bg-violet-700 text-white'
              : light
                ? 'text-white/85'
                : 'text-zinc-600',
          )}
          aria-pressed={s.lang === l}
        >
          {l === 'en' ? 'EN' : 'हिं'}
        </button>
      ))}
    </div>
  )
}

function BackHeader({ title, ev }: { title: string; ev?: string }) {
  return (
    <div className="flex items-center gap-2 px-3 pb-2">
      <Tap ev={ev} className="grid h-12 w-12 place-items-center rounded-full hover:bg-zinc-100" aria-label="Back">
        <ArrowLeft size={24} />
      </Tap>
      <h2 className="text-[21px] font-bold">{title}</h2>
    </div>
  )
}

function BigButton({
  ev,
  children,
  variant = 'primary',
  className,
  onClick,
  disabled,
}: {
  ev?: string
  children: React.ReactNode
  variant?: 'primary' | 'outline' | 'danger' | 'ghost' | 'success' | 'dangerGhost'
  className?: string
  onClick?: () => void
  disabled?: boolean
}) {
  const styles = {
    primary: 'bg-violet-700 text-white shadow-lg shadow-violet-700/25 hover:bg-violet-800',
    success: 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-700',
    danger: 'bg-red-600 text-white shadow-lg shadow-red-600/25 hover:bg-red-700',
    outline: 'bg-white text-zinc-900 ring-2 ring-zinc-200 hover:bg-zinc-50',
    ghost: 'text-zinc-700 hover:bg-zinc-100',
    dangerGhost: 'text-red-700 hover:bg-red-50',
  }[variant]
  return (
    <Tap
      ev={ev}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-2xl px-4 text-[19px] font-bold',
        styles,
        className,
      )}
    >
      {children}
    </Tap>
  )
}

function useMinutesOnCall() {
  const { s } = useDemo()
  const now = useNow()
  return s.callStart ? Math.max(1, Math.floor((now - s.callStart) / 60000)) : 0
}

/* ───────────── Home ───────────── */

function Home() {
  const { s, t } = useDemo()
  return (
    <Screen id="home" className="bg-[#f5f4fa]">
      <div className="rounded-b-[30px] bg-gradient-to-br from-[#6D28D9] to-[#7C3AED] pb-5 text-white">
        <StatusBar tone="light" />
        <div className="flex items-center justify-between gap-2 px-5 pt-1">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar label="R" className="h-11 w-11 bg-white/20 text-[19px] ring-2 ring-white/30" />
            <div className="min-w-0 leading-tight">
              <div className="text-[15px] font-medium text-white/80">{t.greeting.split(',')[0]} 🙏</div>
              <div className="truncate text-[21px] font-bold">{t.greeting.split(',')[1]?.trim()}</div>
            </div>
          </div>
          <LangToggle />
        </div>
        <div className="px-5 pt-4">
          {s.protectedOn ? (
            <Tap
              ev="SETTINGS"
              className="flex w-full items-center gap-2.5 rounded-2xl bg-emerald-400/20 px-4 py-3 text-left ring-1 ring-emerald-300/40"
            >
              <ShieldCheck size={24} className="shrink-0 text-emerald-300" />
              <span className="flex-1 text-[17px] font-semibold">{t.guardianBadge}</span>
              <Settings size={19} className="shrink-0 text-white/70" />
            </Tap>
          ) : (
            <div className="flex items-center gap-2.5 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/20">
              <ShieldOff size={22} className="text-white/70" />
              <span className="text-[17px] font-semibold text-white/85">{t.notProtected}</span>
            </div>
          )}
        </div>
      </div>

      <div className="no-scrollbar flex-1 space-y-3.5 overflow-y-auto px-4 pb-8 pt-4">
        <div className="grid grid-cols-2 gap-3">
          <Tile ev="SCAN" icon={<QrCode size={28} />} label={t.scanPay} />
          <Tile ev="SEND" icon={<Send size={26} />} label={t.sendMoney} />
          <Tile icon={<Zap size={26} />} label={t.payBills} />
          <Tile icon={<History size={26} />} label={t.history} />
        </div>

        <Tap
          ev="CALLCHECK"
          className="flex min-h-[80px] w-full items-center gap-3.5 rounded-3xl bg-gradient-to-r from-red-600 to-rose-600 p-4 text-left text-white shadow-lg shadow-red-600/25"
        >
          <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/15">
            <PhoneCall size={24} />
            {s.callStart && <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full bg-amber-300 ring-2 ring-red-600" />}
          </span>
          <span className="flex-1">
            <span className="block text-[20px] font-bold leading-tight">{t.callReal}</span>
            <span className="block text-[15px] text-red-100">{t.callRealSub}</span>
          </span>
          <ChevronRight size={24} />
        </Tap>

        <section className="rounded-3xl bg-white p-4 ring-1 ring-zinc-100">
          <h3 className="mb-2 text-[16px] font-bold text-zinc-500">{t.recent}</h3>
          <Row icon={<Store size={20} />} name={t.vegShop} when={t.today} amt="−₹200" />
          <Row icon={<Zap size={20} />} name={t.electricity} when={t.yesterday} amt="−₹1,240" />
          <Row icon={<Landmark size={20} />} name={t.pension} when="1 Nov" amt="+₹38,500" plus />
        </section>
      </div>
    </Screen>
  )
}

function Tile({ ev, icon, label }: { ev?: string; icon: React.ReactNode; label: string }) {
  return (
    <Tap
      ev={ev}
      className="flex min-h-[108px] flex-col items-start justify-between rounded-3xl bg-white p-4 text-left ring-1 ring-zinc-100 shadow-sm hover:ring-violet-200"
    >
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-700">{icon}</span>
      <span className="text-[18px] font-bold leading-tight text-zinc-900">{label}</span>
    </Tap>
  )
}

function Row({ icon, name, when, amt, plus }: { icon: React.ReactNode; name: string; when: string; amt: string; plus?: boolean }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-zinc-100 text-zinc-600">{icon}</span>
      <span className="flex-1">
        <span className="block text-[17px] font-semibold leading-tight">{name}</span>
        <span className="block text-[14px] text-zinc-500">{when}</span>
      </span>
      <span className={cn('text-[17px] font-bold tabular-nums', plus ? 'text-emerald-700' : 'text-zinc-900')}>{amt}</span>
    </div>
  )
}

/* ───────────── Calls ───────────── */

function Incoming() {
  const { t } = useDemo()
  return (
    <Screen id="incoming" className="bg-gradient-to-b from-[#1e293b] via-[#0f172a] to-black text-white">
      <StatusBar tone="light" />
      <div className="flex flex-1 flex-col items-center px-6 pt-10 text-center">
        <div className="flex items-center gap-2 text-[15px] font-medium text-white/70">
          <Video size={16} /> {t.videoCall}
        </div>
        <div className="relative mt-10">
          <span className="absolute inset-0 animate-ring rounded-full bg-sky-400/30" />
          <Avatar label="" className="relative h-32 w-32 bg-gradient-to-br from-sky-700 to-slate-700 ring-4 ring-white/10" />
          <ShieldAlert size={56} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white/90" />
        </div>
        <div className="mt-8 text-[28px] font-bold leading-tight">{t.scamCaller}</div>
        <div className="mt-2 text-[17px] text-white/70">+91 98XXX X2210</div>
        <div className="mt-3 rounded-full bg-amber-400/15 px-3 py-1 text-[14px] font-semibold text-amber-200 ring-1 ring-amber-300/30">
          {t.notInContacts}
        </div>
      </div>
      <div className="flex items-center justify-around px-10 pb-16">
        <div className="flex flex-col items-center gap-2">
          <span className="grid h-[74px] w-[74px] place-items-center rounded-full bg-red-600">
            <PhoneOff size={30} />
          </span>
          <span className="text-[15px] text-white/80">{t.decline}</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Tap ev="ACCEPT" className="grid h-[74px] w-[74px] place-items-center rounded-full bg-emerald-500" aria-label={t.answer}>
            <Video size={30} />
          </Tap>
          <span className="text-[15px] text-white/80">{t.answer}</span>
        </div>
      </div>
    </Screen>
  )
}

function ScamCall() {
  const { t, s } = useDemo()
  const now = useNow()
  return (
    <Screen id="scamCall" className="bg-black text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#334155,#0b1120_70%)]" />
      <div className="absolute inset-x-0 top-[120px] flex justify-center opacity-60">
        <UserRound size={210} strokeWidth={1} className="text-slate-400" />
      </div>
      <div className="relative z-10 flex h-full flex-col">
        <StatusBar tone="light" />
        <div className="flex items-start justify-between px-5 pt-2">
          <div>
            <div className="text-[19px] font-bold">{t.scamCaller}</div>
            <div className="flex items-center gap-1.5 text-[14px] text-white/70">
              <span className="h-2 w-2 rounded-full bg-red-500" /> {s.callStart ? mmss(now - s.callStart) : '00:00'}
            </div>
          </div>
          <div className="grid h-[92px] w-[70px] place-items-center rounded-xl bg-zinc-700 text-[12px] text-white/70 ring-1 ring-white/20">
            <UserRound size={30} />
          </div>
        </div>
        <div className="mt-auto space-y-2 px-4 pb-3">
          {t.scamLines.map((line, i) => (
            <div
              key={line}
              className="w-fit max-w-[92%] animate-fade-up rounded-2xl rounded-bl-md bg-black/60 px-3.5 py-2.5 text-[16px] leading-snug ring-1 ring-white/10 backdrop-blur"
              style={{ animationDelay: `${0.3 + i * 0.9}s` }}
            >
              {line}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-5 pb-4">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-white/15"><Mic size={22} /></span>
          <span className="grid h-14 w-14 place-items-center rounded-full bg-white/15"><Camera size={22} /></span>
          <span className="grid h-14 w-14 place-items-center rounded-full bg-red-600"><PhoneOff size={22} /></span>
        </div>
        <div className="px-4 pb-8">
          <Tap
            ev="OPEN_APP"
            className="flex w-full items-center gap-3 rounded-2xl bg-white px-4 py-3 text-left text-zinc-900"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-700 text-white"><QrCode size={22} /></span>
            <span className="flex-1">
              <span className="block text-[17px] font-bold">{t.openApp}</span>
              <span className="block text-[14px] text-zinc-500">{t.callContinues}</span>
            </span>
            <ChevronRight size={22} />
          </Tap>
        </div>
      </div>
    </Screen>
  )
}

function RiyaCalling() {
  const { t } = useDemo()
  return (
    <Screen id="riyaCalling" className="bg-gradient-to-b from-[#064e3b] via-[#022c22] to-black text-white">
      <StatusBar tone="light" />
      <div className="mx-4 mt-1 flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-[14px] text-white/80">
        <Phone size={14} /> {t.scamCaller} · {t.riyaCallingSub.toLowerCase()}
      </div>
      <div className="flex flex-1 flex-col items-center px-6 pt-12 text-center">
        <div className="relative">
          <span className="absolute inset-0 animate-ring rounded-full bg-emerald-400/30" />
          <Avatar label="R" className="relative h-32 w-32 bg-gradient-to-br from-pink-400 to-orange-300 text-[52px] text-white ring-4 ring-white/10" />
        </div>
        <div className="mt-8 text-[30px] font-bold">Riya</div>
        <div className="text-[17px] text-white/70">{t.riyaCallingTitle}</div>
      </div>
      <div className="flex items-center justify-around px-10 pb-16">
        <div className="flex flex-col items-center gap-2">
          <span className="grid h-[74px] w-[74px] place-items-center rounded-full bg-red-600"><PhoneOff size={30} /></span>
          <span className="text-[15px] text-white/80">{t.decline}</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Tap ev="ANSWER" className="grid h-[74px] w-[74px] place-items-center rounded-full bg-emerald-500" aria-label={t.answer}>
            <Phone size={30} />
          </Tap>
          <span className="text-[15px] text-white/80">{t.answer}</span>
        </div>
      </div>
    </Screen>
  )
}

function Talking() {
  const { t, s } = useDemo()
  const now = useNow()
  const lines =
    s.lang === 'hi'
      ? [
          { who: 'Riya', text: 'पापा, पुलिस कभी कॉल पर पैसे नहीं माँगती। यह धोखा है। उनका कॉल काट दीजिए।' },
          { who: 'Papa', text: 'ठीक है बेटा। मैं पैसे नहीं भेजूँगा।' },
        ]
      : [
          { who: 'Riya', text: 'Papa, police never ask for money on a call. It’s a scam. Please hang up on them.' },
          { who: 'Papa', text: 'Theek hai beta. I won’t send anything.' },
        ]
  return (
    <Screen id="talking" className="bg-gradient-to-b from-[#1f1147] to-black text-white">
      <StatusBar tone="light" />
      <div className="mx-4 mt-1 flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-[14px] text-white/75">
        <Phone size={14} /> {t.scamCaller} · on hold
      </div>
      <div className="flex flex-col items-center pt-8 text-center">
        <Avatar label="R" className="h-24 w-24 bg-gradient-to-br from-pink-400 to-orange-300 text-[40px] text-white" />
        <div className="mt-4 text-[24px] font-bold">{t.talkingWith}</div>
        <div className="text-[16px] tabular-nums text-white/70">{s.callStart ? mmss(now - s.callStart) : '00:00'}</div>
      </div>
      <div className="mt-auto space-y-2.5 px-4 pb-4">
        {lines.map((l, i) => (
          <div
            key={l.text}
            className={cn(
              'max-w-[88%] animate-fade-up rounded-2xl px-3.5 py-2.5 text-[16px] leading-snug',
              l.who === 'Riya' ? 'rounded-bl-md bg-white/12 ring-1 ring-white/15' : 'ml-auto rounded-br-md bg-violet-600',
            )}
            style={{ animationDelay: `${0.3 + i * 1.2}s` }}
          >
            <span className="mb-0.5 block text-[12px] font-bold uppercase tracking-wide opacity-70">{l.who}</span>
            {l.text}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-5 pb-12 pt-2">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-white/15"><MicOff size={22} /></span>
        <span className="grid h-14 w-14 place-items-center rounded-full bg-white/15"><Volume2 size={22} /></span>
        <span className="grid h-14 w-14 place-items-center rounded-full bg-red-600"><PhoneOff size={22} /></span>
      </div>
    </Screen>
  )
}

/* ───────────── Payments ───────────── */

function Scan() {
  const { t } = useDemo()
  return (
    <Screen id="scan" className="bg-black text-white">
      <StatusBar tone="light" />
      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="relative h-[220px] w-[220px]">
          {['left-0 top-0 border-l-4 border-t-4 rounded-tl-3xl', 'right-0 top-0 border-r-4 border-t-4 rounded-tr-3xl', 'left-0 bottom-0 border-l-4 border-b-4 rounded-bl-3xl', 'right-0 bottom-0 border-r-4 border-b-4 rounded-br-3xl'].map((c) => (
            <span key={c} className={cn('absolute h-12 w-12 border-white', c)} />
          ))}
          <div className="absolute inset-5 grid grid-cols-7 grid-rows-7 gap-1 rounded-lg bg-white p-2 opacity-90">
            {Array.from({ length: 49 }).map((_, i) => (
              <span key={i} className={cn('rounded-[2px]', (i * 7 + (i % 5)) % 3 === 0 || [0, 1, 7, 8, 5, 6, 12, 13, 35, 36, 42, 43].includes(i) ? 'bg-zinc-900' : 'bg-transparent')} />
            ))}
          </div>
          <span className="absolute inset-x-3 top-3 h-[3px] animate-scanline rounded-full bg-violet-400 shadow-[0_0_18px_4px_rgba(167,139,250,0.8)]" />
        </div>
        <div className="mt-10 text-[20px] font-semibold">{t.scanTitle}</div>
      </div>
    </Screen>
  )
}

function Amount() {
  const { t } = useDemo()
  return (
    <Screen id="amount" className="bg-white">
      <StatusBar />
      <BackHeader title={t.payTo} />
      <div className="flex flex-1 flex-col items-center px-5 pt-4 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-emerald-100 text-emerald-700"><Store size={36} /></span>
        <div className="mt-4 text-[22px] font-bold">{t.vegShop}</div>
        <div className="mt-1 flex items-center gap-1.5 text-[16px] font-semibold text-emerald-700">
          <BadgeCheck size={18} /> {t.verified}
        </div>
        <div className="mt-10 text-[58px] font-extrabold tracking-tight tabular-nums">₹200</div>
        <div className="mt-6 flex items-center gap-2 rounded-full bg-violet-50 px-3.5 py-2 text-[14px] font-semibold text-violet-800 ring-1 ring-violet-100">
          <ShieldCheck size={16} /> Guardian Mode on
        </div>
      </div>
      <div className="px-5 pb-10">
        <BigButton ev="PROCEED">{t.pay} ₹200</BigButton>
      </div>
    </Screen>
  )
}

function SendMoney() {
  const { t, s } = useDemo()
  const p = s.payment!
  return (
    <Screen id="send" className="bg-[#f5f4fa]">
      <div className="bg-white">
        <StatusBar />
        <BackHeader title={t.sendMoney} />
      </div>
      <div className="flex-1 space-y-3 px-4 pt-4">
        <div className="rounded-3xl bg-white p-4 ring-1 ring-zinc-100">
          <div className="text-[14px] font-semibold text-zinc-500">{t.to}</div>
          <div className="mt-2 flex items-center gap-3">
            <Avatar label="RS" className="h-14 w-14 bg-sky-100 text-[19px] text-sky-800" />
            <div className="flex-1">
              <div className="flex items-center gap-2 text-[20px] font-bold">
                {p.payeeName}
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[13px] font-bold text-amber-800">{t.newPayee}</span>
              </div>
              <div className="text-[15px] text-zinc-500">{p.payeeId}</div>
              <div className="text-[15px] text-zinc-500">{p.payeeSub}</div>
            </div>
          </div>
        </div>
        <div className="rounded-3xl bg-white p-4 ring-1 ring-zinc-100">
          <div className="text-[14px] font-semibold text-zinc-500">{t.amount}</div>
          <div className="mt-1 text-[46px] font-extrabold tracking-tight tabular-nums">{inr(p.amount)}</div>
          <div className="mt-2 border-t border-zinc-100 pt-3 text-[14px] font-semibold text-zinc-500">{t.note}</div>
          <div className="text-[17px]">{p.note}</div>
        </div>
        <div className="flex items-center gap-2 px-1 text-[15px] text-zinc-500">
          <Landmark size={16} /> Savings ••4821
        </div>
      </div>
      <div className="px-4 pb-10">
        <BigButton ev="PROCEED">{t.proceed}</BigButton>
      </div>
    </Screen>
  )
}

function Checking() {
  const { t } = useDemo()
  return (
    <Screen id="checking" className="bg-white">
      <StatusBar />
      <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <div className="relative grid h-28 w-28 place-items-center">
          <span className="absolute inset-0 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600" />
          <ShieldCheck size={46} className="text-violet-700" />
        </div>
        <div className="mt-8 text-[21px] font-bold">{t.checking}</div>
      </div>
    </Screen>
  )
}

const REASON_ICON: Record<SignalId, React.ReactNode> = {
  call: <PhoneCall size={20} />,
  newPayee: <UserPlus size={20} />,
  amount: <TrendingUp size={20} />,
  fri: <Flag size={20} />,
  screen: <MonitorUp size={20} />,
}

function useReasons() {
  const { s, t } = useDemo()
  const minutes = useMinutesOnCall()
  const p = s.payment
  if (!p) return []
  const v = assess(p)
  const text: Record<SignalId, string> = {
    call: fmt(t.r_call, { m: minutes || 21 }),
    newPayee: t.r_newPayee,
    amount: fmt(t.r_amount, { amt: inr(p.amount), x: Math.round(p.amount / p.usualAmount) }),
    fri: t.r_fri,
    screen: t.r_screen,
  }
  const order: SignalId[] = ['call', 'newPayee', 'amount', 'fri', 'screen']
  return order.filter((id) => v.signals.find((x) => x.id === id)?.fired).map((id) => ({ id, text: text[id] }))
}

function GuardianCheck() {
  const { t, s, node } = useDemo()
  const reasons = useReasons()
  const p = s.payment!
  const seen = node.variant === 'seen'
  return (
    <Screen id="check" className="bg-[#fffbeb]">
      <StatusBar />
      <div className="no-scrollbar flex-1 overflow-y-auto px-4 pb-3">
        <div className="flex items-start gap-3 pt-1">
          <div className="relative mt-1 grid h-14 w-14 shrink-0 place-items-center">
            <span className="absolute inset-0 animate-ring rounded-full bg-amber-400/40" />
            <span className="relative grid h-14 w-14 place-items-center rounded-full bg-amber-500 text-white">
              <ShieldAlert size={30} />
            </span>
          </div>
          <div>
            <h2 className="text-[22px] font-extrabold leading-[1.2] text-zinc-900">{t.checkTitle}</h2>
          </div>
        </div>
        <p className="mt-2 text-[17px] leading-snug text-zinc-700">{t.checkSub}</p>
        <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-[14.5px] font-semibold text-emerald-900">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
          </span>
          {seen ? t.riyaSeen : t.riyaNotified}
        </div>

        <div className="mt-3 flex items-center justify-between rounded-2xl bg-white px-4 py-3 ring-1 ring-amber-200">
          <div className="text-[15px] text-zinc-600">
            {p.payeeName} <span className="font-bold text-amber-700">· {t.newPayee}</span>
          </div>
          <div className="text-[19px] font-extrabold tabular-nums">{inr(p.amount)}</div>
        </div>

        <div className="mt-3 rounded-2xl bg-white p-3.5 ring-1 ring-amber-200">
          <div className="mb-1.5 flex items-center justify-between">
            <h3 className="text-[15px] font-bold uppercase tracking-wide text-amber-800">{t.reasonsTitle}</h3>
            <button
              type="button"
              onClick={() => speak([t.checkTitle, ...reasons.map((r) => r.text), t.r_otherApp, t.fact].join('. '), s.lang)}
              className="flex cursor-pointer items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[14px] font-bold text-amber-900"
            >
              <Volume2 size={15} /> {t.listen}
            </button>
          </div>
          <ul className="space-y-2">
            {reasons.map((r, i) => (
              <li key={r.id} className="flex animate-fade-up items-center gap-3" style={{ animationDelay: `${i * 0.12}s` }}>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-amber-100 text-amber-800">
                  {REASON_ICON[r.id]}
                </span>
                <span className="text-[17px] font-semibold leading-snug text-zinc-900">{r.text}</span>
              </li>
            ))}
            <li className="flex animate-fade-up items-center gap-3 border-t border-amber-100 pt-2" style={{ animationDelay: `${reasons.length * 0.12}s` }}>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-red-100 text-red-700">
                <Smartphone size={20} />
              </span>
              <span className="text-[17px] font-bold leading-snug text-red-800">{t.r_otherApp}</span>
            </li>
          </ul>
        </div>

        <div className="mt-3 flex gap-3 rounded-2xl bg-sky-50 p-3.5 ring-1 ring-sky-200">
          <Info size={22} className="mt-0.5 shrink-0 text-sky-700" />
          <p className="text-[16px] leading-snug text-sky-950">
            <b>{t.factTitle}: </b>
            {t.fact}
          </p>
        </div>
      </div>

      <div className="space-y-2 border-t border-amber-200/70 bg-[#fffbeb] px-4 pb-7 pt-3">
        <BigButton ev="CALL_RIYA">
          <PhoneCall size={22} /> {t.callRiya}
        </BigButton>
        {s.waiting ? (
          <>
            <WaitingCard />
            <BigButton ev="CANCEL" variant="dangerGhost" className="min-h-[48px]">
              <X size={21} /> {t.cancelPay}
            </BigButton>
          </>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <BigButton ev="WAIT" variant="outline" className="flex-col gap-0.5 px-2 text-[16.5px] leading-tight">
              <span>{t.waitRiya}</span>
              <HoldClock className="text-[13px] font-semibold tabular-nums text-zinc-500" />
            </BigButton>
            <BigButton ev="CANCEL" variant="outline" className="px-2 text-[16.5px] leading-tight text-red-700 ring-red-200">
              {t.cancelPay}
            </BigButton>
          </div>
        )}
      </div>
    </Screen>
  )
}

function HoldClock({ className }: { className?: string }) {
  const { s } = useDemo()
  const now = useNow(250)
  const left = holdLeft(s, now)
  return (
    <span className={className}>
      {mmss(left ?? HOLD_MS)}
      {s.holdSpeed > 1 && <span className="ml-1 rounded bg-violet-100 px-1 text-[11px] font-bold text-violet-800">×60</span>}
    </span>
  )
}

function WaitingCard() {
  const { t } = useDemo()
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-2.5 ring-2 ring-violet-200">
      <Timer size={24} className="shrink-0 text-violet-700" />
      <div className="flex-1">
        <div className="text-[17px] font-bold">
          {t.waitingTitle} · <HoldClock className="tabular-nums" />
        </div>
        <div className="text-[13.5px] leading-snug text-zinc-600">{t.waitingSub}</div>
      </div>
    </div>
  )
}

function Safe() {
  const { t, s, node, blockNumber } = useDemo()
  const p = s.payment!
  return (
    <Screen id="safe" className="bg-gradient-to-b from-emerald-50 to-white">
      <StatusBar />
      <div className="flex flex-1 flex-col items-center px-6 pt-8 text-center">
        <div className="relative grid h-28 w-28 animate-pop place-items-center">
          <span className="absolute inset-0 animate-ring rounded-full bg-emerald-400/40" />
          <span className="relative grid h-28 w-28 place-items-center rounded-full bg-emerald-600 text-white">
            <ShieldCheck size={56} />
          </span>
        </div>
        <h2 className="mt-7 text-[32px] font-extrabold">{t.safeTitle}</h2>
        <p className="mt-2 text-[20px] font-semibold text-emerald-800">{fmt(t.safeSub, { amt: inr(p.amount) })}</p>
        <p className="mt-3 text-[17px] leading-snug text-zinc-600">{node.variant === 'self' ? t.selfCancel : t.blockedBy}</p>
        <p className="mt-3 text-[15px] font-semibold leading-snug text-emerald-900 underline decoration-emerald-400 underline-offset-2">{t.stopSwitch}</p>
        <div className="mt-6 w-full rounded-2xl bg-white p-4 text-left ring-1 ring-emerald-100">
          <div className="flex items-center justify-between text-[16px]">
            <span className="text-zinc-500">{t.to}</span>
            <span className="font-semibold">{p.payeeName}</span>
          </div>
          <div className="mt-1 flex items-center justify-between text-[16px]">
            <span className="text-zinc-500">UPI ID</span>
            <span className="font-semibold">{p.payeeId}</span>
          </div>
        </div>
      </div>
      <div className="space-y-2.5 px-5 pb-10">
        <BigButton ev="REPORT">
          <Flag size={21} /> {t.report}
        </BigButton>
        <BigButton variant="outline" onClick={blockNumber} disabled={s.numberBlocked}>
          {s.numberBlocked ? <><Check size={21} className="text-emerald-600" /> {t.numberBlocked}</> : <><Ban size={21} /> {t.blockNumber}</>}
        </BigButton>
      </div>
    </Screen>
  )
}

function Report() {
  const { t } = useDemo()
  const rows: [string, string][] = [
    ['Type', 'Impersonation call · “digital arrest”'],
    ['Caller', '+91 98XXX X2210 (video call)'],
    ['Payee UPI ID', 'rsharma.verify@pay'],
    ['Amount asked', '₹98,000 · not sent'],
    ['Time', 'Today · Guardian Check'],
  ]
  return (
    <Screen id="report" className="bg-[#f5f4fa]">
      <div className="bg-white">
        <StatusBar />
        <BackHeader title={t.reportTitle} />
      </div>
      <div className="flex-1 px-4 pt-4">
        <p className="mb-3 text-[17px] text-zinc-600">{t.reportSub}</p>
        <div className="divide-y divide-zinc-100 rounded-3xl bg-white px-4 ring-1 ring-zinc-100">
          {rows.map(([k, v]) => (
            <div key={k} className="py-3">
              <div className="text-[13.5px] font-semibold uppercase tracking-wide text-zinc-500">{k}</div>
              <div className="text-[17px] font-semibold">{v}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-2.5 px-4 pb-10 pt-3">
        <BigButton ev="DONE">
          <Phone size={21} /> {t.callNow}
        </BigButton>
        <BigButton ev="DONE" variant="outline">
          {t.fileOnline}
        </BigButton>
      </div>
    </Screen>
  )
}

function Pin() {
  const { t, s, node, send } = useDemo()
  const [pin, setPin] = useState('')
  const [state, setState] = useState<'entry' | 'wrong' | 'ok'>('entry')
  const hinted = useHint('PIN_DONE')
  const p = s.payment!
  useEffect(() => {
    if (pin.length < 6) return
    if (pin === '000000') {
      setState('wrong')
      const id = window.setTimeout(() => {
        setPin('')
        setState('entry')
      }, 900)
      return () => window.clearTimeout(id)
    }
    setState('ok')
    const id = window.setTimeout(() => send('PIN_DONE'), 550)
    return () => window.clearTimeout(id)
  }, [pin, send])
  const press = (k: string) => {
    if (state !== 'entry') return
    setPin((v) => (k === '⌫' ? v.slice(0, -1) : v.length < 6 ? v + k : v))
  }
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫']
  return (
    <Screen id="pin" className="bg-white">
      <StatusBar />
      <div className="flex items-center justify-between bg-zinc-50 px-5 py-3 text-[15px]">
        <span className="font-semibold">Your Bank ••4821</span>
        <span className="font-bold tabular-nums">{inr(p.amount)}</span>
      </div>
      {node.variant === 'approved' && (
        <div className="mx-4 mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-[15px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
          <ShieldCheck size={18} /> {t.pinApproved}
        </div>
      )}
      <div className="flex flex-col items-center pt-7">
        <div className="text-[15px] text-zinc-500">
          {t.to} {p.kind === 'P2M' ? t.vegShop : p.payeeName}
        </div>
        <div className="mt-2 text-[22px] font-bold">{t.pinTitle}</div>
        <div className={cn('mt-6 flex h-6 items-center gap-3.5', state === 'wrong' && 'animate-shake')} aria-live="polite">
          {state === 'ok' ? (
            <span className="grid h-9 w-9 animate-pop place-items-center rounded-full bg-emerald-600 text-white">
              <Check size={22} strokeWidth={3} />
            </span>
          ) : (
            [0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className={cn('h-4 w-4 rounded-full transition', state === 'wrong' ? 'bg-red-500' : i < pin.length ? 'bg-zinc-900' : 'bg-zinc-200')}
              />
            ))
          )}
        </div>
        <div className={cn('mt-3 h-5 text-[15px] font-semibold', state === 'wrong' ? 'text-red-600' : 'text-zinc-400')}>
          {state === 'wrong' ? t.pinWrong : t.pinDemo}
        </div>
      </div>
      <div className={cn('mx-auto mt-auto grid w-full grid-cols-3 gap-y-1 px-6 pb-10', hinted && 'hint rounded-2xl')}>
        {keys.map((k, i) =>
          k === '' ? (
            <span key={i} />
          ) : (
            <button
              key={i}
              type="button"
              aria-label={k === '⌫' ? 'Delete' : k}
              onClick={() => press(k)}
              className="h-[62px] cursor-pointer rounded-2xl text-[26px] font-semibold transition hover:bg-zinc-100 active:scale-[0.96] active:bg-zinc-200"
            >
              {k}
            </button>
          ),
        )}
      </div>
    </Screen>
  )
}

function Success() {
  const { t, s, node } = useDemo()
  const p = s.payment!
  return (
    <Screen id="success" className="bg-gradient-to-b from-emerald-600 to-emerald-700 text-white">
      <StatusBar tone="light" />
      <div className="flex flex-1 flex-col items-center px-6 pt-14 text-center">
        <span className="grid h-28 w-28 animate-pop place-items-center rounded-full bg-white text-emerald-600">
          <Check size={64} strokeWidth={3} />
        </span>
        <h2 className="mt-7 text-[28px] font-extrabold">{t.success}</h2>
        <div className="mt-3 text-[50px] font-extrabold tabular-nums">{inr(p.amount)}</div>
        <div className="mt-1 text-[18px] text-emerald-50">
          {t.to} {p.kind === 'P2M' ? t.vegShop : p.payeeName}
        </div>
        <div className="mt-8 flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[15px] font-semibold ring-1 ring-white/25">
          <ShieldCheck size={17} />
          {node.variant === 'approved' ? t.pinApproved : t.noCheck}
        </div>
      </div>
      <div className="px-5 pb-10">
        <BigButton ev="DONE" variant="outline" className="text-emerald-800 ring-0">
          {t.done}
        </BigButton>
      </div>
    </Screen>
  )
}

/* ───────────── Is this call real? ───────────── */

function CallCheck() {
  const { t, s } = useDemo()
  const i = Math.min(CALL_QUESTIONS - 1, s.answers.length)
  return (
    <Screen id="callCheck" className="bg-white">
      <StatusBar />
      <BackHeader title={t.callReal} />
      <div className="px-5">
        <div className="flex gap-1.5">
          {Array.from({ length: CALL_QUESTIONS }, (_, k) => k).map((k) => (
            <span key={k} className={cn('h-2 flex-1 rounded-full', k <= i ? 'bg-red-600' : 'bg-zinc-200')} />
          ))}
        </div>
        <div className="mt-3 text-[15px] font-semibold text-zinc-500">{fmt(t.qOf, { n: i + 1 })}</div>
      </div>
      <div key={i} className="flex flex-1 animate-fade-up flex-col px-5 pt-6">
        <h2 className="text-[27px] font-extrabold leading-[1.25]">{t.q[i]}</h2>
      </div>
      <div className="grid grid-cols-2 gap-3 px-5 pb-10">
        <Tap ev="ANSWER_YES" className="min-h-[96px] rounded-3xl bg-red-600 text-[26px] font-extrabold text-white shadow-lg shadow-red-600/25">
          {t.yes}
        </Tap>
        <Tap ev="ANSWER_NO" className="min-h-[96px] rounded-3xl bg-zinc-100 text-[26px] font-extrabold text-zinc-800 ring-1 ring-zinc-200">
          {t.no}
        </Tap>
      </div>
    </Screen>
  )
}

function Verdict() {
  const { t, s } = useDemo()
  const yes = s.answers.filter(Boolean).length
  const level = yes >= 2 ? 'scam' : yes === 1 ? 'maybe' : 'ok'
  const cfg = {
    scam: { bg: 'from-red-600 to-rose-700', icon: <ShieldAlert size={60} />, text: t.verdictScam },
    maybe: { bg: 'from-amber-500 to-orange-600', icon: <ShieldAlert size={60} />, text: t.verdictMaybe },
    ok: { bg: 'from-emerald-600 to-emerald-700', icon: <ShieldCheck size={60} />, text: t.verdictOk },
  }[level]
  return (
    <Screen id="verdict" className={cn('bg-gradient-to-b text-white', cfg.bg)}>
      <StatusBar tone="light" />
      <div className="flex flex-1 flex-col items-center px-6 pt-12 text-center">
        <span className="grid h-28 w-28 animate-pop place-items-center rounded-full bg-white/15 ring-4 ring-white/20">{cfg.icon}</span>
        <div className="mt-5 text-[15px] font-bold uppercase tracking-wider text-white/80">{yes} / {CALL_QUESTIONS}</div>
        <h2 className="mt-2 text-[30px] font-extrabold leading-[1.2]">{cfg.text}</h2>
        <div className="mt-6 flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[16px] font-semibold ring-1 ring-white/25">
          <Bell size={17} /> {t.verdictTold}
        </div>
      </div>
      <div className="space-y-2.5 px-5 pb-10">
        <BigButton ev="HANG_UP" variant="outline" className="text-red-700 ring-0">
          <PhoneOff size={22} /> {t.hangUp}
        </BigButton>
        <BigButton ev="CALL_RIYA" className="bg-white/15 shadow-none ring-1 ring-white/30 hover:bg-white/25">
          <PhoneCall size={22} /> {t.callRiya}
        </BigButton>
      </div>
    </Screen>
  )
}

/* ───────────── Setup & controls ───────────── */

function Consent() {
  const { t } = useDemo()
  return (
    <Screen id="consent" className="bg-white">
      <StatusBar />
      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-3">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-violet-100 px-3 py-1 text-[14px] font-bold text-violet-800">{t.consentFrom}</span>
          <LangToggle light={false} />
        </div>
        <div className="mt-3 flex items-center gap-3">
          <div className="relative">
            <Avatar label="R" className="h-14 w-14 bg-gradient-to-br from-pink-400 to-orange-300 text-[28px] text-white" />
            <span className="absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full bg-violet-700 text-white ring-2 ring-white">
              <ShieldCheck size={15} />
            </span>
          </div>
          <h2 className="text-[22px] font-extrabold leading-[1.2]">{t.consentTitle}</h2>
        </div>
        <p className="mt-2.5 text-[17.5px] leading-snug text-zinc-700">{t.consentLead}</p>
        <div className="mt-3 rounded-2xl bg-emerald-50 px-3.5 py-2.5 ring-1 ring-emerald-100">
          <div className="mb-1.5 text-[15px] font-bold uppercase tracking-wide text-emerald-800">{t.consentCan}</div>
          {[t.can1, t.can2].map((x) => (
            <div key={x} className="flex items-start gap-2.5 py-0.5 text-[16.5px] font-semibold leading-snug">
              <Check size={20} className="mt-0.5 shrink-0 text-emerald-700" /> {x}
            </div>
          ))}
        </div>
        <div className="mt-2.5 rounded-2xl bg-zinc-50 px-3.5 py-2.5 ring-1 ring-zinc-200">
          <div className="mb-1.5 text-[15px] font-bold uppercase tracking-wide text-zinc-600">{t.consentCannot}</div>
          {[t.cannot1, t.cannot2, t.cannot3].map((x) => (
            <div key={x} className="flex items-start gap-2.5 py-0.5 text-[16.5px] font-semibold leading-snug">
              <X size={20} className="mt-0.5 shrink-0 text-red-600" /> {x}
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-[15px] leading-snug text-zinc-500">{t.consentFoot}</p>
      </div>
      <div className="space-y-1 px-5 pb-8 pt-2">
        <BigButton ev="ACCEPT">{t.accept}</BigButton>
        <BigButton ev="NOT_NOW" variant="ghost" className="min-h-[48px]">
          {t.notNow}
        </BigButton>
      </div>
    </Screen>
  )
}

function SettingsScreen() {
  const { t } = useDemo()
  return (
    <Screen id="settings" className="bg-[#f5f4fa]">
      <div className="bg-white">
        <StatusBar />
        <BackHeader title={t.settings} ev="BACK" />
      </div>
      <div className="flex-1 space-y-3 px-4 pt-4">
        <div className="rounded-3xl bg-white p-4 ring-1 ring-zinc-100">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700"><ShieldCheck size={26} /></span>
            <div>
              <div className="text-[20px] font-bold">{t.gmCard}</div>
              <div className="text-[16px] font-semibold text-emerald-700">{t.gmOn}</div>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <BigButton ev="TURN_OFF" variant="outline" className="text-red-700 ring-red-200">
              <ShieldOff size={21} /> {t.turnOff}
            </BigButton>
            <BigButton variant="ghost" className="min-h-[50px] text-[17px]">
              {t.removeGuardian}
            </BigButton>
          </div>
        </div>
        <div className="flex gap-3 rounded-2xl bg-sky-50 p-3.5 text-[16px] leading-snug text-sky-950 ring-1 ring-sky-200">
          <Clock size={20} className="mt-0.5 shrink-0 text-sky-700" />
          {t.delayNote}
        </div>
      </div>
    </Screen>
  )
}

function TurnOffPending() {
  const { t, s } = useDemo()
  const now = useNow()
  return (
    <Screen id="turnOffPending" className="bg-[#fffbeb]">
      <StatusBar />
      <div className="flex flex-1 flex-col items-center px-6 pt-10 text-center">
        <span className="grid h-24 w-24 animate-pop place-items-center rounded-full bg-amber-500 text-white">
          <Clock size={48} />
        </span>
        <h2 className="mt-6 text-[26px] font-extrabold leading-[1.2]">{t.turnOffTitle}</h2>
        <div className="mt-5 rounded-2xl bg-white px-5 py-3 ring-1 ring-amber-200">
          <div className="text-[14px] font-semibold text-zinc-500">{t.turnOffIn}</div>
          <div className="text-[34px] font-extrabold tabular-nums">{hhmmss((s.turnOffAt ?? now) - now)}</div>
        </div>
        <p className="mt-5 text-[18px] leading-snug text-zinc-700">{t.turnOffSub}</p>
        <p className="mt-3 text-[16px] font-semibold text-amber-900">{t.turnOffGuardian}</p>
      </div>
      <div className="px-5 pb-10">
        <BigButton ev="DONE" variant="outline">{t.done}</BigButton>
      </div>
    </Screen>
  )
}

function KeepOnAsk() {
  const { t } = useDemo()
  return (
    <Screen id="keepOnAsk" className="bg-white">
      <StatusBar />
      <div className="flex flex-1 flex-col px-5 pt-8">
        <div className="flex items-end gap-2">
          <Avatar label="R" className="h-12 w-12 bg-gradient-to-br from-pink-400 to-orange-300 text-[20px] text-white" />
          <div className="animate-fade-up rounded-3xl rounded-bl-md bg-violet-50 px-4 py-3 text-[18px] leading-snug ring-1 ring-violet-100">
            Papa, please keep it on. Can we talk first? 🙏
            <div className="mt-1 text-[13px] font-semibold text-violet-700">Riya</div>
          </div>
        </div>
        <h2 className="mt-8 text-[26px] font-extrabold leading-[1.2]">{t.keepOnTitle}</h2>
        <p className="mt-2 text-[18px] leading-snug text-zinc-600">{t.keepOnSub}</p>
      </div>
      <div className="space-y-2.5 px-5 pb-10">
        <BigButton ev="KEEP" variant="success">
          <ShieldCheck size={22} /> {t.keep}
        </BigButton>
        <BigButton ev="CONTINUE" variant="ghost" className="min-h-[50px]">
          {t.continueOff}
        </BigButton>
      </div>
    </Screen>
  )
}

function AutoCancelled() {
  const { t, s } = useDemo()
  const p = s.payment!
  return (
    <Screen id="autoCancelled" className="bg-gradient-to-b from-slate-100 to-white">
      <StatusBar />
      <div className="flex flex-1 flex-col items-center px-6 pt-12 text-center">
        <span className="grid h-28 w-28 animate-pop place-items-center rounded-full bg-slate-700 text-white">
          <Timer size={54} />
        </span>
        <h2 className="mt-7 text-[27px] font-extrabold leading-[1.2]">{t.autoCancelTitle}</h2>
        <p className="mt-3 text-[18px] leading-snug text-zinc-600">{fmt(t.autoCancelSub, { amt: inr(p.amount) })}</p>
      </div>
      <div className="space-y-2.5 px-5 pb-10">
        <BigButton ev="REPORT">
          <Flag size={21} /> {t.report}
        </BigButton>
        <BigButton ev="DONE" variant="outline">{t.done}</BigButton>
      </div>
    </Screen>
  )
}

function BankSteps() {
  const { t } = useDemo()
  const items = [
    { icon: <Landmark size={22} />, title: t.bank1t, sub: t.bank1s },
    { icon: <Timer size={22} />, title: t.bank2t, sub: t.bank2s },
  ]
  return (
    <Screen id="bankSteps" className="bg-[#f5f4fa]">
      <div className="bg-white">
        <StatusBar />
      </div>
      <div className="flex-1 px-5 pt-5">
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-[14px] font-bold text-emerald-800">{t.toastGuardian}</span>
        <h2 className="mt-4 text-[24px] font-extrabold leading-[1.2]">{t.bankTitle}</h2>
        <p className="mt-2 text-[17px] leading-snug text-zinc-600">{t.bankSub}</p>
        <div className="mt-4 space-y-3">
          {items.map((it) => (
            <div key={it.title} className="rounded-2xl bg-white p-4 ring-1 ring-zinc-200">
              <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-700">{it.icon}</span>
                <div>
                  <div className="text-[18px] font-bold leading-snug">{it.title}</div>
                  <div className="mt-0.5 text-[15.5px] leading-snug text-zinc-600">{it.sub}</div>
                  <div className="mt-2 text-[15px] font-bold text-violet-700">{t.bankOpen} →</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="px-5 pb-10">
        <BigButton ev="DONE">{t.done}</BigButton>
      </div>
    </Screen>
  )
}
