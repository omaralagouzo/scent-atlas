// Home, mobile first. Above the fold on any phone: a one-line greeting, the search box, the pick for right now (from
// your shelf, for the hour and the local weather) and two square tiles (log what you wear; layer tonight or the note
// of the day). Below: what the shelf is missing, more like a favourite, the wishlist, your circle and the tools.
import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight, Check, Cloud, CloudFog, CloudLightning, CloudMoon, CloudRain, CloudSnow, CloudSun, Droplets, Heart, Layers,
  Moon, Plus, Shuffle, Sun, Sunrise, Sunset, Wind,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import type { ViewProps } from '@/App'
import { api } from '@/lib/api'
import { go, href } from '@/lib/router'
import { authDialog, requireAuth, useSession } from '@/lib/store'
import { compact } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Note, Perfume } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { BottleImg, BottleThumb, NoteImg } from '@/components/media'
import { SectionTitle } from '@/components/page'
import { PerfumeCard } from '@/components/perfume'
import { ScoreRing } from '@/components/score'
import { Segmented } from '@/components/segmented'
import { VerdictBadge, pairHref, type PairBrief } from '@/components/layer'
import { FriendsTop } from '@/components/friends-top'
import { DISCOVER } from '@/components/shell/nav'
import { HomeSearch } from '@/components/home/search'
import { LOC_KEY, LocationButton, geolocate, readJSON, writeJSON, type Spot } from '@/components/home/location'
import { WearSheet, WearTile, logWear, todayKey, type WearSummary } from '@/components/home/wear'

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
  recent_high: number | null
  recent_low: number | null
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
  warmth: number
  relative: number | null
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
  wears?: WearSummary
}

// ---------------------------------------------------------------- small helpers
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
const WHEN: Record<string, string> = { morning: 'This morning', day: 'This afternoon', evening: 'Tonight', night: 'Tonight' }
const hhmm = (iso: string | null) => (iso ? iso.slice(-5) : null)
const sprayWhy = (c: Context) =>
  c.sprays <= 2 ? 'heat makes it project' : c.sprays === 3 ? 'the air carries it well' : c.sprays === 4 ? 'cool air keeps it close' : 'cold air mutes scent'

// ---------------------------------------------------------------- the pick for right now
function Conditions({ c, spot, setSpot, dark }: { c: Context; spot: Spot | null; setSpot: (s: Spot | null) => void; dark: boolean }) {
  const w = c.weather
  const Icon = WX_ICON(w, c.daypart)
  const sub = dark ? 'text-white/70' : 'text-foreground/60'
  return (
    <div className="flex items-center gap-2.5">
      <Icon className="size-[26px] shrink-0" strokeWidth={1.6} aria-hidden="true" />
      <div className="flex min-w-0 flex-1 flex-col leading-tight">
        {w ? (
          <span className="flex items-baseline gap-1.5 truncate">
            <b className="font-mono text-[19px] font-semibold tracking-[-0.03em]">{w.temp}°</b>
            <span className="truncate text-[13px] capitalize">{w.label}</span>
          </span>
        ) : (
          <span className="truncate text-[13px] font-medium">
            {c.feel[0].toUpperCase() + c.feel.slice(1)} {c.season} {c.daypart_label}
          </span>
        )}
        <span className={cn('truncate text-[11.5px]', sub)}>
          {w ? (
            <>
              <span className="font-medium">{c.relative != null ? `${c.feel[0].toUpperCase()}${c.feel.slice(1)} for here` : c.feel}</span>
              {w.high != null && w.low != null && <span className="font-mono"> · H {w.high}° L {w.low}°</span>}
              <span className="hidden min-[380px]:inline">
                {' '}
                · <Droplets className="-mt-0.5 inline size-3" /> {w.humidity}%
              </span>
              <span className="hidden sm:inline">
                {' '}
                · <Wind className="-mt-0.5 inline size-3" /> {w.wind} km/h
              </span>
              {c.daypart !== 'night' && hhmm(w.sunset) && (
                <span className="hidden md:inline">
                  {' '}
                  · <Sunset className="-mt-0.5 inline size-3" /> {hhmm(w.sunset)}
                </span>
              )}
            </>
          ) : spot ? (
            'Weather unavailable, picking by the hour'
          ) : (
            'Estimated from the hour and season'
          )}
        </span>
      </div>
      <LocationButton spot={spot} onChange={setSpot} tone={dark ? 'dark' : 'light'} />
    </div>
  )
}

