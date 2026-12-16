// The home page's search box: perfumes, brands and notes as you type, keyboard navigable.
import { useEffect, useRef, useState } from 'react'
import { Loader2, Search } from 'lucide-react'
import { api } from '@/lib/api'
import { go, openPerfume } from '@/lib/router'
import { compact } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Note, Perfume } from '@/lib/types'
import { Input } from '@/components/ui/input'
import { BottleThumb, NoteImg } from '@/components/media'
import { brandHref } from '@/components/brandtags'

// ---------------------------------------------------------------- the big search box
type Hit = { kind: 'perfume'; p: Perfume } | { kind: 'note'; n: Note } | { kind: 'brand'; b: { name: string; count: number } }

export function HomeSearch({ big = true }: { big?: boolean }) {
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
        placeholder={big ? "Search 140,000 perfumes, brands and notes…" : "Search perfumes, notes…"}
        className={cn('rounded-2xl border-border/80 bg-card shadow-sm', big ? 'h-14 pl-12 text-[17px] md:text-[17px]' : 'h-[42px] pl-10 text-[16px] md:text-[15px]')}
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
