// New releases -> Backlog and Changes to review.
// Backlog: perfumes (live on the site or still in review) that miss a field. Research keeps looking for it at every run,
// waiting longer after each empty search; notes are only ever stopped by you, the other fields stop by themselves after
// a few empty searches. Select perfumes to stop (or resume) the search.
// Changes to review: research findings that would change something a live perfume already shows. Blanks are filled
// automatically; anything that changes an existing value waits here.
import { useCallback, useEffect, useState } from 'react'
import { Check, ExternalLink, Pause, Play, X } from 'lucide-react'
import { toast } from 'sonner'
import { errorText } from '@/lib/api'
import { cn } from '@/lib/utils'
import { Segmented } from '@/components/segmented'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Skeleton } from '@/components/ui/skeleton'
import { admin, ago, num, useLoad, type BacklogCounts, type BacklogItem, type BacklogPage, type DiscItem, type DiscNotes, type GapField, type GapInfo, type PendingChange, type PendingField } from './data'
import { Bottle } from './discovery-card'
import { Muted } from './parts'

const FIELDS: { value: GapField; label: string; hint: string }[] = [
  { value: 'notes', label: 'Notes', hint: 'Fewer than 3 notes. Research keeps looking until you stop it: some houses never publish their notes, and the perfume stays on the site either way.' },
  { value: 'image', label: 'Image', hint: 'No bottle image. Each one research finds is checked by eye (a vision model) before it goes on the site.' },
  { value: 'perfumers', label: 'Perfumer', hint: 'No perfumer named. Many houses never say who made a scent, so this stops by itself after 3 empty searches.' },
  { value: 'release_date', label: 'Release date', hint: 'No release year. Stops by itself after 3 empty searches.' },
  { value: 'gender', label: 'Gender', hint: 'Not marked women, men or unisex. Stops by itself after 3 empty searches.' },
]
type Scope = 'live' | 'queue' | 'all'
type Status = 'all' | 'searching' | 'stopped'

const inDays = (ts: number) => {
  const d = Math.ceil((ts - Date.now() / 1000) / 86400)
  return d <= 0 ? 'at the next run' : d === 1 ? 'in a day' : `in ${d} days`
}

function searchLine(g: GapInfo) {
  const tries = g.attempts ? `Searched ${g.attempts === 1 ? 'once' : `${g.attempts} times`}${g.last_at ? `, last ${ago(g.last_at)}` : ''}` : 'Not searched yet'
  if (g.stopped === 'owner') return `${tries} · stopped by you`
  if (g.stopped === 'auto') return `${tries} · stopped: nothing found`
  return `${tries} · next search ${g.next_at ? inDays(g.next_at) : 'at the next run'}`
}

// ---- backlog ----------------------------------------------------------------------------------------------------------