function PickCard({
  data, spot, setSpot, wornToday, onWear, onOpenLog,
}: {
  data: HomeData
  spot: Spot | null
  setSpot: (s: Spot | null) => void
  wornToday: Set<number>
  onWear: (p: Pick) => void
  onOpenLog: () => void
}) {
  const c = data.context
  const own = !!data.pick?.items.length
  const items = own ? data.pick!.items : data.catalogue_pick || []
  const [k, setK] = useState(0)
  const [more, setMore] = useState(false)
  useEffect(() => setK(0), [data])
  if (!items.length) return null
  const p = items[k % items.length]
  const others = items.filter((_, j) => j !== k % items.length)
  const sky = skyOf(c)
  const dark = sky === 'night'
  const worn = wornToday.has(p.id)
  const pct = Math.round(p.match * 100)
  const sub = dark ? 'text-white/70' : 'text-foreground/60'
  const chip = dark ? 'bg-white/12' : 'bg-card/65'

  return (
    <section aria-label="What to wear now" data-sky={sky} className="sky relative overflow-hidden rounded-[26px] border p-3 sm:p-5">
      <Conditions c={c} spot={spot} setSpot={setSpot} dark={dark} />

      <div className="mt-2.5 flex gap-3 sm:mt-4 sm:gap-5">
        <a
          href={`#/perfume/${p.id}`}
          aria-label={`${p.name} by ${p.brand}`}
          className="group relative block size-[clamp(84px,25vw,116px)] shrink-0 overflow-hidden rounded-[20px] bg-mat shadow-sm ring-1 ring-black/5 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none sm:size-36 lg:size-44"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={p.id} className="absolute inset-0" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.28 }}>
              <BottleImg p={p} className="absolute inset-0 m-auto h-[88%] w-[88%] mix-blend-multiply" />
            </motion.span>
          </AnimatePresence>
        </a>
        <div className="flex min-w-0 flex-1 flex-col">
          <p className={cn('flex items-center gap-1.5 text-[12px] font-medium', sub)}>
            {own ? `${WHEN[c.daypart]}, wear` : data.signed_in ? 'Your shelf is empty. For now, try' : 'Right now, try'}
          </p>
          <h2 className="mt-0.5 line-clamp-2 text-[clamp(21px,6vw,26px)] leading-[1.05] font-semibold tracking-[-0.035em] sm:text-[30px] lg:text-[34px]">
            <a href={`#/perfume/${p.id}`} className="hover:underline hover:underline-offset-4">
              {p.name}
            </a>
          </h2>
          <p className={cn('mt-0.5 truncate text-[13px]', sub)}>
            {p.brand}
            {p.year ? <span className="font-mono"> · {p.year}</span> : null}
          </p>
          <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-2 text-[11.5px]">
            <span className={cn('inline-flex items-center gap-1 rounded-full py-0.5 pr-2 pl-0.5', chip)} title={`${pct}% right for right now`}>
              <ScoreRing pct={pct} size={22} className="bg-transparent [&_span]:hidden" title={`${pct}% right for right now`} />
              <b className="font-mono font-semibold">{pct}%</b>
              <span className="max-[359px]:hidden">right now</span>
            </span>
            <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-1', chip)} title={sprayWhy(c)}>
              <Droplets className="size-3" />
              <b className="font-mono font-semibold">{c.sprays}</b> sprays
            </span>
          </div>
        </div>
      </div>

      <button type="button" onClick={() => setMore((m) => !m)} className={cn('mt-2.5 w-full text-left text-[13.5px] leading-snug text-pretty sm:mt-3 sm:text-[14.5px]', !more && 'line-clamp-2 sm:line-clamp-none')} aria-expanded={more}>
        {p.reason}
      </button>

      <div className="mt-2.5 flex items-center gap-2 sm:mt-3">
        {own ? (
          <Button
            onClick={() => (worn ? onOpenLog() : onWear(p))}
            className={cn('h-[38px] min-w-0 flex-1 rounded-full px-3 sm:h-10 sm:flex-none sm:px-5', worn && 'bg-success text-white hover:bg-success/90', dark && !worn && 'bg-white text-[#1c2342] hover:bg-white/90')}
          >
            {worn ? <Check /> : <Plus />}
            {worn ? 'Wearing it today' : `Wear it · ${c.sprays} sprays`}
          </Button>
        ) : (
          <Button onClick={() => (data.signed_in ? go('/collection') : onOpenLog())} className={cn('h-[38px] min-w-0 flex-1 rounded-full px-3 sm:h-10 sm:flex-none sm:px-5', dark && 'bg-white text-[#1c2342] hover:bg-white/90')}>
            <Plus /> {data.signed_in ? 'Add bottles you own' : 'Log what you wear'}
          </Button>
        )}
        {others.length > 0 && (
          <div className="ml-auto flex items-center gap-1.5" role="group" aria-label="Other ideas">
            {others.slice(0, 3).map((o, j) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setK(items.indexOf(o))}
                title={`${o.name} · ${Math.round(o.match * 100)}% right now`}
                aria-label={`Show ${o.name} instead`}
                className={cn('rounded-[12px] transition-transform active:scale-90', j === 1 && 'hidden min-[350px]:block', j === 2 && 'hidden min-[390px]:block')}
              >
                <BottleThumb p={o} size={38} className="rounded-[12px] ring-1 ring-black/5" />
              </button>
            ))}
            <button type="button" onClick={() => setK((x) => x + 1)} className={cn('grid size-[38px] shrink-0 place-items-center rounded-full', chip)} aria-label="Another idea" title="Another idea">
              <Shuffle className="size-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- square tiles
