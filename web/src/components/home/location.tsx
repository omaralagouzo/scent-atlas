// Where the home page looks up the weather: the browser's location or a searched city, kept in this browser only.
import { useEffect, useState } from 'react'
import { Loader2, LocateFixed, MapPin } from 'lucide-react'
import { toast } from 'sonner'
import { api } from '@/lib/api'
import { useSession } from '@/lib/store'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export interface Spot {
  lat: number
  lng: number
  place: string | null
}
export const LOC_KEY = 'sa-home-spot'

export function readJSON<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    return v ? (JSON.parse(v) as T) : fallback
  } catch {
    return fallback
  }
}
export function writeJSON(key: string, v: unknown) {
  try {
    if (v == null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(v))
  } catch {
    /* storage blocked */
  }
}

export function geolocate(): Promise<Spot> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error('unsupported'))
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ lat: +p.coords.latitude.toFixed(3), lng: +p.coords.longitude.toFixed(3), place: null }),
      reject,
      { maximumAge: 30 * 60_000, timeout: 10_000 },
    )
  })
}

// ---------------------------------------------------------------- location picker
export function LocationButton({ spot, onChange, tone }: { spot: Spot | null; onChange: (s: Spot | null) => void; tone: 'light' | 'dark' }) {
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
            'inline-flex max-w-[8.5rem] shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none',
            tone === 'dark' ? 'bg-white/12 hover:bg-white/20' : 'bg-card/70 hover:bg-card',
          )}
        >
          <MapPin className="size-3.5 shrink-0" />
          <span className="truncate">{spot ? spot.place || 'Your location' : 'Add location'}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(20rem,calc(100vw-24px))] p-3">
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