export function Backlog({ counts, onChanged }: { counts?: BacklogCounts; onChanged: () => void }) {
  const [field, setField] = useState<GapField>('notes')
  const [scope, setScope] = useState<Scope>('live')
  const [status, setStatus] = useState<Status>('all')
  const page = useLoad<BacklogPage>('/discovery/backlog', { field, scope, status })
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [busy, setBusy] = useState(false)
  const c = page.data?.counts ?? counts
  const list = page.data?.items
  useEffect(() => setSelected(new Set()), [field, scope, status])

  const toggle = useCallback((id: number, on: boolean) => {
    setSelected((cur) => {
      const next = new Set(cur)
      if (on) next.add(id)
      else next.delete(id)
      return next
    })
  }, [])

  const setStop = async (stop: boolean) => {
    setBusy(true)
    try {
      const r = await admin.post<{ changed: number }>('/discovery/backlog/stop', { ids: [...selected], field, stop })
      const what = FIELDS.find((f) => f.value === field)!.label.toLowerCase()
      toast.success(stop ? `Stopped searching for the ${what} of ${num(r.changed)}.` : `Research looks for the ${what} of ${num(r.changed)} again at the next run.`)
      setSelected(new Set())
      page.reload()
      onChanged()
    } catch (e) {
      toast.error(errorText(e, 'That did not work.'))
    } finally {
      setBusy(false)
    }
  }

  const fieldInfo = FIELDS.find((f) => f.value === field)!
  const allOn = !!list?.length && list.every((i) => selected.has(i.id))
  const picked = (list || []).filter((i) => selected.has(i.id))
  const anyStopped = picked.some((i) => i.gap.stopped)
  const anySearching = picked.some((i) => !i.gap.stopped)

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Segmented<GapField>
          label="Missing field"
          value={field}
          onChange={setField}
          options={FIELDS.map((f) => {
            const n = c?.[f.value]
            const shown = n ? (scope === 'live' ? n.live : scope === 'queue' ? n.queue : n.live + n.queue) : undefined
            return {
              value: f.value,
              label: (
                <>
                  {f.label}
                  {shown !== undefined && <span className="min-w-5 rounded-full bg-foreground/[0.07] px-1.5 py-px text-center font-mono text-[11px] leading-4 text-muted-foreground tabular-nums">{num(shown)}</span>}
                </>
              ),
            }
          })}
        />
      </div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Segmented<Scope>
          label="Where"
          size="sm"
          value={scope}
          onChange={setScope}
          options={[
            { value: 'live', label: 'On the site' },
            { value: 'queue', label: 'In review' },
            { value: 'all', label: 'Both' },
          ]}
        />
        <Segmented<Status>
          label="Search status"
          size="sm"
          value={status}
          onChange={setStatus}
          options={[
            { value: 'all', label: 'All' },
            { value: 'searching', label: 'Searching' },
            { value: 'stopped', label: 'Stopped' },
          ]}
        />
        {!!list?.length && (
          <label className="flex cursor-pointer items-center gap-2 px-1 text-sm text-muted-foreground">
            <Checkbox checked={allOn ? true : selected.size ? 'indeterminate' : false} onCheckedChange={(v) => setSelected(v === true ? new Set(list.map((i) => i.id)) : new Set())} aria-label={`Select all ${list.length}`} />
            Select all
            <span className="font-mono text-xs tabular-nums">{num(list.length)}</span>
          </label>
        )}
      </div>
      <p className="mb-4 max-w-3xl text-sm text-muted-foreground">{fieldInfo.hint}</p>

      {!list && !page.error && (
        <div className="flex flex-col gap-px overflow-hidden rounded-xl border" aria-busy="true">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-[60px] w-full rounded-none" />
          ))}
        </div>
      )}
      {!!page.error && !list && (
        <div className="rounded-xl border bg-card">
          <Muted>{errorText(page.error, "Couldn't load the backlog.")}</Muted>
        </div>
      )}
      {list?.length === 0 && (
        <div className="rounded-xl border bg-card">
          <Muted>{status === 'stopped' ? 'Nothing stopped here.' : `Nothing ${scope === 'queue' ? 'in review' : 'on the site'} is missing this.`}</Muted>
        </div>
      )}
      {!!list?.length && (
        <ol className={cn('divide-y rounded-xl border bg-card transition-opacity', page.loading && 'opacity-60')} aria-label="Backlog">
          {list.map((it) => (
            <li key={it.id}>
              <BacklogRow item={it} field={field} selected={selected.has(it.id)} onSelect={toggle} />
            </li>
          ))}
        </ol>
      )}

      {selected.size > 0 && (
        <div className="sticky bottom-3 z-30 mt-4 flex flex-wrap items-center gap-2 rounded-xl border bg-card p-2.5 pl-4 shadow-lg" role="region" aria-label="Selected perfumes">
          <span className="mr-auto text-sm font-medium" aria-live="polite">
            {num(selected.size)} selected
          </span>
          {anySearching && (
            <Button size="sm" variant="outline" disabled={busy} onClick={() => void setStop(true)}>
              <Pause />
              Stop searching
            </Button>
          )}
          {anyStopped && (
            <Button size="sm" disabled={busy} onClick={() => void setStop(false)}>
              <Play />
              Search again
            </Button>
          )}
          <Button size="sm" variant="ghost" onClick={() => setSelected(new Set())}>
            Clear selection
          </Button>
        </div>
      )}
    </div>
  )
}

function BacklogRow({ item, field, selected, onSelect }: { item: BacklogItem; field: GapField; selected: boolean; onSelect: (id: number, on: boolean) => void }) {
  const live = item.state === 'published'
  const since = live
    ? item.days_live === 0
      ? 'On the site since today'
      : `On the site ${num(item.days_live)} day${item.days_live === 1 ? '' : 's'}`
    : `In review since ${ago(item.created_at)}`
  return (
    <label className="flex cursor-pointer items-center gap-3 px-3 py-2.5 sm:px-4">
      <Checkbox checked={selected} onCheckedChange={(v) => onSelect(item.id, v === true)} aria-label={`Select ${item.name}`} />
      <Bottle item={{ image: item.image, missing: field === 'image' ? ['image'] : [], brand: item.brand, name: item.name }} compact className="w-10 shrink-0" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">
          {item.name}
          {item.concentration && <span className="font-normal text-muted-foreground"> · {item.concentration}</span>}
        </span>
        <span className="block truncate text-xs text-muted-foreground">
          {item.brand}
          {field === 'notes' && <> · {item.note_count ? `${num(item.note_count)} note${item.note_count === 1 ? '' : 's'}` : 'no notes'}</>}
        </span>
      </span>
      <span className="hidden min-w-0 shrink-0 flex-col items-end text-right text-xs sm:flex">
        <span className={cn('font-medium', live && (item.days_live ?? 0) >= 30 && 'text-warning')}>{since}</span>
        <span className="text-muted-foreground">{searchLine(item.gap)}</span>
      </span>
      <span className="flex shrink-0 flex-col items-end text-right text-[11px] text-muted-foreground sm:hidden">
        <span>{live ? `${num(item.days_live)} d live` : 'in review'}</span>
        <span>{item.gap.stopped ? 'stopped' : `${item.gap.attempts}×`}</span>
      </span>
    </label>
  )
}

// ---- changes to review (live perfumes) -----------------------------------------------------------------------------------

