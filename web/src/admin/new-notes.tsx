// New notes: notes that a new release brought in without a generated image of their own. Until theirs is made they
// borrow a close note's image (Gray Oud shows Oud). The owner keeps the stand-in, picks another, or flags the note for
// its own image; flagged notes are copied as a list to hand to Claude, and leave this tab once their image exists.
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { Check, Copy, ImageOff, Repeat2, Search, Sparkles, Undo2 } from 'lucide-react'
import { toast } from 'sonner'
import { errorText } from '@/lib/api'
import { cn } from '@/lib/utils'
import { Segmented } from '@/components/segmented'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Skeleton } from '@/components/ui/skeleton'
import { admin, num, useDebounced, useLoad, useVisibleInterval } from './data'
import { PageHead } from './parts'

interface Decision {
  verdict: 'keep' | 'own'
  stand_in: string | null
  decided_at: number
}
interface NewNote {
  slug: string
  name: string
  family: string
  count: number
  image: string | null
  stand_in: string | null
  auto_stand_in: string | null
  decision: Decision | null
  perfumes: { id: number; brand: string; name: string }[]
}
interface Payload {
  notes: NewNote[]
  pending: number
}
interface Option {
  slug: string
  name: string
  image: string
}
type View = 'review' | 'keep' | 'own' | 'all'

// ---- the tab badge: notes waiting for a decision ------------------------------------------------------------------
let pendingCount = 0
const listeners = new Set<() => void>()
const setPending = (n: number) => {
  pendingCount = n
  listeners.forEach((f) => f())
}
const subscribePending = (f: () => void) => (listeners.add(f), () => void listeners.delete(f))

export function useNewNotesCount() {
  const n = useSyncExternalStore(subscribePending, () => pendingCount)
  const refresh = useCallback(() => {
    admin
      .get<Payload>('/new-notes')
      .then((d) => setPending(d.pending))
      .catch(() => {})
  }, [])
  useEffect(() => refresh(), [refresh])
  useVisibleInterval(refresh, 120_000)
  return n
}

const nameOf = (slug: string | null) => (slug ? slug.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()) : '')

function Thumb({ src, alt, size = 'lg' }: { src: string | null; alt: string; size?: 'lg' | 'sm' }) {
  const [broken, setBroken] = useState(false)
  const box = size === 'lg' ? 'size-28 rounded-xl' : 'size-10 rounded-lg'
  if (!src || broken)
    return (
      <div className={cn(box, 'grid shrink-0 place-items-center border bg-muted text-muted-foreground')} aria-label="No image">
        <ImageOff className={size === 'lg' ? 'size-6' : 'size-4'} />
      </div>
    )
  return <img src={src} alt={alt} loading="lazy" onError={() => setBroken(true)} className={cn(box, 'shrink-0 border bg-white object-contain')} />
}

