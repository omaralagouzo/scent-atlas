// Phones: a floating Liquid Glass tab bar at the bottom (Home, Discover, My Collection, Friends, Marketplace).
// Discover opens a glass sheet with the exploring tools. Hidden from md up, where the header carries the nav.
import { useState } from 'react'
import { Compass } from 'lucide-react'
import { motion } from 'motion/react'
import { go, useLocation } from '@/lib/router'
import { useFriends } from '@/lib/social'
import { cn } from '@/lib/utils'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { DISCOVER, HOME, MAIN, type NavItem } from './nav'

const short: Record<string, string> = { '/collection': 'Shelf', '/market': 'Market', '/friends': 'Friends', '/home': 'Home' }

export function BottomNav() {
  const { path } = useLocation()
  const incoming = useFriends()?.incoming.length || 0
  const [discover, setDiscover] = useState(false)
  const tabs: NavItem[] = [HOME, ...MAIN.filter((n) => n.href !== '/people')]
  const inDiscover = DISCOVER.some((n) => n.match(path)) || path.startsWith('/people')
  const items: (NavItem | 'discover')[] = [tabs[0], 'discover', ...tabs.slice(1)]
  const current = discover ? 'discover' : inDiscover ? 'discover' : tabs.find((t) => t.match(path))?.href

  return (
    <>
      <nav
        aria-label="Main"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-[max(10px,env(safe-area-inset-bottom))] md:hidden"
      >
        <div className="glass pointer-events-auto flex w-full max-w-[440px] items-stretch gap-0.5 rounded-[30px] p-1.5">
          {items.map((it) => {
            const key = it === 'discover' ? 'discover' : it.href
            const on = current === key
            const Icon = it === 'discover' ? Compass : it.icon
            const label = it === 'discover' ? 'Discover' : short[it.href] || it.label
            const badge = it !== 'discover' && it.href === '/friends' && incoming > 0
            const cls = 'relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-[24px] py-1.5 text-[10.5px] font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50'
            const body = (
              <>
                {on && <motion.span layoutId="tab-lens" className="glass-lens absolute inset-0 rounded-[24px]" transition={{ type: 'spring', bounce: 0.22, duration: 0.5 }} />}
                <span className="relative">
                  <Icon className={cn('size-[22px]', on ? 'text-foreground' : 'text-foreground/60')} strokeWidth={on ? 2.2 : 1.8} />
                  {badge && <span className="absolute -top-1 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 font-mono text-[10px] leading-none font-semibold text-brand-foreground">{incoming}</span>}
                </span>
                <span className={cn('relative truncate', on ? 'text-foreground' : 'text-foreground/60')}>{label}</span>
              </>
            )
            return it === 'discover' ? (
              <button key={key} type="button" className={cls} aria-expanded={discover} aria-haspopup="dialog" onClick={() => setDiscover(true)}>
                {body}
              </button>
            ) : (
              <a key={key} href={`#${it.href}`} className={cls} aria-current={on ? 'page' : undefined}>
                {body}
              </a>
            )
          })}
        </div>
      </nav>
      <Sheet open={discover} onOpenChange={setDiscover}>
        <SheetContent side="bottom" showCloseButton={false} className="glass inset-x-2 bottom-[max(10px,env(safe-area-inset-bottom))] gap-1 rounded-[30px] border p-2 pb-3 md:hidden">
          <span className="mx-auto mt-1 mb-1 h-1 w-9 rounded-full bg-foreground/20" aria-hidden="true" />
          <SheetTitle className="px-3 text-[15px]">Discover</SheetTitle>
          <SheetDescription className="sr-only">The exploring tools</SheetDescription>
          {[...DISCOVER, MAIN.find((n) => n.href === '/people')!].map((n) => (
            <button
              key={n.href}
              onClick={() => (setDiscover(false), go(n.href))}
              className={cn('flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors hover:bg-foreground/5', n.match(path) && 'glass-lens')}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl border bg-card/70">
                <n.icon className="size-[18px]" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[15px] font-medium">{n.label}</span>
                {n.hint && <span className="truncate text-xs text-muted-foreground">{n.hint}</span>}
              </span>
            </button>
          ))}
        </SheetContent>
      </Sheet>
    </>
  )
}
