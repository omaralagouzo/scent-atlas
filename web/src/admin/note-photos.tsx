// Note photos: each note's current (Fragrantica) image next to a freely licensed photo that allows commercial use,
// found on Wikipedia / Wikimedia Commons by pipeline/find_free_note_images.py. The owner keeps one candidate or rejects
// them; rejected notes and notes without a usable photo collect in the "To generate" list at the end.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ExternalLink, Search, Undo2, X } from 'lucide-react'
import { toast } from 'sonner'
import { errorText } from '@/lib/api'
import { cn } from '@/lib/utils'
import { Segmented } from '@/components/segmented'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { admin, num, useLoad } from './data'
import { PageHead } from './parts'

interface Cand {
  thumb: string
  page: string
  file: string
  licence: string
  licence_url?: string
  artist: string
  match: string
  wikidata?: string
  attribution: boolean
}
interface NoteCand {
  slug: string
  name: string
  family?: string
  count: number
  old: string | null
  abstract: boolean
  new: Cand | null
  alts: Cand[]
}
interface Decision {
  verdict: 'keep' | 'reject'
  file: string | null
}
interface Payload {
  meta: { generated?: string; source?: string }
  notes: NoteCand[]
  decisions: Record<string, Decision>
}

const MATCH: Record<string, [string, boolean]> = {
  hint: ['Hand-picked article', false],
  exact: ['Matched by name', false],
  base: ['Matched without the qualifier', true],
  relative: ['Related species: check', true],
}
const PAGE = 40
type Tab = 'review' | 'check' | 'keep' | 'reject' | 'all'

const cands = (n: NoteCand) => (n.new ? [n.new, ...n.alts] : [])
const needsCheck = (n: NoteCand) => !!n.new && (MATCH[n.new.match]?.[1] ?? true)

/** An image cell: the photo, or a quiet placeholder when there is none / it fails to load. */
function Cell({ src, alt, size = 'lg' }: { src: string | null; alt: string; size?: 'lg' | 'sm' }) {
  const [broken, setBroken] = useState(false)
  const box = size === 'lg' ? 'size-32 sm:size-36 rounded-xl' : 'size-11 rounded-lg'
  if (!src || broken)
    return <div className={cn(box, 'grid shrink-0 place-items-center border bg-muted text-center text-[11px] text-muted-foreground')}>{size === 'lg' ? 'No photo' : ''}</div>
  return <img src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} className={cn(box, 'shrink-0 border bg-muted object-cover')} />
}

