// Motion kit for the welcome page: easing curves, springs and the small pieces every scene is built from.
// Scenes size everything in container units (cqmin) so one choreography scales from a phone to a desktop stage.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'
import type { Bottle } from './data'

/** Exponential ease-out: fast start, long soft landing (entrances). */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const
/** Exponential ease-in (exits: things leave faster than they arrive). */
export const EASE_IN = [0.7, 0, 0.84, 0] as const
/** Quart in-out (camera moves). */
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const
/** Gravity: an object picking up speed as it falls. */
export const EASE_FALL = [0.55, 0, 1, 0.45] as const

export const SPRING = { type: 'spring', stiffness: 260, damping: 24, mass: 0.9 } as const
export const SPRING_SOFT = { type: 'spring', stiffness: 140, damping: 18, mass: 1 } as const
export const SPRING_POP = { type: 'spring', stiffness: 420, damping: 18, mass: 0.7 } as const

/** Advances through phases at the given times (seconds after mount). Reduced motion jumps to the last phase. */
export function usePhase(times: number[]) {
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState(reduced ? times.length : 0)
  useEffect(() => {
    if (reduced) return
    const ids = times.map((t, i) => setTimeout(() => setPhase(i + 1), t * 1000))
    return () => ids.forEach(clearTimeout)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return phase
}

/** The element's size in px, kept current (for SVG drawn in real coordinates). */
export function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, size] as const
}

/** A bottle photo, multiplied onto whatever light surface it sits on (the photos have white backgrounds). */
export function BottlePhoto({ p, className }: { p: Bottle; className?: string }) {
  const fallback = `/img/perfume/${p.id}`
  const [src, setSrc] = useState(p.image)
  return (
    <img
      src={src}
      alt=""
      draggable={false}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => src !== fallback && setSrc(fallback)}
      className={cn('pointer-events-none object-contain mix-blend-multiply select-none', className)}
    />
  )
}

/** A product card: the bottle on its warm mat, name and house underneath. */
export function BottleCard({ p, label = true, className }: { p: Bottle; label?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        'flex flex-col rounded-[3.4cqmin] bg-card p-[1.3cqmin] shadow-[0_1px_2px_rgb(40_24_12/0.08),0_18px_40px_-18px_rgb(40_24_12/0.45)] ring-1 ring-black/[0.04] dark:ring-white/[0.06]',
        className,
      )}
    >
      <div className="grid aspect-[4/5] place-items-center overflow-hidden rounded-[2.4cqmin] bg-mat">
        <BottlePhoto p={p} className="h-[88%] w-[88%]" />
      </div>
      {label && (
        <div className="px-[0.8cqmin] pt-[1.5cqmin] pb-[0.5cqmin] text-left">
          <div className="truncate text-[max(10px,3cqmin)] leading-tight font-semibold tracking-[-0.01em]">{p.name}</div>
          <div className="truncate text-[max(9px,2.4cqmin)] leading-tight text-muted-foreground">{p.brand}</div>
        </div>
      )}
    </div>
  )
}

/** A number that counts up once (mono, tabular). */
export function CountUp({ to, delay = 0, duration = 1.8, className }: { to: number; delay?: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()
  const fmt = (v: number) => Math.round(v).toLocaleString('en-US')
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced) {
      el.textContent = fmt(to)
      return
    }
    const c = animate(0, to, { duration, delay, ease: EASE_OUT, onUpdate: (v) => (el.textContent = fmt(v)) })
    return () => c.stop()
  }, [to]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {fmt(reduced ? to : 0)}
    </span>
  )
}

/** An avatar disc with the person's initial and, like the app, their #1 bottle in a small white disc. */
export function FaceDisc({ name, hue, top, size, ring = false }: { name: string; hue: number; top?: Bottle; size: number; ring?: boolean }) {
  const b = size * 0.42
  return (
    <span className="relative block" style={{ width: `${size}cqmin`, height: `${size}cqmin` }}>
      <span
        className={cn('grid size-full place-items-center rounded-full font-semibold text-white', ring && 'ring-[0.7cqmin] ring-background')}
        style={{ background: `oklch(0.66 0.1 ${hue})`, fontSize: `${size * 0.4}cqmin` }}
      >
        {name[0]}
      </span>
      {top && (
        <span
          className="absolute grid place-items-center overflow-hidden rounded-full bg-white/80 shadow-[0_1px_3px_rgb(0_0_0/0.2)] ring-[0.4cqmin] ring-background"
          style={{ width: `${b}cqmin`, height: `${b}cqmin`, left: `calc(50% - ${b / 2}cqmin)`, bottom: `-${b * 0.24}cqmin` }}
        >
          <BottlePhoto p={top} className="size-[78%]" />
        </span>
      )}
    </span>
  )
}
