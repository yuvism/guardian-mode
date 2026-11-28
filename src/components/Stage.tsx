import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ShieldCheck, UserRound, Volume2, VolumeX } from 'lucide-react'
import { useDemo } from '../demo/store'
import { GuardianApp } from './GuardianApp'
import { ParentApp } from './ParentApp'
import { PhoneFrame, cn } from './ui'

const PHONE_W = 360
const PHONE_H = 760
const GAP = 112
const LABEL_H = 58

export type Zoom = 'fit' | 1 | 1.25

export function useMedia(q: string) {
  const [m, setM] = useState(() => (typeof window !== 'undefined' ? window.matchMedia(q).matches : false))
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [q])
  return m
}

function Scaled({ scale, children }: { scale: number; children: React.ReactNode }) {
  return (
    <div style={{ width: PHONE_W * scale, height: PHONE_H * scale }} className="relative shrink-0">
      <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }} className="absolute left-0 top-0">
        {children}
      </div>
    </div>
  )
}

function PhoneLabel({ who, active }: { who: 'parent' | 'guardian'; active: boolean }) {
  const parent = who === 'parent'
  const { sound, setSound } = useDemo()
  return (
    <div className={cn('flex items-center gap-3 transition-opacity duration-300', active ? 'opacity-100' : 'opacity-70')}>
      <span
        className={cn(
          'grid h-9 w-9 place-items-center rounded-full text-[15px] font-bold text-white',
          parent ? 'bg-gradient-to-br from-violet-500 to-indigo-600' : 'bg-gradient-to-br from-pink-500 to-orange-500',
        )}
        aria-hidden="true"
      >
        R
      </span>
      <div className="leading-tight">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
          {parent ? <UserRound size={12} /> : <ShieldCheck size={12} />}
          {parent ? 'Protected user' : 'Guardian'}
        </div>
        <div className="text-[14.5px] font-semibold text-white">{parent ? 'Papa · Ramesh, 68 · Kanpur' : 'Riya, 27 · Bengaluru'}</div>
      </div>
      {!parent && (
        <button
          type="button"
          onClick={() => setSound(!sound)}
          aria-pressed={sound}
          title={sound ? 'Alert sound on' : 'Alert sound off'}
          className="ml-1 grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-white/10 text-[var(--text-muted)] transition hover:text-white"
        >
          {sound ? <Volume2 size={15} /> : <VolumeX size={15} />}
          <span className="sr-only">{sound ? 'Mute alert sound' : 'Turn on alert sound'}</span>
        </button>
      )}
    </div>
  )
}

function Link() {
  const { node } = useDemo()
  if (!node.link) return null
  const p2g = node.link === 'p2g'
  return (
    <div key={node.title} className="flex animate-fade-up flex-col items-center gap-2">
      <div className="relative h-[2px] w-[84px] overflow-hidden rounded-full bg-white/10">
        <span
          className={cn(
            'absolute inset-y-0 w-8 rounded-full bg-gradient-to-r from-transparent via-fuchsia-300 to-transparent',
            p2g ? 'animate-[slide_1.2s_linear_infinite]' : 'animate-[slideback_1.2s_linear_infinite]',
          )}
        />
      </div>
      <span className="flex items-center gap-1 rounded-full bg-fuchsia-400/15 px-2.5 py-1 text-[11px] font-bold text-fuchsia-100 ring-1 ring-fuchsia-300/30">
        {p2g ? (
          <>
            alert <ArrowRight size={12} />
          </>
        ) : (
          <>
            <ArrowLeft size={12} /> {node.parent === 'consent' ? 'invite' : node.parent === 'riyaCalling' ? 'call' : 'request'}
          </>
        )}
      </span>
    </div>
  )
}