const tile = 'group relative flex aspect-square min-w-0 flex-col overflow-hidden rounded-[22px] border bg-card p-3.5 text-left transition-shadow hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none sm:p-4'

function LayerTile({ layer, daypart }: { layer: NonNullable<HomeData['layer']>; daypart: string }) {
  const { a, b, pair } = layer
  return (
    <a href={pairHref(a.id, b.id)} className={tile} aria-label={`Layer ${a.name} with ${b.name}`}>
      <span className="flex items-center justify-between text-[12px] font-medium text-muted-foreground">
        {daypart === 'morning' || daypart === 'day' ? 'Layer today' : 'Layer tonight'}
        <Layers className="size-4" />
      </span>
      <span className="mt-auto flex items-center">
        <BottleThumb p={a} size={58} className="rounded-[14px] ring-2 ring-card" />
        <span className="z-10 -mx-2 grid size-5 place-items-center rounded-full border bg-card text-muted-foreground shadow-xs">
          <Plus className="size-3" />
        </span>
        <BottleThumb p={b} size={58} className="rounded-[14px] ring-2 ring-card" />
      </span>
      <span className="mt-2 line-clamp-2 text-[14px] leading-tight font-semibold tracking-[-0.015em]">
        {a.name} <span className="font-normal text-muted-foreground">+</span> {b.name}
      </span>
      <VerdictBadge v={pair.verdict} label={pair.verdict_label} className="mt-1 self-start max-[359px]:hidden" />
    </a>
  )
}

