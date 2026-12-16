// The welcome page: what signed-out visitors see first. A story-style carousel of seven chapters (what Scent Atlas
// is, the shelf, rankings, friends, smells like, layering, join) that plays by itself, can be swiped or tapped
// through, pauses while held, and ends on the sign-up card. Phones get a full-screen story; wide screens a split
// layout with the chapter list. Motion: expo/quart curves and springs (motion), masked word reveals, scenes that
// cross-fade through depth (scale + blur) in the swipe direction.
import '@fontsource/instrument-serif/latin-400-italic.css'
import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, animate, motion, useMotionValue, useReducedMotion, type AnimationPlaybackControls, type MotionValue } from 'motion/react'
import { ChevronLeft, ChevronRight, Mail, Pause, Play, X } from 'lucide-react'
import { toast } from 'sonner'
import type { ViewProps } from '@/App'
import { cn } from '@/lib/utils'
import { go } from '@/lib/router'
import { authDialog, useSession } from '@/lib/store'
import { AUTH_PROBLEMS, continueWithGoogle } from '@/lib/signup'
import { GoogleG, NewsletterConsent } from '@/components/signup'
import { Logo, Wordmark } from '@/components/brand'
import { ALL_IMAGES } from '@/components/welcome/data'
import { EASE_IN, EASE_OUT } from '@/components/welcome/kit'
import { CollectionScene, FriendsScene, IntroScene, JoinScene, LayeringScene, RankScene, SmellsScene } from '@/components/welcome/scenes'

type Word = string | { em: string }

interface Chapter {
  key: string
  label: string
  title: Word[]
  body: string
  Scene: React.ComponentType
  /** seconds on screen before moving on (0: the end card waits) */
  dur: number
  /** page tint behind everything */
  tint: string
}

const CHAPTERS: Chapter[] = [
  {
    key: 'intro',
    label: 'Scent Atlas',
    title: ['Every', 'fragrance,', { em: 'mapped.' }],
    body: 'Explore 140,000 perfumes and their notes, find what smells alike, and build a shelf your friends can see.',
    Scene: IntroScene,
    dur: 6,
    tint: 'var(--ember-500)',
  },
  {
    key: 'collection',
    label: 'Collection',
    title: ['Your', 'shelf,', { em: 'in' }, { em: 'your' }, { em: 'pocket.' }],
    body: 'Mark what you own, have tried or want. Your bottles stand on a lit display shelf that levels up as it grows.',
    Scene: CollectionScene,
    dur: 6,
    tint: '#b88b58',
  },
  {
    key: 'rank',
    label: 'Rankings',
    title: ['Rank', 'them', { em: 'head' }, { em: 'to' }, { em: 'head.' }],
    body: 'Quick this-or-that duels sort your collection into a podium, a top 10 and a full ranking.',
    Scene: RankScene,
    dur: 6,
    tint: 'var(--gold)',
  },
  {
    key: 'friends',
    label: 'Friends',
    title: ['See', 'what', 'your', { em: 'circle' }, 'loves.'],
    body: 'Add friends, visit their shelves and see the bottles your whole circle owns and loves most.',
    Scene: FriendsScene,
    dur: 7,
    tint: 'var(--chart-3)',
  },
  {
    key: 'smells',
    label: 'Smells like',
    title: ['Find', 'what', { em: 'smells' }, { em: 'like' }, 'it.'],
    body: 'Pick a fragrance you love. See its notes, its closest matches and the dupes the community voted for.',
    Scene: SmellsScene,
    dur: 6.5,
    tint: 'var(--chart-5)',
  },
  {
    key: 'layering',
    label: 'Layering',
    title: ['Wear', 'two.', { em: 'Smell' }, { em: 'new.' }],
    body: 'Layering ideas rated by the community, and a pyramid builder that finds fragrances from the notes you pick.',
    Scene: LayeringScene,
    dur: 6,
    tint: 'var(--chart-2)',
  },
  {
    key: 'join',
    label: 'Join',
    title: ['Your', 'scent', 'story', { em: 'starts' }, { em: 'here.' }],
    body: 'Make an account to build your shelf, rank your favourites and follow friends. Browsing never needs one.',
    Scene: JoinScene,
    dur: 0,
    tint: 'var(--ember-500)',
  },
]
const LAST = CHAPTERS.length - 1
const pad = (n: number) => String(n).padStart(2, '0')