/** Search the notes that have their own image and pick one to borrow from. */
function PickStandIn({ note, onPick }: { note: NewNote; onPick: (slug: string) => void }) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState(() => note.name.split(/\s+/).pop() || '')
  const dq = useDebounced(q, 200)
  const { data, loading } = useLoad<{ notes: Option[] }>(open ? '/new-notes/stand-ins' : null, { q: dq })
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button size="sm" variant="outline" className="flex-1">
          <Repeat2 /> {note.stand_in ? 'Change stand-in' : 'Pick a stand-in'}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[min(360px,calc(100vw-2rem))] p-2">
        <div className="relative mb-2">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a note to borrow from" className="pl-8" aria-label="Find a note to borrow from" />
        </div>
        <div className="max-h-72 overflow-y-auto">
          {loading && !data ? (
            <p className="p-3 text-sm text-muted-foreground">Searching…</p>
          ) : !data?.notes.length ? (
            <p className="p-3 text-sm text-muted-foreground">No note with its own image matches.</p>
          ) : (
            data.notes.map((o) => (
              <button
                key={o.slug}
                type="button"
                onClick={() => (onPick(o.slug), setOpen(false))}
                className={cn('flex w-full items-center gap-2.5 rounded-lg p-1.5 text-left text-sm hover:bg-muted focus-visible:bg-muted focus-visible:outline-none', o.slug === note.stand_in && 'bg-muted font-medium')}
              >
                <Thumb src={o.image} alt="" size="sm" />
                {o.name}
                {o.slug === note.stand_in && <Check className="ml-auto size-4" />}
              </button>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}

function Row({ n, onDecide }: { n: NewNote; onDecide: (slug: string, verdict: 'keep' | 'own' | null, standIn?: string) => void }) {
  const v = n.decision?.verdict
  const source = !n.stand_in ? 'No stand-in found: shows the old image' : n.stand_in === n.auto_stand_in ? `Borrowed from ${nameOf(n.stand_in)} (automatic)` : `Borrowed from ${nameOf(n.stand_in)} (your pick)`
  return (
    <div className={cn('grid gap-4 border-b py-5 md:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.1fr)] md:items-center', v === 'keep' && 'bg-success/5', v === 'own' && 'bg-brand/5')}>
      <Thumb src={n.image} alt={`Image shown for ${n.name}`} />
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-base font-semibold tracking-[-0.01em] break-words">{n.name}</span>
          <span className="text-xs text-muted-foreground">
            {n.family} · in <span className="font-mono text-foreground">{num(n.count)}</span> perfume{n.count === 1 ? '' : 's'}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{source}</p>
        {n.perfumes.length > 0 && (
          <p className="mt-1 truncate text-xs text-muted-foreground" title={n.perfumes.map((p) => `${p.brand} ${p.name}`).join(', ')}>
            Used by {n.perfumes.map((p) => `${p.brand} ${p.name}`).join(', ')}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={v === 'keep' ? 'default' : 'outline'}
            disabled={!n.stand_in}
            className={cn('flex-1', v === 'keep' && 'bg-success text-white hover:bg-success/90')}
            onClick={() => onDecide(n.slug, v === 'keep' ? null : 'keep', n.stand_in || undefined)}
          >
            <Check /> {v === 'keep' ? 'Stand-in kept' : 'Keep stand-in'}
          </Button>
          <PickStandIn note={n} onPick={(s) => onDecide(n.slug, 'keep', s)} />
        </div>
        <Button size="sm" variant={v === 'own' ? 'default' : 'outline'} onClick={() => onDecide(n.slug, v === 'own' ? null : 'own')}>
          <Sparkles /> {v === 'own' ? 'Flagged for its own image' : 'Needs its own image'}
        </Button>
      </div>
    </div>
  )
}

export function NewNotes() {
  const { data, error, loading, reload } = useLoad<Payload>('/new-notes')
  const [notes, setNotes] = useState<NewNote[]>([])
  const [view, setView] = useState<View>('review')
  useEffect(() => {
    if (data) setNotes(data.notes)
  }, [data])
  useEffect(() => setPending(notes.filter((n) => !n.decision).length), [notes])

  const counts = {
    review: notes.filter((n) => !n.decision).length,
    keep: notes.filter((n) => n.decision?.verdict === 'keep').length,
    own: notes.filter((n) => n.decision?.verdict === 'own').length,
    all: notes.length,
  }
  const list = useMemo(() => (view === 'all' ? notes : view === 'review' ? notes.filter((n) => !n.decision) : notes.filter((n) => n.decision?.verdict === view)), [notes, view])

  async function decide(slug: string, verdict: 'keep' | 'own' | null, standIn?: string) {
    try {
      const row = await admin.post<NewNote>(`/new-notes/${encodeURIComponent(slug)}`, { verdict, stand_in: verdict === 'keep' ? standIn ?? null : null })
      setNotes((l) => l.map((n) => (n.slug === slug ? row : n)))
    } catch (e) {
      toast.error(errorText(e, 'Could not save that.'))
      reload()
    }
  }

  async function copyFlagged() {
    const flagged = notes.filter((n) => n.decision?.verdict === 'own')
    const text = `Generate note images for: ${flagged.map((n) => `${n.name} (${n.slug})`).join(', ')}`
    try {
      await navigator.clipboard.writeText(text)
      toast(`Copied ${flagged.length} note${flagged.length === 1 ? '' : 's'}. Paste the list to Claude.`)
    } catch {
      toast.error('Could not copy. Select the list and copy it by hand.')
    }
  }

  return (
    <div>
      <PageHead
        title="New notes"
        lede="Notes that new releases brought in without an image of their own. Until theirs is made, each borrows a close note's image. Keep it, pick another, or flag the note for its own image."
      >
        {counts.own > 0 && (
          <Button variant="outline" onClick={copyFlagged}>
            <Copy /> Copy {num(counts.own)} flagged for Claude
          </Button>
        )}
      </PageHead>
      {error ? (
        <p className="rounded-xl border bg-card p-6 text-sm text-muted-foreground">{errorText(error, 'Could not load the new notes.')}</p>
      ) : loading && !data ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 3 }, (_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : notes.length === 0 ? (
        <div className="rounded-xl border bg-card px-6 py-14 text-center">
          <p className="font-medium">Every note has its own image.</p>
          <p className="mt-1 text-sm text-muted-foreground">Notes that new releases add will show up here.</p>
        </div>
      ) : (
        <>
          <div className="sticky top-0 z-10 -mx-1 border-b bg-background/90 px-1 py-3 backdrop-blur">
            <Segmented
              value={view}
              onChange={setView}
              label="Show"
              options={[
                { value: 'review', label: `To review ${num(counts.review)}` },
                { value: 'keep', label: `Stand-in kept ${num(counts.keep)}` },
                { value: 'own', label: `Needs own image ${num(counts.own)}` },
                { value: 'all', label: `All ${num(counts.all)}` },
              ]}
            />
          </div>
          {list.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted-foreground">{view === 'review' ? 'Nothing left to review.' : 'Nothing here.'}</p>
          ) : (
            list.map((n) => <Row key={n.slug} n={n} onDecide={decide} />)
          )}
          {view !== 'review' && counts.keep + counts.own > 0 && (
            <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Undo2 className="size-3.5" /> Click a highlighted button again to undo.
            </p>
          )}
        </>
      )}
    </div>
  )
}
