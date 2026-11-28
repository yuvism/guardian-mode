import { createContext, useContext, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { BatteryFull, Phone, Signal, Wifi } from 'lucide-react'
import { mmss, useDemo, useHint, useNow } from '../demo/store'

/** Which phone a component is rendered in, so the status bar shows the right call. */
export const SideCtx = createContext<'parent' | 'guardian'>('parent')

export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

export function PhoneFrame({ children, active }: { children: ReactNode; active?: boolean }) {
  return (
    <div
      className={cn(
        'relative h-[760px] w-[360px] rounded-[58px] p-[3px] transition-shadow duration-500',
        'bg-gradient-to-b from-[#3a3946] via-[#1b1a22] to-[#2b2a35]',
        active
          ? 'shadow-[0_0_0_1px_rgba(167,139,250,0.35),0_30px_80px_-20px_rgba(124,58,237,0.55),0_0_120px_-30px_rgba(167,139,250,0.6)]'
          : 'shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_30px_80px_-30px_rgba(0,0,0,0.9)]',
      )}
    >
      {/* side buttons */}
      <span className="absolute -left-[3px] top-[150px] h-[34px] w-[4px] rounded-l bg-[#2b2a35]" />
      <span className="absolute -left-[3px] top-[200px] h-[56px] w-[4px] rounded-l bg-[#2b2a35]" />
      <span className="absolute -left-[3px] top-[266px] h-[56px] w-[4px] rounded-l bg-[#2b2a35]" />
      <span className="absolute -right-[3px] top-[220px] h-[86px] w-[4px] rounded-r bg-[#2b2a35]" />
      <div className="h-full w-full rounded-[55px] bg-black p-[10px]">
        <div className="relative isolate h-full w-full overflow-hidden rounded-[46px] bg-white text-zinc-900">
          <div className="pointer-events-none absolute left-1/2 top-[10px] z-[80] h-[30px] w-[100px] -translate-x-1/2 rounded-full bg-black" />
          {children}
          <div className="pointer-events-none absolute bottom-[7px] left-1/2 z-[80] h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-zinc-900/80 mix-blend-difference" />
        </div>
      </div>
    </div>
  )
}

export function StatusBar({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { s } = useDemo()
  const now = useNow()
  const time = new Date(now).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: false })
  const side = useContext(SideCtx)
  const onCall = s.callStart !== null && (side === 'parent' || s.callWith === 'riya')
  return (
    <div
      className={cn(
        'relative z-[70] flex h-[50px] shrink-0 items-center justify-between px-7 pt-1 text-[14.5px] font-semibold',
        tone === 'light' ? 'text-white' : 'text-zinc-900',
      )}
    >
      {onCall ? (
        <span className="-ml-2 flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-[12.5px] font-bold text-white tabular-nums">
          <Phone size={12} strokeWidth={3} />
          {mmss(now - s.callStart!)}
        </span>
      ) : (
        <span className="tabular-nums">{time}</span>
      )}
      <span className="flex items-center gap-1.5">
        <Signal size={15} strokeWidth={2.5} />
        <Wifi size={15} strokeWidth={2.5} />
        <BatteryFull size={20} strokeWidth={2} />
      </span>
    </div>
  )
}

type TapProps = ButtonHTMLAttributes<HTMLButtonElement> & { ev?: string; hintEv?: string }

/** A button that fires a demo event and pulses when it is the guided next step. */
export function Tap({ ev, hintEv, className, onClick, disabled, children, ...rest }: TapProps) {
  const { send } = useDemo()
  const hinted = useHint(hintEv ?? ev ?? '__none__')
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={(e) => {
        onClick?.(e)
        if (ev) send(ev)
      }}
      className={cn(
        'cursor-pointer select-none transition active:scale-[0.98] disabled:cursor-not-allowed',
        className,
        hinted && !disabled && 'hint',
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

export function PhoneToast({ text, tone = 'dark' }: { text: string; tone?: 'dark' | 'success' }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[56px] z-[75] flex justify-center px-4">
      <div
        className={cn(
          'animate-toast rounded-2xl px-4 py-3 text-[15px] font-semibold shadow-xl',
          tone === 'success' ? 'bg-emerald-600 text-white' : 'bg-zinc-900 text-white',
        )}
      >
        {text}
      </div>
    </div>
  )
}

export function Avatar({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cn('grid shrink-0 place-items-center rounded-full font-bold', className)}>{label}</div>
  )
}

export function Screen({ children, className, id }: { children: ReactNode; className?: string; id: string }) {
  return (
    <div key={id} className={cn('absolute inset-0 flex animate-screen-in flex-col', className)}>
      {children}
    </div>
  )
}