// scenes travel through depth in the direction of travel: in from behind-and-ahead, out towards the viewer's back
const sceneVariants = {
  enter: (d: number) => ({ x: `${d * 22}%`, scale: 1.08, opacity: 0, filter: 'blur(16px)' }),
  center: { x: '0%', scale: 1, opacity: 1, filter: 'blur(0px)', transition: { duration: 1.05, ease: EASE_OUT } },
  exit: (d: number) => ({ x: `${d * -16}%`, scale: 0.9, opacity: 0, filter: 'blur(10px)', transition: { duration: 0.6, ease: [0.5, 0, 0.75, 0] as const } }),
}

/** headline: each word rises out of its own mask, with a slight rotation that settles */
function Headline({ words, className, as: Tag = 'h1' }: { words: Word[]; className?: string; as?: 'h1' | 'h2' }) {
  const text = words.map((w) => (typeof w === 'string' ? w : w.em)).join(' ')
  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        className="block"
        aria-hidden="true"
        initial="enter"
        animate="center"
        exit="exit"
        variants={{ enter: {}, center: { transition: { staggerChildren: 0.055, delayChildren: 0.08 } }, exit: { transition: { staggerChildren: 0.018 } } }}
      >
        {words.map((w, i) => (
          <Fragment key={i}>
          <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
            <motion.span
              className={cn('inline-block', typeof w !== 'string' && 'pr-[0.04em] font-serif text-[1.1em] leading-[0.9] font-normal tracking-[-0.01em] italic')}
              style={{ originX: 0, originY: 1 }}
              variants={{
                enter: { y: '115%', rotate: 7 },
                center: { y: '0%', rotate: 0, transition: { duration: 1.05, ease: EASE_OUT } },
                exit: { y: '-115%', rotate: -3, transition: { duration: 0.38, ease: EASE_IN } },
              }}
            >
              {typeof w === 'string' ? w : w.em}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  )
}

function Body({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.p
      className={className}
      initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE_OUT, delay: 0.32 } }}
      exit={{ opacity: 0, y: -8, filter: 'blur(4px)', transition: { duration: 0.28, ease: EASE_IN } }}
    >
      {children}
    </motion.p>
  )
}

/** "02 — Rankings": the number rolls like an odometer */
function Eyebrow({ index, label, className }: { index: number; label: string; className?: string }) {
  return (
    <div className={cn('flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase', className)}>
      <span className="relative inline-flex overflow-hidden text-foreground tabular-nums">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={index} initial={{ y: '100%' }} animate={{ y: '0%' }} exit={{ y: '-100%' }} transition={{ duration: 0.6, ease: EASE_OUT }}>
            {pad(index + 1)}
          </motion.span>
        </AnimatePresence>
      </span>
      <motion.span className="h-px bg-foreground/30" initial={false} animate={{ width: 22 }} />
      <span className="relative inline-flex overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={label} initial={{ y: '100%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.05 }}>
            {label}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  )
}

/** one story segment at the top (phones) */
function Segment({ state, progress, onClick, label }: { state: 'done' | 'active' | 'todo'; progress: MotionValue<number>; onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="group flex h-6 flex-1 items-center outline-none">
      <span className="relative h-[3px] w-full overflow-hidden rounded-full bg-foreground/15 group-focus-visible:ring-2 group-focus-visible:ring-ring">
        <motion.span className="absolute inset-0 origin-left rounded-full bg-foreground" style={{ scaleX: state === 'active' ? progress : state === 'done' ? 1 : 0 }} />
      </span>
    </button>
  )
}

