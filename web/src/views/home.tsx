// Home: a search bar, what to wear right now (from your shelf, for the time of day and your local weather), bottles
// that round out the shelf, a layering idea for tonight, more like a favourite, the wishlist and your circle.
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight, Check, Cloud, CloudFog, CloudLightning, CloudMoon, CloudRain, CloudSnow, CloudSun, Droplets, Heart, Layers,
  Loader2, LocateFixed, MapPin, Moon, Plus, Search, Shuffle, Sparkles, Sun, Sunrise, Sunset, Wind,
} from 'lucide-react'
import { toast } from 'sonner'
import type { ViewProps } from '@/App'
import { api } from '@/lib/api'
import { go, href, openPerfume } from '@/lib/router'
import { authDialog, useSession } from '@/lib/store'
import { compact } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Note, Perfume } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { BottleImg, BottleThumb, NoteImg } from '@/components/media'
import { Page, SectionTitle } from '@/components/page'
import { PerfumeCard } from '@/components/perfume'
import { ScoreRing } from '@/components/score'
import { Segmented } from '@/components/segmented'
import { MiniAccords } from '@/components/accords'
import { brandHref } from '@/components/brandtags'
import { Bottles, VerdictBadge, pairHref, type PairBrief } from '@/components/layer'
import { FriendsTop } from '@/components/friends-top'
import { DISCOVER } from '@/components/shell/nav'

// ---------------------------------------------------------------- data shapes
interface Weather {
  temp: number
  feels: number
  humidity: number
  wind: number
  code: number
  label: string
  kind: 'clear' | 'cloud' | 'rain' | 'snow' | 'fog' | 'storm'
  is_day: boolean
  high: number | null
  low: number | null
  sunrise: string | null
  sunset: string | null
}
interface Context {
  weather: Weather | null
  place: string | null
  hour: number
  month: number
  day: string
  daypart: 'morning' | 'day' | 'evening' | 'night'
  daypart_label: string
  season: string
  temp: number
  feel: string
  sprays: number
  estimated: boolean
}
type Pick = Perfume & { match: number; lead: string | null; lead_label: string | null; reason: string }
interface Gap {
  family: string
  label: string
  color: string
  title: string
  hint: string
  items: (Perfume & { why: string })[]
}
interface HomeData {
  context: Context
  signed_in: boolean
  note: Note | null
  owned?: number
  archetype?: { title: string; blurb: string } | null
  families?: { key: string; label: string; color: string; share: number }[]
  pick?: { items: Pick[]; considered: number } | null
  catalogue_pick?: Pick[]
  complements?: Gap[]
  because?: { anchor: Perfume; items: (Perfume & { score: number })[] }
  layer?: { a: Perfume; b: Perfume; pair: PairBrief } | null
  wishlist?: Perfume[]
}

// ---------------------------------------------------------------- local state: location + what was worn
interface Spot {
  lat: number
  lng: number
  place: string | null
}
const LOC_KEY = 'sa-home-spot'
const WORN_KEY = 'sa-worn'

function readJSON<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    return v ? (JSON.parse(v) as T) : fallback
  } catch {
    return fallback
  }
}
function writeJSON(key: string, v: unknown) {
  try {
    if (v == null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(v))
  } catch {
    /* storage blocked */
  }
}
const todayKey = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
type Worn = { id: number; day: string }[]
const wornLog = (): Worn => readJSON<Worn>(WORN_KEY, []).filter((w) => Date.now() - new Date(w.day).getTime() < 10 * 864e5)

function geolocate(): Promise<Spot> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error('unsupported'))
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ lat: +p.coords.latitude.toFixed(3), lng: +p.coords.longitude.toFixed(3), place: null }),
      reject,
      { maximumAge: 30 * 60_000, timeout: 10_000 },
    )
  })
}