function Row({ n, decision, onDecide }: { n: NoteCand; decision?: Decision; onDecide: (slug: string, verdict: 'keep' | 'reject' | null, file?: string) => void }) {
  const all = cands(n)
  const [pick, setPick] = useState(() => Math.max(0, all.findIndex((c) => c.file === decision?.file)))
  const c = all[pick] || all[0]
  const [label, warn] = MATCH[c.match] || ['Matched', true]
  const kept = decision?.verdict === 'keep' && decision.file === c.file
  return (
    <div className={cn('grid gap-4 border-b py-5 md:grid-cols-[minmax(0,1fr)_auto_auto_minmax(0,1.3fr)] md:items-center', decision?.verdict === 'keep' && 'bg-success/5', decision?.verdict === 'reject' && 'bg-destructive/5')}>
      <div className="min-w-0">
        <div className="text-base font-semibold tracking-[-0.01em] break-words">{n.name}</div>
        <p className="text-xs text-muted-foreground">
          {n.family || 'other'} · in <span className="font-mono text-foreground">{num(n.count)}</span> perfumes
        </p>
      </div>
      <div className="flex gap-4 md:contents">
        <figure className="flex flex-col items-center gap-1.5">
          <Cell src={n.old} alt={`Current photo of ${n.name}`} />
          <figcaption className="text-[11px] tracking-wide text-muted-foreground uppercase">Now</figcaption>
        </figure>
        <figure className="flex flex-col items-center gap-1.5">
          <Cell key={c.file} src={c.thumb} alt={`New photo of ${n.name}`} />
          <figcaption className="text-[11px] tracking-wide text-muted-foreground uppercase">New</figcaption>
        </figure>
      </div>
      <div className="flex min-w-0 flex-col gap-2.5">
        <div className="flex flex-wrap gap-1.5 text-xs">
          <span className={cn('rounded-full px-2 py-0.5', warn ? 'bg-warning/15 text-warning' : 'bg-muted')}>{label}</span>
          <span className="rounded-full bg-muted px-2 py-0.5 font-mono">{c.licence}</span>
          {!c.attribution && <span className="rounded-full bg-muted px-2 py-0.5">No credit needed</span>}
        </div>
        <div className="text-xs break-words text-muted-foreground">
          Photo by {c.artist} ·{' '}
          <a href={c.page} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-foreground underline decoration-border underline-offset-2 hover:decoration-foreground">
            {c.file.replace(/^File:/, '')}
            <ExternalLink className="size-3" />
          </a>
        </div>
        {all.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Other candidate photos">
            {all.map((x, i) => (
              <button
                key={x.file}
                type="button"
                onClick={() => setPick(i)}
                aria-pressed={i === pick}
                title={x.file.replace(/^File:/, '')}
                className={cn('rounded-lg ring-offset-2 ring-offset-background outline-none focus-visible:ring-2 focus-visible:ring-ring', i === pick && 'ring-2 ring-foreground')}
              >
                <Cell src={x.thumb} alt="" size="sm" />
              </button>
            ))}
            <p className="text-xs text-muted-foreground">{all.length} candidates</p>
          </div>
        )}
        <div className="flex gap-2">
          <Button size="sm" variant={kept ? 'default' : 'outline'} className={cn('flex-1', kept && 'bg-success text-white hover:bg-success/90')} onClick={() => onDecide(n.slug, kept ? null : 'keep', c.file)}>
            <Check /> {kept ? 'Kept' : 'Keep this photo'}
          </Button>
          <Button size="sm" variant={decision?.verdict === 'reject' ? 'destructive' : 'outline'} className="flex-1" onClick={() => onDecide(n.slug, decision?.verdict === 'reject' ? null : 'reject')}>
            <X /> {decision?.verdict === 'reject' ? 'Rejected' : 'Reject'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export function NotePhotos() {
  const { data, error, loading } = useLoad<Payload>('/note-photos')
  const [decisions, setDecisions] = useState<Record<string, Decision>>({})
  const [tab, setTab] = useState<Tab>('review')
  const [q, setQ] = useState('')
  const [shown, setShown] = useState(PAGE)
  const [confirmAll, setConfirmAll] = useState(false)
  const more = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (data) setDecisions(data.decisions)
  }, [data])

  const notes = useMemo(() => data?.notes || [], [data])
  const found = useMemo(() => notes.filter((n) => n.new), [notes])
  const verdict = (n: NoteCand) => decisions[n.slug]?.verdict
  const counts = {
    review: found.filter((n) => !verdict(n)).length,
    check: found.filter((n) => needsCheck(n) && !verdict(n)).length,
    keep: found.filter((n) => verdict(n) === 'keep').length,
    reject: found.filter((n) => verdict(n) === 'reject').length,
    all: found.length,
  }
  const list = useMemo(() => {
    let l = found
    if (tab === 'review') l = l.filter((n) => !verdict(n))
    if (tab === 'check') l = l.filter((n) => needsCheck(n) && !verdict(n))
    if (tab === 'keep') l = l.filter((n) => verdict(n) === 'keep')
    if (tab === 'reject') l = l.filter((n) => verdict(n) === 'reject')
    const s = q.trim().toLowerCase()
    return s ? l.filter((n) => n.name.toLowerCase().includes(s)) : l
  }, [found, decisions, tab, q]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const el = more.current
    if (!el) return
    const io = new IntersectionObserver((es) => es[0].isIntersecting && setShown((s) => s + PAGE), { rootMargin: '800px' })
    io.observe(el)
    return () => io.disconnect()
  }, [list.length])

  async function decide(slug: string, v: 'keep' | 'reject' | null, file?: string) {
    const prev = decisions[slug]
    setDecisions((d) => {
      const next = { ...d }
      if (v) next[slug] = { verdict: v, file: v === 'keep' ? file || null : null }
      else delete next[slug]
      return next
    })
    try {
      await admin.post(`/note-photos/${encodeURIComponent(slug)}`, { verdict: v, file: v === 'keep' ? file : null })
    } catch (e) {
      setDecisions((d) => ({ ...d, ...(prev ? { [slug]: prev } : {}) }))
      toast.error(errorText(e, 'Could not save that decision.'))
    }
  }

  async function keepAllShown() {
    const todo = list.slice(0, shown).filter((n) => !verdict(n) && n.new)
    setConfirmAll(false)
    for (const n of todo) await decide(n.slug, 'keep', n.new!.file)
    toast(`Kept ${todo.length} photos.`)
  }

  const none = notes.filter((n) => !n.new && !n.abstract)
  const abstract = notes.filter((n) => !n.new && n.abstract)
  const rejected = found.filter((n) => verdict(n) === 'reject')
  const toGenerate = none.length + abstract.length + rejected.length

  return (
    <div>
      <PageHead
        title="Note photos"
        lede="Each note's current Fragrantica image next to a freely licensed photo that allows commercial use (Wikipedia and Wikimedia Commons, licence checked per file). Keep one or reject; rejected and unmatched notes are listed at the end for generated artwork."
      />
      {error ? (
        <p className="rounded-xl border bg-card p-6 text-sm text-muted-foreground">{errorText(error, 'Could not load the note photos.')}</p>
      ) : loading && !data ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-40 rounded-xl" />
          ))}
        </div>
      ) : (
        <>
          <div className="mb-5 flex flex-wrap gap-2 text-sm">
            {[
              [num(notes.length), 'notes'],
              [num(found.length), 'free photos found'],
              [num(counts.keep), 'kept'],
              [num(counts.reject), 'rejected'],
              [num(counts.review), 'left to review'],
              [num(toGenerate), 'to generate'],
            ].map(([n, l]) => (
              <span key={l} className="flex items-baseline gap-1.5 rounded-full border bg-card px-3 py-1.5">
                <b className="font-mono font-medium">{n}</b>
                <span className="text-muted-foreground">{l}</span>
              </span>
            ))}
          </div>

          <div className="sticky top-0 z-10 -mx-1 flex flex-wrap items-center gap-3 border-b bg-background/90 px-1 py-3 backdrop-blur">
            <Segmented
              value={tab}
              onChange={(v) => (setTab(v as Tab), setShown(PAGE))}
              options={[
                { value: 'review', label: `To review ${num(counts.review)}` },
                { value: 'check', label: `Check closely ${num(counts.check)}` },
                { value: 'keep', label: `Kept ${num(counts.keep)}` },
                { value: 'reject', label: `Rejected ${num(counts.reject)}` },
                { value: 'all', label: `All ${num(counts.all)}` },
              ]}
            />
            <div className="relative min-w-[200px] flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={q} onChange={(e) => (setQ(e.target.value), setShown(PAGE))} placeholder="Find a note" className="pl-9" aria-label="Find a note" />
            </div>
          </div>

          {list.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted-foreground">{tab === 'review' ? 'Everything has been reviewed.' : 'Nothing here.'}</p>
          ) : (
            list.slice(0, shown).map((n) => <Row key={n.slug} n={n} decision={decisions[n.slug]} onDecide={decide} />)
          )}
          <div ref={more} className="flex flex-wrap justify-center gap-2 py-6">
            {list.length > shown && (
              <Button variant="outline" onClick={() => setShown((s) => s + PAGE)}>
                Show more ({num(list.length - shown)} left)
              </Button>
            )}
            {(tab === 'review' || tab === 'check') && list.slice(0, shown).length > 0 && (
              <Button variant={confirmAll ? 'default' : 'outline'} onClick={() => (confirmAll ? keepAllShown() : setConfirmAll(true))}>
                <Check /> {confirmAll ? `Click again to keep all ${Math.min(shown, list.length)} shown` : 'Keep all shown'}
              </Button>
            )}
          </div>

          <section className="mt-10 border-t-2 border-foreground pt-6" aria-labelledby="gen-h">
            <h2 id="gen-h" className="text-xl font-semibold tracking-[-0.02em]">
              To generate <span className="font-mono text-base font-normal text-muted-foreground">{num(toGenerate)}</span>
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">These notes get generated artwork instead of a photo.</p>
            {[
              ['Rejected by you', rejected, true],
              ['No usable free photo found', none, false],
              ['Ideas, accords and lab molecules (nothing to photograph)', abstract, false],
            ].map(([title, l, undo]) =>
              (l as NoteCand[]).length ? (
                <div key={title as string} className="mt-6">
                  <h3 className="mb-2.5 flex items-baseline gap-2 text-sm font-semibold">
                    {title as string} <span className="font-mono text-xs font-normal text-muted-foreground">{num((l as NoteCand[]).length)}</span>
                  </h3>
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-2">
                    {(l as NoteCand[]).map((n) => (
                      <div key={n.slug} className="flex min-w-0 items-center gap-2.5 rounded-xl border bg-card p-2">
                        <Cell src={n.old} alt="" size="sm" />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-medium" title={n.name}>
                            {n.name}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {n.family || 'other'} · <span className="font-mono">{num(n.count)}</span>
                          </p>
                        </div>
                        {undo && (
                          <Button size="icon-sm" variant="ghost" onClick={() => decide(n.slug, null)} aria-label={`Undo reject of ${n.name}`} title="Undo">
                            <Undo2 />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null,
            )}
          </section>
        </>
      )}
    </div>
  )
}
