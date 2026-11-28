// About: who Scent Atlas is, what it does and who its members are. The legal side lives on its own page (#/privacy).
import { useEffect, useState } from 'react'
import { Combine, FlaskConical, Layers, ListOrdered, Sparkles, Triangle, Users } from 'lucide-react'
import type { ViewProps } from '@/App'
import { api } from '@/lib/api'
import { Logo } from '@/components/brand'
import { Page } from '@/components/page'

const TOOLS = [
  { icon: Sparkles, title: 'Smells like', text: 'Pick a fragrance you love and see what smells like it, from close relatives to the dupes members voted for.', href: '#/like' },
  { icon: FlaskConical, title: 'Notes library', text: 'Every ingredient, what it smells like next to others, and the fragrances built around it.', href: '#/notes' },
  { icon: Layers, title: 'Layering', text: 'What to wear together, with combinations rated by the people who tried them.', href: '#/layering' },
  { icon: Triangle, title: 'Pyramid builder', text: 'Choose top, heart and base notes and get the fragrances closest to your idea.', href: '#/pyramid' },
  { icon: Combine, title: 'Combination search', text: 'Find the fragrances that contain exactly the notes you are after.', href: '#/combine' },
  { icon: ListOrdered, title: 'Your shelf', text: 'Keep what you own, have tried and want, and rank your collection head to head.', href: '#/collection' },
]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t py-9 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
      <h2 className="text-lg font-semibold tracking-[-0.02em]">{title}</h2>
      <div className="flex flex-col gap-4 text-[15.5px] leading-relaxed text-muted-foreground">{children}</div>
    </section>
  )
}

export default function AboutView(_: ViewProps) {
  const [stats, setStats] = useState<{ perfumes: number; notes: number } | null>(null)
  useEffect(() => {
    let dead = false
    api
      .get('/api/status')
      .then((r) => !dead && setStats({ perfumes: r.perfumes, notes: r.notes }))
      .catch(() => {})
    return () => {
      dead = true
    }
  }, [])
  const fmt = (n: number) => n.toLocaleString('en-US')

  return (
    <Page className="max-w-4xl">
      <header className="flex flex-col items-start gap-5 pb-10 sm:pt-4">
        <Logo size={52} />
        <h1 className="max-w-2xl text-[34px] leading-[1.05] font-semibold tracking-[-0.035em] text-balance sm:text-[46px]">
          A home for people who love <span className="font-serif text-[1.08em] font-normal italic">fragrance.</span>
        </h1>
        <p className="max-w-2xl text-[17px] leading-relaxed text-muted-foreground">
          Scent Atlas maps the world of perfume: the fragrances, the notes inside them and how they relate to each other. It is also a place to keep your own
          collection, rank it and see what the people you know are wearing.
        </p>
        <dl className="mt-2 grid w-full max-w-xl grid-cols-3 gap-4 border-t pt-6">
          {[
            [stats ? fmt(stats.perfumes) : '140,000+', 'fragrances'],
            [stats ? fmt(stats.notes) : '2,900+', 'notes'],
            ['Free', 'to explore'],
          ].map(([n, label]) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd className="font-mono text-[22px] leading-none font-semibold tracking-[-0.03em] text-foreground tabular-nums sm:text-[26px]">{n}</dd>
              <dd className="mt-1.5 text-[13px] text-muted-foreground">{label}</dd>
            </div>
          ))}
        </dl>
      </header>

      <Section title="Who we are">
        <p>
          Scent Atlas is an independent project, made by fragrance lovers for fragrance lovers. We started it because finding your next perfume usually means
          scrolling through endless reviews, when what you really want to know is simple: what does it smell like, what is it close to, and what would go well
          with what I already own?
        </p>
        <p>
          We don't sell perfume, and no brand pays to be featured. What you see comes from the catalogue and from what members own, rate and vote for.
        </p>
      </Section>

      <Section title="What you can do">
        <div className="grid gap-3 sm:grid-cols-2">
          {TOOLS.map((t) => (
            <a key={t.title} href={t.href} className="group flex gap-3 rounded-xl border bg-card p-4 transition-shadow hover:shadow-md">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border bg-background text-foreground">
                <t.icon className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold text-foreground">{t.title}</span>
                <span className="mt-0.5 block text-[13.5px] leading-snug">{t.text}</span>
              </span>
            </a>
          ))}
        </div>
      </Section>

      <Section title="Our members">
        <p>
          Our members are collectors with a hundred bottles and people buying their first. They build shelves that grow from a single ledge into a display
          wall, settle their rankings one duel at a time, review what they wear and rate layering ideas so the next person knows what works.
        </p>
        <p className="flex items-start gap-3">
          <Users className="mt-1 size-4 shrink-0 text-foreground" />
          <span>
            Friends can visit each other's shelves and see what their circle loves most. Collections are private to you and your friends; reviews are public.
          </span>
        </p>
        <p>
          Browsing and searching never need an account. Making one is free and lets you keep your shelf, rank it and follow friends.
        </p>
      </Section>

      <footer className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-6 text-sm text-muted-foreground">
        <a href="#/privacy" className="font-medium text-foreground underline decoration-border underline-offset-[3px] hover:decoration-foreground">
          Privacy policy
        </a>
        <span>Perfume names, brands and bottle images belong to their respective owners. Scent Atlas is not affiliated with any brand.</span>
      </footer>
    </Page>
  )
}