// ---------------------------------------------------------------- small pieces
const WX_ICON = (w: Weather | null, part: string) => {
  if (!w) return part === 'night' ? Moon : part === 'morning' ? Sunrise : part === 'evening' ? Sunset : Sun
  switch (w.kind) {
    case 'rain':
      return CloudRain
    case 'snow':
      return CloudSnow
    case 'fog':
      return CloudFog
    case 'storm':
      return CloudLightning
    case 'cloud':
      return w.code === 3 ? Cloud : w.is_day ? CloudSun : CloudMoon
    default:
      return w.is_day ? Sun : Moon
  }
}
const skyOf = (c: Context) =>
  c.weather?.kind === 'rain' || c.weather?.kind === 'storm' ? (c.daypart === 'night' ? 'night' : 'rain') : c.weather?.kind === 'snow' ? 'snow' : c.daypart
const greeting = (h: number) => (h < 5 ? 'Up late' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : h < 22 ? 'Good evening' : 'Good night')
const WEAR_HEAD: Record<string, string> = { morning: 'This morning, wear', day: 'This afternoon, wear', evening: 'Tonight, wear', night: 'Tonight, wear' }
const sprayTip = (c: Context) =>
  c.sprays <= 2 ? 'heat makes scent project, so go light' : c.sprays === 3 ? 'warm air carries it well' : c.sprays === 4 ? 'cool air keeps it close' : 'cold air mutes scent, so be generous'
const hhmm = (iso: string | null) => (iso ? iso.slice(11, 16) : null)

// ---------------------------------------------------------------- the big search box
type Hit = { kind: 'perfume'; p: Perfume } | { kind: 'note'; n: Note } | { kind: 'brand'; b: { name: string; count: number } }