function NoteTile({ n }: { n: Note }) {
  return (
    <a href={`#/note/${encodeURIComponent(n.slug)}`} className={cn(tile, 'p-0 sm:p-0')} aria-label={`Note of the day: ${n.name}`}>
      <NoteImg n={n} className="absolute inset-0 size-full transition-transform duration-700 group-hover:scale-105" />
      <span className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 to-transparent" aria-hidden="true" />
      <span className="relative mt-auto flex flex-col p-3.5 text-white sm:p-4">
        <span className="text-[11.5px] font-medium text-white/80">Note of the day</span>
        <b className="truncate text-[17px] font-semibold tracking-[-0.02em]">{n.name}</b>
        <span className="text-[11px] text-white/75">
          <span className="font-mono">{compact(n.count)}</span> perfumes
        </span>
      </span>
    </a>
  )
}

function ShelfTile({ data }: { data: HomeData }) {
  return (
    <a href="#/collection" className={tile}>
      <span className="flex items-center justify-between text-[12px] font-medium text-muted-foreground">
        Your shelf <span className="font-mono">{data.owned}</span>
      </span>
      <b className="mt-auto line-clamp-2 text-[16px] leading-tight font-semibold tracking-[-0.02em]">{data.archetype?.title || 'Your collection'}</b>
      {!!data.families?.length && (
        <>
          <span className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-muted">
            {data.families.map((f) => (
              <i key={f.key} style={{ width: `${f.share * 100}%`, background: f.color }} />
            ))}
          </span>
          <span className="mt-1.5 truncate text-[11px] text-muted-foreground">
            {data.families
              .slice(0, 2)
              .map((f) => `${f.label} ${Math.round(f.share * 100)}%`)
              .join(' · ')}
          </span>
        </>
      )}
    </a>
  )
}

function JoinTile() {
  return (
    <button type="button" onClick={() => authDialog.open({ mode: 'signup' })} className={cn(tile, 'bg-foreground text-background')}>
      <span className="text-[12px] font-medium opacity-70">Free account</span>
      <b className="mt-auto text-[16px] leading-tight font-semibold tracking-[-0.02em]">Picks from your own shelf, every day</b>
      <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium">
        Join <ArrowRight className="size-3.5" />
      </span>
    </button>
  )
}

function StatsTile({ w }: { w: WearSummary }) {
  return (
    <div className={tile}>
      <span className="text-[12px] font-medium text-muted-foreground">Last 7 days</span>
      <span className="mt-auto flex items-baseline gap-1.5">
        <b className="font-mono text-[34px] leading-none font-semibold tracking-[-0.04em]">{w.days_worn_week}</b>
        <span className="text-[13px] text-muted-foreground">of 7 days</span>
      </span>
      <span className="mt-2 flex gap-1" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => (
          <i key={i} className={cn('h-1.5 flex-1 rounded-full', i < w.days_worn_week ? 'bg-brand' : 'bg-muted')} />
        ))}
      </span>
      {w.top && (
        <span className="mt-1.5 truncate text-[11px] text-muted-foreground">
          Most worn: {w.top.name} <span className="font-mono">×{w.top_count}</span>
        </span>
      )}
    </div>
  )
}