export const WELCOME_CLOSED = 'sa-welcome-closed'

/** Close the welcome pop-up: remembered in this browser, and the visitor lands on the home page. */
export function closeWelcome() {
  try {
    localStorage.setItem(WELCOME_CLOSED, '1')
  } catch {
    /* storage blocked */
  }
  location.replace('#/home')
}

/** The X in the top-right corner of the pop-up. */
function CloseButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={closeWelcome}
      aria-label="Close and go to the home page"
      title="Close"
      className={cn('grid size-9 shrink-0 place-items-center rounded-full bg-foreground/[0.06] text-foreground outline-none transition-colors hover:bg-foreground/10 focus-visible:ring-[3px] focus-visible:ring-ring/50', className)}
    >
      <X className="size-[18px]" />
    </button>
  )
}

export default function Welcome({ params }: ViewProps) {
  const { user, loaded } = useSession()
  // back from Google without an account: say why (and for an existing email, offer the password sign-in)
  useEffect(() => {
    const problem = params.get('auth')
    if (!problem) return
    history.replaceState(null, '', '#/welcome')
    if (problem === 'email_exists') authDialog.open({ mode: 'login', reason: AUTH_PROBLEMS.email_exists })
    else toast(AUTH_PROBLEMS[problem] || AUTH_PROBLEMS.google_failed, { duration: 6000 })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  // the bare site address (no #/...) is the front door: members go straight into the app, everyone else lands here
  const [bare] = useState(() => !location.hash || location.hash === '#' || location.hash === '#/')
  useEffect(() => {
    if (bare && loaded && user) location.replace('#/home')
  }, [bare, loaded, user])
  // a visitor who closed the pop-up before goes straight to the home page from the bare address
  useEffect(() => {
    let closed = false
    try {
      closed = !!localStorage.getItem(WELCOME_CLOSED)
    } catch {
      /* ignore */
    }
    if (bare && closed && !params.get('auth')) location.replace('#/home')
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  // a pop-up: the page behind it does not scroll, Escape closes it
  useEffect(() => {
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const onEsc = (e: KeyboardEvent) => e.key === 'Escape' && !document.querySelector('[role="dialog"]') && closeWelcome()
    document.addEventListener('keydown', onEsc)
    return () => {
      document.documentElement.style.overflow = prev
      document.removeEventListener('keydown', onEsc)
    }
  }, [])

  useEffect(() => {
    for (const src of ALL_IMAGES) {
      const img = new Image()
      img.referrerPolicy = 'no-referrer'
      img.src = src
    }
    const prev = document.title
    document.title = 'Scent Atlas: every fragrance, mapped'
    return () => {
      document.title = prev
    }
  }, [])

  if (bare && (!loaded || user)) return <div className="h-svh" />
  return (
    <MotionConfig reducedMotion="user">
      <Story />
    </MotionConfig>
  )
}

function useWide() {
  const q = '(min-width: 1024px)'
  const [wide, setWide] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(q).matches)
  useEffect(() => {
    const m = matchMedia(q)
    const on = () => setWide(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return wide
}

function Story() {
  const reduced = useReducedMotion()
  const wide = useWide()
  const { google } = useSession()
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(0)
  const [held, setHeld] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [hidden, setHidden] = useState(typeof document !== 'undefined' && document.hidden)
  const progress = useMotionValue(0)
  const run = useRef<AnimationPlaybackControls | null>(null)
  const ch = CHAPTERS[index]

  const goTo = useCallback(
    (i: number) => {
      const to = Math.max(0, Math.min(LAST, i))
      if (to === index) return
      run.current?.stop()
      run.current = null
      progress.set(0)
      setDir(to > index ? 1 : -1)
      setIndex(to)
    },
    [index, progress],
  )
  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  const paused = held || userPaused || hidden || !!reduced || ch.dur === 0
  useEffect(() => {
    if (paused) return
    const left = (1 - progress.get()) * ch.dur
    run.current = animate(progress, 1, { duration: left, ease: 'linear', onComplete: () => goTo(index + 1) })
    return () => run.current?.stop()
  }, [index, paused]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onVis = () => setHidden(document.hidden)
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]')) return
      if (e.key === 'ArrowRight') next()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === ' ' && (e.target as HTMLElement).tagName !== 'BUTTON') {
        e.preventDefault()
        setUserPaused((p) => !p)
      }
    }
    document.addEventListener('visibilitychange', onVis)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      document.removeEventListener('keydown', onKey)
    }
  }, [next, prev])

  const signUp = async () => {
    setUserPaused(true)
    const ok = await authDialog.open({ mode: 'signup', reason: 'Build your shelf, rank your favourites and add friends.' })
    if (ok) {
      try {
        localStorage.setItem(WELCOME_CLOSED, '1')
      } catch {
        /* ignore */
      }
      go('/collection')
    }
    else setUserPaused(false)
  }
  const signIn = async () => {
    setUserPaused(true)
    const ok = await authDialog.open({ mode: 'login' })
    if (ok) closeWelcome()
    else setUserPaused(false)
  }

  // swipe: a flick or a drag past ~70px changes chapter; holding pauses the story
  const gestures = {
    drag: 'x' as const,
    dragConstraints: { left: 0, right: 0 },
    dragElastic: 0.16,
    dragMomentum: false,
    onPointerDown: () => setHeld(true),
    onPointerUp: () => setHeld(false),
    onPointerCancel: () => setHeld(false),
    onDragEnd: (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
      setHeld(false)
      const swing = info.offset.x + info.velocity.x * 0.18
      if (swing < -70) next()
      else if (swing > 70) prev()
    },
    onTap: (e: MouseEvent | TouchEvent | PointerEvent, info: { point: { x: number } }) => {
      const el = (e.currentTarget || e.target) as HTMLElement | null
      const box = el?.closest('[data-stage]')?.getBoundingClientRect()
      if (!box) return
      if (info.point.x - box.left < box.width * 0.3) prev()
      else next()
    },
  }

  const isPlaying = !paused
  const PauseIcon = userPaused ? Play : Pause
  const pauseButton = !reduced && ch.dur > 0 && (
    <button
      type="button"
      onClick={() => setUserPaused((p) => !p)}
      className="grid size-9 place-items-center rounded-full text-muted-foreground transition-colors outline-none hover:bg-foreground/5 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
      aria-label={userPaused ? 'Play the tour' : 'Pause the tour'}
    >
      <PauseIcon className="size-4" />
    </button>
  )

  const stage = (
    <motion.div
      data-stage
      {...gestures}
      className="relative size-full cursor-grab touch-pan-y overflow-hidden rounded-[28px] bg-card shadow-[0_1px_2px_rgb(40_24_12/0.06),0_30px_60px_-30px_rgb(40_24_12/0.35)] ring-1 ring-black/[0.04] select-none active:cursor-grabbing lg:rounded-[36px] dark:ring-white/[0.06]"
      style={{ containerType: 'size' }}
      aria-hidden="true"
    >
      <AnimatePresence custom={dir}>
        <motion.div key={ch.key} custom={dir} variants={sceneVariants} initial="enter" animate="center" exit="exit" className="absolute inset-0">
          <ch.Scene />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )

  // sign up in one tap with Google, or with an email; the newsletter tick applies to both
  const ctas = (size: 'sm' | 'lg') => (
    <div className={cn('flex flex-col', size === 'sm' ? 'gap-2.5' : 'gap-4')}>
      <div className={cn('flex gap-2.5', size === 'sm' ? 'flex-col' : 'flex-row items-center gap-3')}>
        {google !== 'off' && (
          <motion.button
            type="button"
            onClick={continueWithGoogle}
            whileTap={{ scale: 0.97 }}
            className={cn(
              'group relative inline-flex items-center justify-center gap-3 rounded-full bg-brand pr-7 pl-2 text-[15px] font-semibold text-brand-foreground shadow-[0_10px_30px_-10px_color-mix(in_oklab,var(--brand)_80%,transparent)] transition-shadow outline-none hover:shadow-[0_14px_36px_-10px_color-mix(in_oklab,var(--brand)_90%,transparent)] focus-visible:ring-[3px] focus-visible:ring-ring/60',
              size === 'sm' ? 'h-12' : 'h-[52px]',
            )}
          >
            <span className={cn('grid place-items-center rounded-full bg-white', size === 'sm' ? 'size-8' : 'size-9', size === 'sm' && 'absolute left-2')}>
              <GoogleG className="size-[18px]" />
            </span>
            Sign up with Google
          </motion.button>
        )}
        <motion.button
          type="button"
          onClick={signUp}
          whileTap={{ scale: 0.97 }}
          className={cn(
            'group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60',
            google === 'off'
              ? 'bg-brand text-brand-foreground shadow-[0_10px_30px_-10px_color-mix(in_oklab,var(--brand)_80%,transparent)]'
              : 'bg-card text-foreground shadow-[0_1px_2px_rgb(40_24_12/0.06)] ring-1 ring-foreground/12 hover:ring-foreground/25',
            size === 'sm' ? (google === 'off' ? 'h-12 text-[15px]' : 'h-11 text-[14.5px]') : 'h-[52px] px-7 text-[15px]',
          )}
        >
          <Mail className="size-[17px]" />
          Sign up with email
        </motion.button>
      </div>
      <NewsletterConsent className={size === 'sm' ? 'justify-center text-center' : ''} align={size === 'sm' ? 'center' : 'start'} />
    </div>
  )

  const copy = (size: 'sm' | 'lg') => (
    <div aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.div key={ch.key} initial="enter" animate="center" exit="exit">
          <Headline
            words={ch.title}
            className={cn(
              'font-semibold text-balance text-foreground',
              size === 'sm' ? 'text-[clamp(30px,8.8vw,42px)] leading-[1.02] tracking-[-0.035em]' : 'text-[clamp(52px,5.2vw,78px)] leading-[0.98] tracking-[-0.04em]',
            )}
          />
          <Body className={cn('text-pretty text-muted-foreground', size === 'sm' ? 'mt-3 text-[15px] leading-[1.45]' : 'mt-6 max-w-[460px] text-lg leading-relaxed')}>{ch.body}</Body>
        </motion.div>
      </AnimatePresence>
    </div>
  )

  return (
    <div
      className="fixed inset-0 z-[60] isolate overflow-hidden overscroll-contain transition-[background-color] duration-[1200ms] ease-out animate-in fade-in zoom-in-[0.98] duration-300"
      style={{ backgroundColor: `color-mix(in oklab, ${ch.tint} 9%, var(--background))` }}
      aria-modal="true"
      role="region"
      aria-roledescription="carousel"
      aria-label="What you can do on Scent Atlas"
    >
      {/* ---------------------------------------------------------------- phones and tablets: a full-screen story */}
      {!wide && (
      <div className="mx-auto flex h-svh max-w-[560px] flex-col px-4 pb-[max(16px,env(safe-area-inset-bottom))]">
        <div className="flex gap-1.5 pt-[max(6px,env(safe-area-inset-top))]" role="tablist" aria-label="Chapters">
          {CHAPTERS.map((c, i) => (
            <Segment key={c.key} label={`Chapter ${i + 1}: ${c.label}`} state={i < index ? 'done' : i > index ? 'todo' : 'active'} progress={progress} onClick={() => goTo(i)} />
          ))}
        </div>
        <div className="flex h-12 items-center gap-2">
          <a href="#/home" onClick={(e) => (e.preventDefault(), closeWelcome())} className="flex items-center gap-2 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50" aria-label="Scent Atlas home">
            <Logo size={26} />
            <Wordmark className="text-[16px]" />
          </a>
          <div className="ml-auto flex items-center">
            {pauseButton}
            <button type="button" onClick={signIn} className="h-9 rounded-full px-3 text-[14px] font-medium outline-none hover:bg-foreground/5 focus-visible:ring-[3px] focus-visible:ring-ring/50">
              Sign in
            </button>
            <CloseButton className="ml-1" />
          </div>
        </div>
        <div className="relative min-h-0 flex-1 pt-1">{stage}</div>
        <div className="pt-5">
          <Eyebrow index={index} label={ch.label} className="mb-3" />
          <div className="min-h-[clamp(150px,42vw,170px)]">{copy('sm')}</div>
          <div className="mt-4">{ctas('sm')}</div>
        </div>
      </div>
      )}

      {/* ---------------------------------------------------------------- wide screens: copy + chapters | stage */}
      {wide && (
      <div className="mx-auto flex h-svh min-h-[680px] max-w-[1360px] flex-col px-10 xl:px-14">
        <header className="flex h-20 shrink-0 items-center gap-6">
          <a href="#/home" onClick={(e) => (e.preventDefault(), closeWelcome())} className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50" aria-label="Scent Atlas home">
            <Logo size={32} />
            <Wordmark className="text-[18px]" />
          </a>
          <nav className="ml-auto flex items-center gap-1 text-[14px]" aria-label="Welcome">
            <a href="#/about" className="rounded-full px-4 py-2 text-muted-foreground transition-colors hover:text-foreground">
              About
            </a>
            <button type="button" onClick={signIn} className="rounded-full px-4 py-2 font-medium transition-colors hover:bg-foreground/5">
              Sign in
            </button>
            <CloseButton className="ml-2" />
          </nav>
        </header>
        <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] items-center gap-14 pb-10 xl:gap-20">
          <div className="flex h-full max-h-[760px] min-h-0 flex-col justify-center py-6">
            <Eyebrow index={index} label={ch.label} className="mb-6" />
            <div className="min-h-[250px] xl:min-h-[290px]">{copy('lg')}</div>
            <div className="mt-8">{ctas('lg')}</div>
            <ol className="mt-auto grid grid-cols-7 gap-3 pt-10" aria-label="Chapters">
              {CHAPTERS.map((c, i) => {
                const state = i < index ? 'done' : i > index ? 'todo' : 'active'
                return (
                  <li key={c.key}>
                    <button type="button" onClick={() => goTo(i)} className="group flex w-full flex-col gap-2.5 rounded-md text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50" aria-current={state === 'active' ? 'step' : undefined}>
                      <span className="relative h-[2px] w-full overflow-hidden rounded-full bg-foreground/12">
                        <motion.span className="absolute inset-0 origin-left bg-foreground" style={{ scaleX: state === 'active' ? progress : state === 'done' ? 1 : 0 }} />
                      </span>
                      <span className={cn('font-mono text-[10.5px] tracking-[0.06em] uppercase transition-colors', state === 'active' ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground')}>
                        {pad(i + 1)}
                        <span className="mt-1 block truncate font-sans text-[12.5px] tracking-normal normal-case">{c.label}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
          <div className="flex h-full max-h-[840px] min-h-0 flex-col items-center justify-center gap-4 py-4">
            <div className="relative aspect-[4/5] min-h-0 max-w-full flex-1">{stage}</div>
            <div className="flex shrink-0 items-center gap-1 rounded-full bg-card/80 p-1 shadow-sm ring-1 ring-black/5 backdrop-blur dark:ring-white/10">
              <button type="button" onClick={prev} disabled={index === 0} className="grid size-9 place-items-center rounded-full outline-none hover:bg-foreground/5 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-30" aria-label="Previous chapter">
                <ChevronLeft className="size-4" />
              </button>
              {pauseButton}
              <button type="button" onClick={next} disabled={index === LAST} className="grid size-9 place-items-center rounded-full outline-none hover:bg-foreground/5 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-30" aria-label="Next chapter">
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      )}
      <span className="sr-only" aria-live="polite">
        {isPlaying ? '' : 'Tour paused'}
      </span>
    </div>
  )
}