function HomeSearch({ big = true }: { big?: boolean }) {
  const [q, setQ] = useState('')
  const [hits, setHits] = useState<Hit[]>([])
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [loading, setLoading] = useState(false)
  const seq = useRef(0)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const query = q.trim()
    if (query.length < 2) {
      setHits([])
      return
    }
    const my = ++seq.current
    setLoading(true)
    const t = setTimeout(async () => {
      try {
        const [p, n, b] = await Promise.all([
          api.get('/api/perfumes', { q: query, limit: 6 }),
          api.get('/api/notes', { q: query, limit: 4 }),
          api.get('/api/brands', { q: query, limit: 3 }),
        ])
        if (my !== seq.current) return
        setHits([
          ...p.results.map((x: Perfume) => ({ kind: 'perfume' as const, p: x })),
          ...b.brands.map((x: { name: string; count: number }) => ({ kind: 'brand' as const, b: x })),
          ...n.notes.map((x: Note) => ({ kind: 'note' as const, n: x })),
        ])
        setActive(0)
      } catch {
        /* ignore */
      } finally {
        if (my === seq.current) setLoading(false)
      }
    }, 120)
    return () => clearTimeout(t)
  }, [q])

  useEffect(() => {
    const off = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('mousedown', off)
    return () => document.removeEventListener('mousedown', off)
  }, [])

  const choose = (h: Hit) => {
    setOpen(false)
    if (h.kind === 'perfume') openPerfume(h.p.id)
    else if (h.kind === 'note') go(`/note/${encodeURIComponent(h.n.slug)}`)
    else location.hash = brandHref(h.b.name)
  }
  const show = open && q.trim().length >= 2

  return (
    <div ref={box} className="relative w-full">
      <Search className={cn('pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground', big ? 'size-5' : 'size-4')} />
      <Input
        data-search
        value={q}
        onChange={(e) => (setQ(e.target.value), setOpen(true))}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') (e.preventDefault(), setActive((a) => Math.min(a + 1, hits.length - 1)))
          else if (e.key === 'ArrowUp') (e.preventDefault(), setActive((a) => Math.max(a - 1, 0)))
          else if (e.key === 'Enter' && hits[active]) (e.preventDefault(), choose(hits[active]))
          else if (e.key === 'Escape') setOpen(false)
        }}
        role="combobox"
        aria-expanded={show}
        aria-controls="home-search-list"
        aria-autocomplete="list"
        placeholder="Search 140,000 perfumes, brands and notes…"
        className={cn('rounded-2xl border-border/80 bg-card shadow-sm', big ? 'h-14 pl-12 text-[17px] md:text-[17px]' : 'h-11 pl-10')}
      />
      {loading && <Loader2 className="absolute top-1/2 right-4 size-4 -translate-y-1/2 animate-spin text-muted-foreground" />}
      {show && (
        <div id="home-search-list" role="listbox" className="absolute inset-x-0 top-full z-30 mt-2 max-h-[60vh] overflow-y-auto rounded-2xl border bg-popover p-1.5 shadow-lg">
          {!hits.length && !loading && <p className="px-3 py-6 text-center text-sm text-muted-foreground">No results for “{q.trim()}”.</p>}
          {hits.map((h, k) => {
            const on = k === active
            const cls = cn('flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left', on && 'bg-muted')
            const common = { role: 'option' as const, 'aria-selected': on, onMouseEnter: () => setActive(k), onClick: () => choose(h), className: cls }
            if (h.kind === 'perfume')
              return (
                <button key={`p${h.p.id}`} {...common}>
                  <BottleThumb p={h.p} size={40} />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate font-semibold tracking-[-0.015em] leading-tight">{h.p.name}</span>
                    <span className="truncate text-xs text-muted-foreground">
                      {h.p.brand}
                      {h.p.year ? ` · ${h.p.year}` : ''}
                    </span>
                  </span>
                  <span className="text-[11px] text-muted-foreground">Perfume</span>
                </button>
              )
            if (h.kind === 'brand')
              return (
                <button key={`b${h.b.name}`} {...common}>
                  <span className="grid size-10 place-items-center rounded-lg bg-muted text-sm font-semibold text-muted-foreground">{h.b.name.slice(0, 1)}</span>
                  <span className="flex-1 truncate font-medium">{h.b.name}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">{compact(h.b.count)} perfumes</span>
                </button>
              )
            return (
              <button key={`n${h.n.slug}`} {...common}>
                <NoteImg n={h.n} className="size-10 rounded-full" />
                <span className="flex-1 truncate font-medium">{h.n.name}</span>
                <span className="text-[11px] text-muted-foreground">Note</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------- location picker
function LocationButton({ spot, onChange, tone }: { spot: Spot | null; onChange: (s: Spot | null) => void; tone: 'light' | 'dark' }) {
  const { user } = useSession()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [res, setRes] = useState<{ label: string; lat: number; lng: number; city?: string | null }[]>([])
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    if (!user || q.trim().length < 2) return setRes([])
    const t = setTimeout(() => {
      api.get('/api/geo/search', { q: q.trim() }).then((r) => setRes(r.results.slice(0, 5)), () => setRes([]))
    }, 250)
    return () => clearTimeout(t)
  }, [q, user])
  const locate = async () => {
    setBusy(true)
    try {
      onChange(await geolocate())
      setOpen(false)
    } catch {
      toast('Could not read your location. Allow location access, or search for your city.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none',
            tone === 'dark' ? 'bg-white/12 hover:bg-white/20' : 'bg-card/70 hover:bg-card',
          )}
        >
          <MapPin className="size-3.5" />
          {spot ? spot.place || 'Your location' : 'Add your location'}
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-80 p-3">
        <p className="mb-2 text-sm font-semibold">Weather-aware picks</p>
        <p className="mb-3 text-xs text-muted-foreground">Your position is rounded to about 10 km and only used to look up the weather. It stays in this browser.</p>
        <Button className="w-full" variant="outline" onClick={locate} disabled={busy}>
          {busy ? <Loader2 className="animate-spin" /> : <LocateFixed />} Use my current location
        </Button>
        {user && (
          <>
            <Input className="mt-2" placeholder="…or search a city" value={q} onChange={(e) => setQ(e.target.value)} />
            {res.length > 0 && (
              <div className="mt-1 flex flex-col">
                {res.map((r) => (
                  <button
                    key={`${r.lat},${r.lng}`}
                    className="truncate rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
                    onClick={() => (onChange({ lat: r.lat, lng: r.lng, place: r.city || r.label.split(',')[0] }), setOpen(false), setQ(''))}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
        {spot && (
          <button className="mt-3 text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground" onClick={() => (onChange(null), setOpen(false))}>
            Forget my location
          </button>
        )}
      </PopoverContent>
    </Popover>
  )
}

// ---------------------------------------------------------------- today's pick
function WeatherLine({ c, spot, setSpot }: { c: Context; spot: Spot | null; setSpot: (s: Spot | null) => void }) {
  const w = c.weather
  const Icon = WX_ICON(w, c.daypart)
  const dark = skyOf(c) === 'night'
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
      <span className="inline-flex items-center gap-2">
        <Icon className="size-7 shrink-0" strokeWidth={1.5} />
        {w ? (
          <span className="flex items-baseline gap-1.5">
            <b className="font-mono text-2xl font-semibold tracking-[-0.03em]">{w.temp}°</b>
            <span className="capitalize">{w.label}</span>
          </span>
        ) : (
          <span>
            A {c.feel} {c.season} {c.daypart_label} <span className="opacity-70">(estimated)</span>
          </span>
        )}
      </span>
      {w && (
        <span className={cn('flex flex-wrap items-center gap-x-3 gap-y-1 text-xs', dark ? 'text-white/75' : 'text-foreground/70')}>
          {w.feels !== w.temp && <span>feels {w.feels}°</span>}
          {w.high != null && w.low != null && (
            <span className="font-mono">
              H {w.high}° · L {w.low}°
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Droplets className="size-3" /> {w.humidity}%
          </span>
          <span className="inline-flex items-center gap-1">
            <Wind className="size-3" /> {w.wind} km/h
          </span>
          {c.daypart !== 'night' && hhmm(w.sunset) && (
            <span className="inline-flex items-center gap-1">
              <Sunset className="size-3" /> {hhmm(w.sunset)}
            </span>
          )}
        </span>
      )}
      <span className="ml-auto">
        <LocationButton spot={spot} onChange={setSpot} tone={dark ? 'dark' : 'light'} />
      </span>
    </div>
  )
}

function TodayPick({ data, spot, setSpot, onWear, worn }: { data: HomeData; spot: Spot | null; setSpot: (s: Spot | null) => void; onWear: (p: Perfume) => void; worn: number | null }) {
  const c = data.context
  const own = !!data.pick?.items.length
  const items = own ? data.pick!.items : data.catalogue_pick || []
  const [k, setK] = useState(0)
  useEffect(() => setK(0), [data])
  if (!items.length) return null
  const p = items[k % items.length]
  const others = items.filter((_, j) => j !== k % items.length)
  const sky = skyOf(c)
  const dark = sky === 'night'
  const wearing = worn === p.id
  return (
    <section aria-label="What to wear now" data-sky={sky} className="sky relative overflow-hidden rounded-3xl border p-4 sm:p-6">
      <WeatherLine c={c} spot={spot} setSpot={setSpot} />
      <div className="mt-5 grid gap-5 sm:grid-cols-[minmax(0,240px)_1fr] sm:gap-7">
        <a href={`#/perfume/${p.id}`} className="group relative mx-auto block aspect-square w-3/5 overflow-hidden rounded-2xl bg-mat shadow-sm sm:w-full focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none" aria-label={`${p.name} by ${p.brand}`}>
          <BottleImg key={p.id} p={p} className="absolute inset-0 m-auto h-[88%] w-[88%] mix-blend-multiply transition-transform duration-500 animate-in fade-in zoom-in-95 group-hover:scale-[1.04]" />
          <ScoreRing pct={Math.round(p.match * 100)} size={44} className="absolute top-2 right-2" title={`${Math.round(p.match * 100)}% right for right now`} />
        </a>
        <div className="flex min-w-0 flex-col gap-3">
          <div>
            <p className={cn('text-sm font-medium', dark ? 'text-white/75' : 'text-foreground/65')}>{own ? WEAR_HEAD[c.daypart] : `Tonight's pick from the catalogue`}</p>
            <h2 className="mt-0.5 text-[30px] leading-[1.05] font-semibold tracking-[-0.035em] sm:text-[38px]">
              <a href={`#/perfume/${p.id}`} className="hover:underline hover:underline-offset-4">
                {p.name}
              </a>
            </h2>
            <p className={cn('mt-1 text-[15px]', dark ? 'text-white/80' : 'text-foreground/75')}>
              {p.brand}
              {p.year ? <span className="font-mono"> · {p.year}</span> : null}
            </p>
          </div>
          <p className="max-w-xl text-[15px] leading-snug text-pretty">{p.reason}</p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {p.lead_label && (
              <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1', dark ? 'bg-white/12' : 'bg-card/70')}>
                <Sparkles className="size-3" /> {p.lead_label}
              </span>
            )}
            <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1', dark ? 'bg-white/12' : 'bg-card/70')}>
              <Droplets className="size-3" /> <b className="font-mono">{c.sprays}</b> sprays: {sprayTip(c)}
            </span>
          </div>
          <MiniAccords accords={p.accords} className={cn('max-w-sm', dark && '[&_*]:text-white/80')} />
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
            {own ? (
              <Button onClick={() => onWear(p)} variant={wearing ? 'secondary' : 'default'} className={cn(dark && !wearing && 'bg-white text-[#1c2342] hover:bg-white/90')}>
                {wearing ? <Check /> : <Sparkles />} {wearing ? 'Wearing it today' : 'Wear this today'}
              </Button>
            ) : (
              <Button onClick={() => go('/collection')} className={cn(dark && 'bg-white text-[#1c2342] hover:bg-white/90')}>
                <Plus /> Add bottles you own
              </Button>
            )}
            {others.length > 0 && (
              <Button variant="ghost" onClick={() => setK((x) => x + 1)} className={cn(dark && 'text-white hover:bg-white/15 hover:text-white')}>
                <Shuffle /> Another idea
              </Button>
            )}
          </div>
          {!own && (
            <p className={cn('text-xs', dark ? 'text-white/70' : 'text-muted-foreground')}>
              {data.signed_in ? 'Add the bottles you own and this becomes a pick from your own shelf.' : 'Sign in and add your bottles: picks then come from your own shelf.'}
            </p>
          )}
        </div>
      </div>
      {others.length > 0 && (
        <div className={cn('mt-5 flex flex-wrap items-center gap-3 border-t pt-4', dark ? 'border-white/15' : 'border-foreground/10')}>
          <span className={cn('text-xs font-medium', dark ? 'text-white/70' : 'text-foreground/60')}>Or reach for</span>
          {others.map((o) => (
            <button key={o.id} onClick={() => setK(items.indexOf(o))} className={cn('group flex items-center gap-2 rounded-xl p-1 pr-3 text-left transition-colors', dark ? 'hover:bg-white/10' : 'hover:bg-card/60')} title={o.reason}>
              <BottleThumb p={o} size={44} />
              <span className="flex min-w-0 flex-col">
                <span className="max-w-36 truncate text-sm font-semibold tracking-[-0.015em] leading-tight">{o.name}</span>
                <span className={cn('font-mono text-[11px]', dark ? 'text-white/65' : 'text-muted-foreground')}>{Math.round(o.match * 100)}% right now</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}

// ---------------------------------------------------------------- side cards
function LayerTonight({ layer, daypart }: { layer: NonNullable<HomeData['layer']>; daypart: string }) {
  const { a, b, pair } = layer
  const why = pair.specific || pair.why?.[0]?.text
  return (
    <a href={pairHref(a.id, b.id)} className="group flex flex-col gap-3 rounded-2xl border bg-card p-4 transition-shadow hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
      <span className="flex items-center gap-2 text-sm font-semibold">
        <Layers className="size-4 text-muted-foreground" /> {daypart === 'morning' || daypart === 'day' ? 'Layer it today' : 'Layer it tonight'}
      </span>
      <Bottles a={a} b={b} size={72} />
      <span className="flex flex-col gap-1">
        <b className="font-semibold tracking-[-0.015em] leading-tight group-hover:underline group-hover:underline-offset-2">
          {a.name} <span className="font-normal text-muted-foreground">+</span> {b.name}
        </b>
        <VerdictBadge v={pair.verdict} label={pair.verdict_label} />
        {why && <span className="line-clamp-3 text-[13px] leading-snug text-foreground/75">{why}</span>}
      </span>
    </a>
  )
}

function NoteOfTheDay({ n }: { n: Note }) {
  return (
    <a href={`#/note/${encodeURIComponent(n.slug)}`} className="group flex items-center gap-4 overflow-hidden rounded-2xl border bg-card p-3 pr-4 transition-shadow hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
      <NoteImg n={n} className="size-20 shrink-0 rounded-xl transition-transform duration-500 group-hover:scale-105" />
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-xs font-medium text-muted-foreground">Note of the day</span>
        <b className="truncate text-lg font-semibold tracking-[-0.02em]">{n.name}</b>
        <span className="text-xs text-muted-foreground">
          In season now · <span className="font-mono">{compact(n.count)}</span> perfumes
        </span>
      </span>
      <ArrowRight className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </a>
  )
}

function ShelfSummary({ data }: { data: HomeData }) {
  if (!data.owned) return null
  return (
    <a href="#/collection" className="group flex flex-col gap-3 rounded-2xl border bg-card p-4 transition-shadow hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
      <span className="flex items-center justify-between text-xs font-medium text-muted-foreground">
        Your shelf <span className="font-mono">{data.owned} bottles</span>
      </span>
      {data.archetype && <b className="text-lg leading-tight font-semibold tracking-[-0.02em]">{data.archetype.title}</b>}
      {!!data.families?.length && (
        <>
          <span className="flex h-2 overflow-hidden rounded-full bg-muted">
            {data.families.map((f) => (
              <i key={f.key} style={{ width: `${f.share * 100}%`, background: f.color }} title={`${f.label} ${Math.round(f.share * 100)}%`} />
            ))}
          </span>
          <span className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
            {data.families.slice(0, 3).map((f) => (
              <span key={f.key} className="inline-flex items-center gap-1.5">
                <i className="size-2 rounded-full" style={{ background: f.color }} /> {f.label} <span className="font-mono">{Math.round(f.share * 100)}%</span>
              </span>
            ))}
          </span>
        </>
      )}
    </a>
  )
}

// ---------------------------------------------------------------- rows
function RoundOut({ gaps }: { gaps: Gap[] }) {
  const [fam, setFam] = useState(gaps[0].family)
  const g = gaps.find((x) => x.family === fam) || gaps[0]
  return (
    <section aria-label="Round out your shelf" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.02em]">Round out your shelf</h2>
          <p className="text-sm text-muted-foreground">What your collection is missing, picked to share notes with what you already love.</p>
        </div>
        {gaps.length > 1 && (
          <Segmented
            label="Missing family"
            value={fam}
            onChange={setFam}
            options={gaps.map((x) => ({
              value: x.family,
              label: (
                <>
                  <i className="size-2 rounded-full" style={{ background: x.color }} /> {x.label}
                </>
              ),
            }))}
          />
        )}
      </div>
      <p className="text-sm">
        <b className="font-semibold">{g.title}.</b> <span className="text-muted-foreground">{g.hint}.</span>
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
        {g.items.map((p) => (
          <PerfumeCard key={p.id} p={p} extra={<p className="line-clamp-2 text-xs text-foreground/75">{p.why}</p>} />
        ))}
      </div>
    </section>
  )
}

function Strip({ children }: { children: React.ReactNode }) {
  return <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 scrollbar-none sm:mx-0 sm:px-0 [&>*]:w-[170px] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-[200px]">{children}</div>
}

function Because({ b }: { b: NonNullable<HomeData['because']> }) {
  if (!b.items.length) return null
  return (
    <section aria-label={`Because you love ${b.anchor.name}`}>
      <SectionTitle action={<a href={href(`/like/${b.anchor.id}`)} className="text-sm text-muted-foreground hover:text-foreground">See all <ArrowRight className="inline size-3.5" /></a>}>
        <span className="flex items-center gap-2.5">
          <BottleThumb p={b.anchor} size={32} /> Because you love {b.anchor.name}
        </span>
      </SectionTitle>
      <Strip>
        {b.items.map((p) => (
          <PerfumeCard key={p.id} p={p} extra={<span className="font-mono text-xs text-muted-foreground">{Math.round(p.score * 100)}% similar</span>} />
        ))}
      </Strip>
    </section>
  )
}

function Wishlist({ items }: { items: Perfume[] }) {
  return (
    <section aria-label="Your wishlist">
      <SectionTitle action={<a href="#/atlas" className="text-sm text-muted-foreground hover:text-foreground">All <ArrowRight className="inline size-3.5" /></a>}>
        <span className="flex items-center gap-2">
          <Heart className="size-4 text-muted-foreground" /> Still on your wishlist
        </span>
      </SectionTitle>
      <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-none sm:-mx-6 sm:px-6">
        {items.map((p) => (
          <a key={p.id} href={`#/perfume/${p.id}`} className="group flex w-28 shrink-0 flex-col gap-1.5">
            <BottleThumb p={p} size={112} className="rounded-xl transition-shadow group-hover:shadow-md" />
            <span className="line-clamp-2 text-[13px] leading-tight font-semibold tracking-[-0.015em]">{p.name}</span>
            <span className="truncate text-[11px] text-muted-foreground">{p.brand}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

function Tools() {
  return (
    <section aria-label="Explore">
      <SectionTitle>Explore</SectionTitle>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {DISCOVER.map((n) => (
          <a key={n.href} href={`#${n.href}`} className="group flex flex-col gap-2 rounded-2xl border bg-card p-4 transition-shadow hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
            <n.icon className="size-5 text-muted-foreground transition-colors group-hover:text-foreground" />
            <b className="font-semibold tracking-[-0.015em]">{n.label}</b>
            <span className="text-xs leading-snug text-muted-foreground">{n.hint}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

function HomeSkeleton() {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      <Skeleton className="h-[380px] rounded-3xl" />
      <div className="flex flex-col gap-4">
        <Skeleton className="h-40 rounded-2xl" />
        <Skeleton className="h-28 rounded-2xl" />
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- the page
export default function Home(_: ViewProps) {
  const { user, loaded } = useSession()
  const [spot, setSpotState] = useState<Spot | null>(() => readJSON<Spot | null>(LOC_KEY, null))
  const [data, setData] = useState<HomeData | null>(null)
  const [failed, setFailed] = useState(false)
  const [tick, setTick] = useState(0)
  const [worn, setWorn] = useState<Worn>(() => wornLog())
  const today = todayKey()
  const wornToday = worn.find((w) => w.day === today)?.id ?? null

  const setSpot = (s: Spot | null) => {
    writeJSON(LOC_KEY, s)
    setSpotState(s)
  }

  // a location permission given before is used silently; nobody is asked on page load
  useEffect(() => {
    if (spot || !navigator.permissions?.query) return
    navigator.permissions
      .query({ name: 'geolocation' as PermissionName })
      .then((st) => {
        if (st.state === 'granted') geolocate().then(setSpot, () => {})
      })
      .catch(() => {})
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // recently worn (not today) steps back so the pick rotates through the shelf
  const recent = useMemo(() => worn.filter((w) => w.day !== today).map((w) => w.id).slice(0, 12).join(','), [worn, today])

  useEffect(() => {
    if (!loaded) return
    const now = new Date()
    const ac = new AbortController()
    setFailed(false)
    api
      .get<HomeData>('/api/home', { lat: spot?.lat, lng: spot?.lng, place: spot?.place, hour: now.getHours(), month: now.getMonth() + 1, day: today, recent }, ac.signal)
      .then((d) => {
        setData(d)
        if (spot && !spot.place && d.context.place) setSpot({ ...spot, place: d.context.place })
      })
      .catch((e) => e?.name !== 'AbortError' && setFailed(true))
    return () => ac.abort()
  }, [loaded, user?.id, spot?.lat, spot?.lng, recent, tick]) // eslint-disable-line react-hooks/exhaustive-deps

  const onWear = (p: Perfume) => {
    if (wornToday === p.id) return
    const next = [{ id: p.id, day: today }, ...worn.filter((w) => w.day !== today)].slice(0, 30)
    writeJSON(WORN_KEY, next)
    setWorn(next)
    toast(`Enjoy ${p.name}. Tomorrow's pick will give it a rest.`)
  }

  const hour = data?.context.hour ?? new Date().getHours()
  const name = user && !user.needs_name ? user.first_name : user?.username
  const dateLine = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <Page wide className="flex flex-col gap-10">
      <header className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 pt-2 text-center sm:pt-6">
        <p className="text-sm text-muted-foreground">{dateLine}</p>
        <h1 className="text-[32px] leading-tight font-semibold tracking-[-0.035em] sm:text-[44px]">
          {greeting(hour)}
          {name ? `, ${name}` : ''}.
        </h1>
        <HomeSearch />
        {data?.note && (
          <p className="text-xs text-muted-foreground">
            Try{' '}
            {[data.note.name, 'Vanilla', 'Oud', 'Fig', 'Baccarat Rouge 540'].map((t, i) => (
              <span key={t}>
                {i > 0 && ' · '}
                <button
                  className="underline-offset-2 hover:text-foreground hover:underline"
                  onClick={() => {
                    const s = document.querySelector<HTMLInputElement>('main [data-search]')
                    if (!s) return
                    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
                    set.call(s, t)
                    s.dispatchEvent(new Event('input', { bubbles: true }))
                    s.focus()
                  }}
                >
                  {t}
                </button>
              </span>
            ))}
          </p>
        )}
      </header>

      {!data && !failed && <HomeSkeleton />}
      {failed && (
        <p className="py-10 text-center text-sm text-muted-foreground">
          Could not load your picks.{' '}
          <Button size="sm" variant="outline" onClick={() => setTick((t) => t + 1)}>
            Retry
          </Button>
        </p>
      )}

      {data && (
        <>
          <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
            <TodayPick data={data} spot={spot} setSpot={setSpot} onWear={onWear} worn={wornToday} />
            <div className="flex flex-col gap-4">
              {data.layer && <LayerTonight layer={data.layer} daypart={data.context.daypart} />}
              <ShelfSummary data={data} />
              {data.note && <NoteOfTheDay n={data.note} />}
              {!user && (
                <div className="flex flex-col gap-3 rounded-2xl border bg-card p-4">
                  <b className="font-semibold tracking-[-0.015em]">Your shelf, your weather</b>
                  <span className="text-sm text-muted-foreground">Add the bottles you own and get a pick from your own shelf every day, plus what your collection is missing.</span>
                  <Button onClick={() => authDialog.open({ mode: 'signup' })}>Create a free account</Button>
                </div>
              )}
            </div>
          </div>

          {!!data.complements?.length && <RoundOut gaps={data.complements} />}
          {data.because && <Because b={data.because} />}
          {!!data.wishlist?.length && <Wishlist items={data.wishlist} />}
          {user && <FriendsTop />}
          <Tools />
        </>
      )}
    </Page>
  )
}