const FIELD_LABEL: Record<PendingField, string> = { notes: 'Notes', perfumers: 'Perfumers', release_date: 'Release date', gender: 'Gender', image_url: 'Image' }

const notesText = (n: Partial<DiscNotes>) =>
  (['top', 'middle', 'base', 'general'] as const)
    .filter((k) => n[k]?.length)
    .map((k) => `${k === 'general' ? '' : `${k[0].toUpperCase()}${k.slice(1)}: `}${n[k]!.join(', ')}`)
    .join(' · ') || 'none'

function currentText(it: DiscItem, f: PendingField) {
  if (f === 'notes') return notesText(it.notes)
  if (f === 'perfumers') return it.perfumers.join(', ') || 'none'
  if (f === 'image_url') return it.image ? 'an image' : 'no image'
  return (it[f] as string | null) || 'none'
}

function proposedText(f: PendingField, p: PendingChange) {
  if (f === 'notes') return notesText(p.value as Partial<DiscNotes>)
  if (Array.isArray(p.value)) return p.value.join(', ')
  return String(p.value)
}

const host = (u: string) => {
  try {
    return new URL(u).hostname.replace(/^www\./, '')
  } catch {
    return u
  }
}

export function PendingChanges({ onChanged }: { onChanged: () => void }) {
  const page = useLoad<{ items: DiscItem[] }>('/discovery/pending')
  const [busy, setBusy] = useState<string | null>(null)
  const decide = async (it: DiscItem, field: PendingField, accept: boolean) => {
    setBusy(`${it.id}:${field}`)
    try {
      await admin.post(`/discovery/items/${it.id}/pending`, { field, accept })
      toast.success(accept ? `Accepted for “${it.name}”.${field === 'image_url' ? '' : ' It shows on the site after the next deploy, in a couple of minutes.'}` : `Dismissed for “${it.name}”.`)
      page.reload()
      onChanged()
    } catch (e) {
      toast.error(errorText(e, 'That did not work.'))
    } finally {
      setBusy(null)
    }
  }
  const list = page.data?.items
  return (
    <div>
      <p className="mb-4 max-w-3xl text-sm text-muted-foreground">
        Research found these for perfumes already on the site. Empty fields are filled automatically; anything that would change what a perfume already shows, or a find research was unsure of, waits here for you.
      </p>
      {!list && !page.error && <Skeleton className="h-40 w-full rounded-xl" />}
      {!!page.error && !list && (
        <div className="rounded-xl border bg-card">
          <Muted>{errorText(page.error, "Couldn't load the changes.")}</Muted>
        </div>
      )}
      {list?.length === 0 && (
        <div className="rounded-xl border bg-card">
          <Muted>Nothing to review. Research has not found anything that would change a live perfume.</Muted>
        </div>
      )}
      {!!list?.length && (
        <ol className={cn('divide-y rounded-xl border bg-card', page.loading && 'opacity-60')} aria-label="Changes to review">
          {list.map((it) => (
            <li key={it.id} className="flex gap-3 px-3 py-3 sm:px-4">
              <Bottle item={it} compact className="w-12 shrink-0 self-start" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {it.name} <span className="font-normal text-muted-foreground">· {it.brand}</span>
                </p>
                <ul className="mt-2 flex flex-col gap-2.5">
                  {(Object.entries(it.pending) as [PendingField, PendingChange][]).map(([f, p]) => {
                    const key = `${it.id}:${f}`
                    return (
                      <li key={f} className="rounded-lg border bg-background p-2.5 text-sm">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-medium text-muted-foreground">
                              {FIELD_LABEL[f]} · found {ago(p.found_at)} · confidence {Math.round((p.confidence || 0) * 100)}%
                            </p>
                            <p className="mt-1 break-words">
                              <span className="text-muted-foreground line-through decoration-muted-foreground/50">{currentText(it, f)}</span>
                              <span className="mx-1.5 text-muted-foreground">→</span>
                              {f === 'image_url' ? (
                                <a href={String(p.value)} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 underline underline-offset-2">
                                  {host(String(p.value))} <ExternalLink className="size-3" />
                                </a>
                              ) : (
                                <span className="font-medium">{proposedText(f, p)}</span>
                              )}
                            </p>
                            {p.check && <p className="mt-1 text-xs text-muted-foreground">Image check: {p.check}</p>}
                            {!!p.sources?.length && (
                              <p className="mt-1 flex flex-wrap gap-x-2 text-xs text-muted-foreground">
                                {p.sources.map((u) => (
                                  <a key={u} href={u} target="_blank" rel="noreferrer noopener" className="underline underline-offset-2">
                                    {host(u)}
                                  </a>
                                ))}
                              </p>
                            )}
                          </div>
                          <div className="flex shrink-0 gap-1.5">
                            <Button size="sm" disabled={busy === key} onClick={() => void decide(it, f, true)}>
                              <Check />
                              Accept
                            </Button>
                            <Button size="sm" variant="outline" disabled={busy === key} onClick={() => void decide(it, f, false)}>
                              <X />
                              Dismiss
                            </Button>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