export function ZoomToggle({ zoom, setZoom }: { zoom: Zoom; setZoom: (z: Zoom) => void }) {
  const opts: [Zoom, string][] = [
    ['fit', 'Fit'],
    [1, '100%'],
    [1.25, '125%'],
  ]
  return (
    <div className="flex rounded-full border border-white/10 bg-white/5 p-0.5 text-[12px] font-semibold" role="group" aria-label="Phone zoom">
      {opts.map(([z, label]) => (
        <button
          key={label}
          type="button"
          onClick={() => setZoom(z)}
          aria-pressed={zoom === z}
          className={cn('cursor-pointer rounded-full px-2.5 py-1 transition', zoom === z ? 'bg-white text-zinc-900' : 'text-[var(--text-muted)] hover:text-white')}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export function Stage({ zoom }: { zoom: Zoom }) {
  const { node } = useDemo()
  const ref = useRef<HTMLDivElement>(null)
  const narrow = useMedia('(max-width: 899px)')
  const [box, setBox] = useState({ w: 1000, h: 820 })
  const [mobileWho, setMobileWho] = useState<'parent' | 'guardian'>('parent')
  const touch = useRef<number | null>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [narrow])

  // On phones, follow the action.
  useEffect(() => {
    if (node.focus !== 'both') setMobileWho(node.focus)
  }, [node.focus, node.title])

  const fit = narrow
    ? Math.min(1, (box.w - 8) / PHONE_W)
    : Math.max(0.5, Math.min(1.15, (box.h - LABEL_H - 8) / PHONE_H, (box.w - 8) / (PHONE_W * 2 + GAP)))
  const scale = zoom === 'fit' ? fit : zoom

  const parentActive = node.focus !== 'guardian'
  const guardianActive = node.focus !== 'parent'

  if (narrow) {
    return (
      <div
        ref={ref}
        className="flex w-full flex-col items-center"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current === null) return
          const dx = e.changedTouches[0].clientX - touch.current
          touch.current = null
          if (Math.abs(dx) > 60) setMobileWho(dx < 0 ? 'guardian' : 'parent')
        }}
      >
        <div className="mb-4 flex rounded-full border border-white/10 bg-white/5 p-1 text-[13px] font-semibold" role="tablist" aria-label="Which phone">
          {(['parent', 'guardian'] as const).map((w) => (
            <button
              key={w}
              type="button"
              role="tab"
              aria-selected={mobileWho === w}
              onClick={() => setMobileWho(w)}
              className={cn('relative cursor-pointer rounded-full px-4 py-2 transition', mobileWho === w ? 'bg-white text-zinc-900' : 'text-zinc-300')}
            >
              {w === 'parent' ? 'Papa’s phone' : 'Riya’s phone'}
              {mobileWho !== w && node.focus === 'both' && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-fuchsia-400" />}
            </button>
          ))}
        </div>
        <div className="max-w-full overflow-x-auto">
          <Scaled scale={zoom === 'fit' ? fit : Math.min(scale, fit)}>
            <PhoneFrame active>{mobileWho === 'parent' ? <ParentApp /> : <GuardianApp />}</PhoneFrame>
          </Scaled>
        </div>
        <p className="mt-2 text-[12px] text-[var(--text-muted)]">Swipe to switch phones</p>
      </div>
    )
  }

  return (
    <div ref={ref} className={cn('relative flex h-full min-h-0 w-full', zoom === 'fit' ? 'items-center justify-center' : 'overflow-auto')}>
      <div className={cn('flex items-start', zoom !== 'fit' && 'm-auto p-2')} style={{ gap: GAP * Math.min(scale, 1) }}>
        <div className="flex flex-col gap-3">
          <PhoneLabel who="parent" active={parentActive} />
          <Scaled scale={scale}>
            <PhoneFrame active={parentActive && node.focus !== 'both'}>
              <ParentApp />
            </PhoneFrame>
          </Scaled>
        </div>
        <div className="flex flex-col gap-3">
          <PhoneLabel who="guardian" active={guardianActive} />
          <Scaled scale={scale}>
            <PhoneFrame active={guardianActive && node.focus !== 'both'}>
              <GuardianApp />
            </PhoneFrame>
          </Scaled>
        </div>
      </div>
      {zoom === 'fit' && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <Link />
        </div>
      )}
    </div>
  )
}
