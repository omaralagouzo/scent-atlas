// Track your wears: a square tile on the home page that opens a search sheet. Each result row has a spray counter,
// a "layer" plus that pairs two bottles worn together, and a check that logs it; the sheet stays open to log more.
// Today's log sits at the top of the sheet, each entry with its own undo.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, Layers, Loader2, Minus, Plus, Search, Sparkles, Undo2, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { toast } from 'sonner'
import { api, errorText } from '@/lib/api'
import { requireAuth, useSession } from '@/lib/store'
import { cn } from '@/lib/utils'
import type { Perfume } from '@/lib/types'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { BottleThumb } from '@/components/media'

export interface WearRow {
  id: number
  day: string
  sprays: number
  layer_group: number | null
  perfume: Pick<Perfume, 'id' | 'name' | 'brand' | 'image' | 'accords'>
}
export interface WearSummary {
  today: WearRow[]
  week: number
  streak: number
  days_worn_week: number
  top: WearRow['perfume'] | null
  top_count: number
}
type Bottle = Pick<Perfume, 'id' | 'name' | 'brand' | 'image'> & { year?: number | null }

export const todayKey = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// ---- the API, with an undo toast after every log
export async function logWear(items: { p: Bottle; sprays: number }[], layered: boolean, onChange: (s: WearSummary) => void) {
  if (!(await requireAuth('Sign in to keep a log of what you wear.'))) return null
  try {
    const r = await api.post<WearSummary & { created: WearRow[] }>('/api/me/wears', {
      items: items.map((x) => ({ perfume_id: x.p.id, sprays: x.sprays })),
      layered,
      day: todayKey(),
    })
    onChange(r)
    const names = items.map((x) => x.p.name).join(' + ')
    toast(layered ? `Logged ${names}, layered` : `Logged ${names} · ${items[0].sprays} ${items[0].sprays === 1 ? 'spray' : 'sprays'}`, {
      action: {
        label: 'Undo',
        onClick: async () => {
          let last: WearSummary | null = null
          for (const w of r.created) last = await api.del<WearSummary>(`/api/me/wears/${w.id}?day=${todayKey()}`).catch(() => last)
          if (last) onChange(last)
        },
      },
    })
    return r
  } catch (e) {
    toast(errorText(e, 'Could not log that. Please try again.'))
    return null
  }
}

async function undoWear(id: number, onChange: (s: WearSummary) => void) {
  try {
    onChange(await api.del<WearSummary>(`/api/me/wears/${id}?day=${todayKey()}`))
  } catch (e) {
    toast(errorText(e))
  }
}

/** Today's wears grouped: a layered pair is one entry. */
function groups(rows: WearRow[]): WearRow[][] {
  const out: WearRow[][] = []
  const by = new Map<number, WearRow[]>()
  for (const w of [...rows].sort((a, b) => a.id - b.id)) {
    if (w.layer_group == null) out.push([w])
    else {
      const g = by.get(w.layer_group)
      if (g) g.push(w)
      else {
        const ng = [w]
        by.set(w.layer_group, ng)
        out.push(ng)
      }
    }
  }
  return out
}

// ---------------------------------------------------------------- the tile
export function WearTile({ wears, onOpen, className }: { wears: WearSummary | null | undefined; onOpen: () => void; className?: string }) {
  const { user } = useSession()
  const today = wears?.today || []
  const g = groups(today)
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        'group relative flex aspect-square min-w-0 flex-col overflow-hidden rounded-[22px] border bg-card p-3.5 text-left transition-shadow hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none sm:p-4',
        className,
      )}
      aria-label={today.length ? `Today's wears: ${today.map((w) => w.perfume.name).join(', ')}. Log another` : 'Log what you are wearing'}
    >
      <span className="flex items-center justify-between text-[12px] font-medium text-muted-foreground">
        Worn today
        <span className="grid size-7 place-items-center rounded-full bg-foreground text-background transition-transform group-hover:scale-105 group-active:scale-95">
          <Plus className="size-4" />
        </span>
      </span>
      {today.length ? (
        <>
          <span className="mt-auto flex items-end">
            {g.slice(0, 3).map((grp, k) => (
              <span key={grp[0].id} className={cn('flex items-center', k > 0 && '-ml-3')} style={{ zIndex: 3 - k }}>
                {grp.map((w, j) => (
                  <BottleThumb key={w.id} p={w.perfume} size={k === 0 ? 58 : 46} className={cn('rounded-[14px] ring-2 ring-card', j > 0 && '-ml-4')} />
                ))}
              </span>
            ))}
          </span>
          <span className="mt-2 line-clamp-1 text-[15px] leading-tight font-semibold tracking-[-0.015em]">{g[g.length - 1].map((w) => w.perfume.name).join(' + ')}</span>
          <span className="text-[11.5px] text-muted-foreground">
            <span className="font-mono">{today.length}</span> today
            {wears && wears.streak > 1 && (
              <>
                {' '}
                · <span className="font-mono">{wears.streak}</span>-day streak
              </>
            )}
          </span>
        </>
      ) : (
        <>
          <span className="mt-auto grid size-12 place-items-center rounded-2xl bg-muted text-muted-foreground">
            <Search className="size-5" />
          </span>
          <span className="mt-2.5 text-[15px] leading-tight font-semibold tracking-[-0.015em]">{user ? 'What are you wearing?' : 'Track your wears'}</span>
          <span className="text-[11.5px] leading-snug text-muted-foreground">
            {wears && wears.week ? (
              <>
                <span className="font-mono">{wears.week}</span> this week
              </>
            ) : (
              'Sprays, layers, streaks'
            )}
          </span>
        </>
      )}
    </button>
  )
}