// ---------------------------------------------------------------- below the fold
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
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-4">
      <Skeleton className="h-[290px] rounded-[26px] sm:h-[330px]" />
      <div className="grid grid-cols-2 gap-3 lg:gap-4">
        <Skeleton className="aspect-square rounded-[22px]" />
        <Skeleton className="aspect-square rounded-[22px]" />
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
  const [wears, setWears] = useState<WearSummary | null>(null)
  const [logOpen, setLogOpen] = useState(false)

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

  useEffect(() => {
    if (!loaded) return
    const now = new Date()
    const ac = new AbortController()
    setFailed(false)
    api
      .get<HomeData>('/api/home', { lat: spot?.lat, lng: spot?.lng, place: spot?.place, hour: now.getHours(), month: now.getMonth() + 1, day: todayKey() }, ac.signal)
      .then((d) => {
        setData(d)
        setWears(d.wears || null)
        if (spot && !spot.place && d.context.place) setSpot({ ...spot, place: d.context.place })
      })
      .catch((e) => e?.name !== 'AbortError' && setFailed(true))
    return () => ac.abort()
  }, [loaded, user?.id, spot?.lat, spot?.lng, tick]) // eslint-disable-line react-hooks/exhaustive-deps

  const wornToday = useMemo(() => new Set((wears?.today || []).map((w) => w.perfume.id)), [wears])
  const suggested = useMemo(() => (data?.pick?.items || []).map(({ id, name, brand, image }) => ({ id, name, brand, image })), [data])
  const openLog = async () => {
    if (await requireAuth('Sign in to keep a log of what you wear.')) setLogOpen(true)
  }
  const onWear = (p: Pick) => logWear([{ p, sprays: data?.context.sprays ?? 3 }], false, setWears)

  const hour = data?.context.hour ?? new Date().getHours()
  const name = user && !user.needs_name ? user.first_name : user?.username
  const date = new Date().toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })
  const c = data?.context

  // the second tile: a layering idea when the shelf has one, else the shelf, else the note of the day
  const second = data ? (
    data.layer ? (
      <LayerTile layer={data.layer} daypart={data.context.daypart} />
    ) : !user ? (
      <JoinTile />
    ) : data.note ? (
      <NoteTile n={data.note} />
    ) : null
  ) : null

  return (
    <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-8 px-3 pt-2.5 pb-12 sm:gap-10 sm:px-6 sm:pt-5">
      {/* ---- above the fold */}
      <div className="flex flex-col gap-2.5 sm:gap-3 lg:gap-4">
        <header className="flex items-center gap-3 sm:gap-4">
          <h1 className="flex max-w-[34%] min-w-0 shrink-0 flex-col pl-1 leading-tight sm:max-w-none sm:flex-row sm:items-baseline sm:gap-2">
            <span className="truncate text-[13px] font-semibold tracking-[-0.01em] sm:text-[15px]">
              {greeting(hour)}
              {name ? `, ${name}` : ''}
            </span>
            <span className="truncate text-[11.5px] text-muted-foreground sm:text-[13px]">{date}</span>
          </h1>
          <div className="min-w-0 flex-1 sm:ml-auto sm:max-w-[520px]">
            <HomeSearch big={false} />
          </div>
        </header>

        {!data && !failed && <HomeSkeleton />}
        {failed && (
          <div className="flex flex-col items-center gap-3 rounded-[26px] border border-dashed px-6 py-10 text-center text-sm text-muted-foreground">
            Could not load your picks.
            <Button size="sm" variant="outline" onClick={() => setTick((t) => t + 1)}>
              Try again
            </Button>
          </div>
        )}

        {data && c && (
          <div className="grid gap-2.5 sm:gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-4">
            <PickCard data={data} spot={spot} setSpot={setSpot} wornToday={wornToday} onWear={onWear} onOpenLog={openLog} />
            <div className="grid grid-cols-2 content-start gap-2.5 sm:gap-3 lg:gap-4">
              <WearTile wears={wears} onOpen={openLog} />
              {second}
              {/* wide screens fill the 2x2 grid; phones keep these below the fold */}
              {data.owned ? <ShelfTile data={data} /> : null}
              {wears && wears.week > 0 ? <StatsTile w={wears} /> : data.layer && data.note ? <NoteTile n={data.note} /> : null}
            </div>
          </div>
        )}
      </div>

      {/* ---- below the fold */}
      {data && (
        <>
          {!!data.complements?.length && <RoundOut gaps={data.complements} />}
          {data.because && <Because b={data.because} />}
          {!!data.wishlist?.length && <Wishlist items={data.wishlist} />}
          {user && <FriendsTop />}
          <Tools />
        </>
      )}

      {user && (
        <WearSheet open={logOpen} onOpenChange={setLogOpen} wears={wears} onChange={setWears} defaultSprays={c?.sprays ?? 3} suggested={suggested} />
      )}
    </div>
  )
}