// ---------------------------------------------------------------- one result row
function SprayStepper({ n, set, label }: { n: number; set: (n: number) => void; label: string }) {
  return (
    <span className="flex h-9 shrink-0 items-center rounded-full border bg-card" role="group" aria-label={`Sprays of ${label}`}>
      <button type="button" className="grid h-full w-7 place-items-center rounded-l-full text-muted-foreground hover:text-foreground disabled:opacity-30" onClick={() => set(n - 1)} disabled={n <= 1} aria-label="One spray fewer">
        <Minus className="size-3.5" />
      </button>
      <span className="min-w-6 text-center font-mono text-[14px] font-semibold tabular-nums" aria-live="polite" aria-label={`${n} sprays`}>
        {n}
      </span>
      <button type="button" className="grid h-full w-7 place-items-center rounded-r-full text-muted-foreground hover:text-foreground disabled:opacity-30" onClick={() => set(n + 1)} disabled={n >= 20} aria-label="One spray more">
        <Plus className="size-3.5" />
      </button>
    </span>
  )
}

function Row({
  p, sprays, setSprays, paired, pairFull, onPair, onLog, busy, logged,
}: {
  p: Bottle
  sprays: number
  setSprays: (n: number) => void
  paired: boolean
  pairFull: boolean
  onPair: () => void
  onLog: () => void
  busy: boolean
  logged: boolean
}) {
  return (
    <li className={cn('flex items-center gap-2.5 rounded-2xl px-2 py-1.5 transition-colors', paired && 'bg-brand-soft/60')}>
      <BottleThumb p={p} size={44} className="rounded-xl" />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-[15px] leading-tight font-semibold tracking-[-0.015em]">{p.name}</span>
        <span className="truncate text-xs text-muted-foreground">{p.brand}</span>
      </span>
      <SprayStepper n={sprays} set={(n) => setSprays(Math.max(1, Math.min(20, n)))} label={p.name} />
      <button
        type="button"
        onClick={onPair}
        disabled={pairFull && !paired}
        aria-pressed={paired}
        title={paired ? 'Remove from the layered pair' : 'Layer with another'}
        aria-label={paired ? `Remove ${p.name} from the layered pair` : `Layer ${p.name} with another`}
        className={cn(
          'relative grid size-9 shrink-0 place-items-center rounded-full border transition-colors disabled:opacity-30',
          paired ? 'border-brand/60 bg-brand-soft text-brand-ink' : 'bg-card text-muted-foreground hover:text-foreground',
        )}
      >
        <Layers className="size-4" />
        <span className={cn('absolute -top-0.5 -right-0.5 grid size-3.5 place-items-center rounded-full ring-2 ring-card', paired ? 'bg-brand text-brand-foreground' : 'bg-foreground text-background')}>
          <Plus className="size-2.5" strokeWidth={3} />
        </span>
      </button>
      <button
        type="button"
        onClick={onLog}
        disabled={busy}
        aria-label={`Log ${p.name}, ${sprays} sprays`}
        className={cn(
          'grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,transform] active:scale-90',
          logged ? 'bg-success text-white' : 'bg-foreground text-background hover:bg-foreground/85',
        )}
      >
        {busy ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" strokeWidth={2.6} />}
      </button>
    </li>
  )
}

// ---------------------------------------------------------------- the sheet
export function WearSheet({
  open, onOpenChange, wears, onChange, defaultSprays, suggested,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  wears: WearSummary | null | undefined
  onChange: (s: WearSummary) => void
  defaultSprays: number
  /** today's pick and its alternates: shown first when the search box is empty */
  suggested: Bottle[]
}) {
  const [q, setQ] = useState('')
  const [shelf, setShelf] = useState<Bottle[] | null>(null)
  const [hits, setHits] = useState<Bottle[]>([])
  const [loading, setLoading] = useState(false)
  const [sprays, setSprays] = useState<Record<number, number>>({})
  const [pair, setPair] = useState<Bottle[]>([])
  const [busy, setBusy] = useState<number | null>(null)
  const [flash, setFlash] = useState<number | null>(null)
  const seq = useRef(0)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    setPair([])
    if (shelf == null)
      api.get<{ items: Bottle[] }>('/api/me/collection').then(
        (r) => setShelf(r.items),
        () => setShelf([]),
      )
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const query = q.trim()
    if (query.length < 2) return setHits([])
    const my = ++seq.current
    setLoading(true)
    const t = setTimeout(() => {
      api
        .get<{ results: Bottle[] }>('/api/perfumes', { q: query, limit: 12 })
        .then((r) => my === seq.current && setHits(r.results))
        .catch(() => {})
        .finally(() => my === seq.current && setLoading(false))
    }, 140)
    return () => clearTimeout(t)
  }, [q])

  // empty box: today's pick first, then the rest of the shelf (owned bottles matching the query come first too)
  const list = useMemo(() => {
    const query = q.trim().toLowerCase()
    const own = shelf || []
    if (query.length < 2) {
      const seen = new Set<number>()
      return [...suggested, ...own].filter((p) => !seen.has(p.id) && (seen.add(p.id), true))
    }
    const mine = own.filter((p) => `${p.name} ${p.brand}`.toLowerCase().includes(query))
    const ids = new Set(mine.map((p) => p.id))
    return [...mine, ...hits.filter((p) => !ids.has(p.id))]
  }, [q, shelf, hits, suggested])

  const n = (p: Bottle) => sprays[p.id] ?? defaultSprays
  const log = async (p: Bottle) => {
    const inPair = pair.length === 2 && pair.some((x) => x.id === p.id)
    const items = inPair ? pair.map((x) => ({ p: x, sprays: n(x) })) : [{ p, sprays: n(p) }]
    setBusy(p.id)
    const r = await logWear(items, inPair, onChange)
    setBusy(null)
    if (r) {
      setFlash(p.id)
      setTimeout(() => setFlash((f) => (f === p.id ? null : f)), 1400)
      if (inPair) setPair([])
      input.current?.focus({ preventScroll: true })
    }
  }
  const togglePair = (p: Bottle) =>
    setPair((cur) => (cur.some((x) => x.id === p.id) ? cur.filter((x) => x.id !== p.id) : cur.length < 2 ? [...cur, p] : cur))

  const today = groups(wears?.today || [])
  const emptyQuery = q.trim().length < 2

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        showCloseButton={false}
        className="inset-x-0 mx-auto flex h-[min(88svh,760px)] max-w-[640px] flex-col gap-0 rounded-t-[28px] border-x p-0 sm:bottom-4 sm:rounded-[28px] sm:border"
        onOpenAutoFocus={(e) => {
          // phones: the keyboard comes up with the search box, which is the point of opening this sheet
          e.preventDefault()
          input.current?.focus({ preventScroll: true })
        }}
      >
        <div className="flex items-center gap-3 px-4 pt-3 sm:px-5 sm:pt-4">
          <span className="absolute top-1.5 left-1/2 h-1 w-9 -translate-x-1/2 rounded-full bg-foreground/15 sm:hidden" aria-hidden="true" />
          <div className="min-w-0 flex-1 pt-1">
            <SheetTitle className="text-[19px] tracking-[-0.02em]">What are you wearing?</SheetTitle>
            <SheetDescription className="text-[13px]">Set the sprays and tap the check. Tap the layer plus on two to wear them together.</SheetDescription>
          </div>
          <button type="button" onClick={() => onOpenChange(false)} className="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground hover:text-foreground" aria-label="Done">
            <X className="size-[18px]" />
          </button>
        </div>

        {today.length > 0 && (
          <div className="px-4 pt-3 sm:px-5">
            <p className="mb-1.5 text-[11.5px] font-medium text-muted-foreground">Today</p>
            <ul className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              <AnimatePresence initial={false}>
                {today.map((g) => (
                  <motion.li key={g[0].id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="flex shrink-0 items-center gap-2 rounded-full border bg-card py-1 pr-1 pl-1">
                    <span className="flex">
                      {g.map((w, j) => (
                        <BottleThumb key={w.id} p={w.perfume} size={30} className={cn('rounded-full ring-2 ring-card', j > 0 && '-ml-2')} />
                      ))}
                    </span>
                    <span className="max-w-40 truncate text-[13px] font-medium">
                      {g.map((w) => w.perfume.name).join(' + ')}
                      <span className="ml-1 font-mono text-[11px] text-muted-foreground">{g.map((w) => w.sprays).join('+')}×</span>
                    </span>
                    {g.map((w) => (
                      <button key={w.id} type="button" onClick={() => undoWear(w.id, onChange)} className="grid size-6 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground" aria-label={`Undo ${w.perfume.name}`} title={g.length > 1 ? `Undo ${w.perfume.name}` : 'Undo'}>
                        <Undo2 className="size-3.5" />
                      </button>
                    ))}
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        )}

        <div className="relative px-4 pt-3 sm:px-5">
          <Search className="pointer-events-none absolute top-1/2 left-7 mt-1.5 size-4 -translate-y-1/2 text-muted-foreground sm:left-8" />
          <Input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search any perfume…" className="h-11 rounded-2xl pl-9 text-[16px]" enterKeyHint="search" aria-label="Search perfumes to log" />
          {loading && <Loader2 className="absolute top-1/2 right-7 mt-1.5 size-4 -translate-y-1/2 animate-spin text-muted-foreground sm:right-8" />}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pt-2 pb-4 sm:px-3">
          {emptyQuery && <p className="px-2 pb-1 text-[11.5px] font-medium text-muted-foreground">{shelf?.length ? 'From your shelf' : suggested.length ? 'Suggested for now' : ''}</p>}
          {shelf == null && emptyQuery ? (
            <div className="flex justify-center py-10 text-muted-foreground">
              <Loader2 className="size-5 animate-spin" />
            </div>
          ) : list.length ? (
            <ul className="flex flex-col">
              {list.map((p) => (
                <Row
                  key={p.id}
                  p={p}
                  sprays={n(p)}
                  setSprays={(v) => setSprays((s) => ({ ...s, [p.id]: v }))}
                  paired={pair.some((x) => x.id === p.id)}
                  pairFull={pair.length >= 2}
                  onPair={() => togglePair(p)}
                  onLog={() => log(p)}
                  busy={busy === p.id}
                  logged={flash === p.id}
                />
              ))}
            </ul>
          ) : (
            <p className="px-4 py-10 text-center text-sm text-muted-foreground">
              {emptyQuery ? 'Search for the perfume you are wearing.' : loading ? 'Searching…' : `Nothing called “${q.trim()}”.`}
            </p>
          )}
        </div>

        <AnimatePresence>
          {pair.length > 0 && (
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              className="glass mx-3 mb-[max(12px,env(safe-area-inset-bottom))] flex items-center gap-2.5 rounded-[22px] p-2 pl-3 sm:mb-3"
            >
              <span className="flex">
                {pair.map((p, j) => (
                  <BottleThumb key={p.id} p={p} size={34} className={cn('rounded-full ring-2 ring-card', j > 0 && '-ml-2')} />
                ))}
                {pair.length === 1 && <span className="-ml-2 grid size-[34px] place-items-center rounded-full border-2 border-dashed border-foreground/25 bg-card text-muted-foreground"><Plus className="size-3.5" /></span>}
              </span>
              <span className="min-w-0 flex-1 text-[13px] leading-tight">
                {pair.length === 1 ? (
                  <>
                    <b className="font-semibold">{pair[0].name}</b> + <span className="text-muted-foreground">tap the layer plus on a second</span>
                  </>
                ) : (
                  <b className="line-clamp-2 font-semibold">{pair.map((p) => p.name).join(' + ')}</b>
                )}
              </span>
              <button type="button" onClick={() => setPair([])} className="rounded-full px-2.5 py-2 text-xs text-muted-foreground hover:text-foreground">
                Cancel
              </button>
              {pair.length === 2 && (
                <button type="button" onClick={() => log(pair[0])} disabled={busy != null} className="flex h-9 items-center gap-1.5 rounded-full bg-foreground px-3.5 text-[13px] font-medium text-background active:scale-95">
                  <Sparkles className="size-3.5" /> Log layered
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </SheetContent>
    </Sheet>
  )
}
