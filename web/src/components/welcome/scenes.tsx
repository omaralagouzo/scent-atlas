// The seven welcome scenes. Each one is a short choreographed timeline that plays once when its chapter opens
// (phases via usePhase), then settles into a slow idle loop so the frame never looks frozen.
// Every bottle sits on a light surface (mat, niche, white disc): the photos are multiplied and need one.
import { AnimatePresence, motion } from 'motion/react'
import { Check, Plus, Sparkles, ThumbsUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Glyph, WINGS } from '@/components/brand'
import { medal } from '@/components/collection/podium'
import { scoreColor } from '@/components/score'
import { FRIENDS, LAYER_ACCORDS, MATCH_PCT, P, SHARED_NOTES, type Bottle } from './data'
import { BottleCard, BottlePhoto, CountUp, EASE_FALL, EASE_IN, EASE_IN_OUT, EASE_OUT, FaceDisc, SPRING, SPRING_POP, SPRING_SOFT, usePhase, useSize } from './kit'

/** gentle endless float for things that have landed */
function Bob({ children, delay = 0, amp = 1.2, className }: { children: React.ReactNode; delay?: number; amp?: number; className?: string }) {
  return (
    <motion.div className={className} animate={{ y: [`0cqmin`, `-${amp}cqmin`, `0cqmin`] }} transition={{ duration: 5.5, ease: 'easeInOut', repeat: Infinity, delay }}>
      {children}
    </motion.div>
  )
}

/** small rounded label used inside scenes */
function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-[1cqmin] rounded-full px-[2.4cqmin] py-[1.1cqmin] text-[max(10px,2.7cqmin)] leading-none font-medium whitespace-nowrap', className)}>
      {children}
    </span>
  )
}

// ---------------------------------------------------------------------------------------------- 1. intro: the fan
const FAN: Bottle[] = [P.libre, P.aventus, P.br540, P.santal, P.khamrah]
const SPREAD = [
  { x: -116, y: 16, r: -15 },
  { x: -59, y: 4, r: -7.5 },
  { x: 0, y: 0, r: 0 },
  { x: 59, y: 4, r: 7.5 },
  { x: 116, y: 16, r: 15 },
]

export function IntroScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="mesh grain size-full">
        {/* the hand of cards: rises as one stack, then fans out from the centre with a spring */}
        <div className="absolute inset-x-0 top-[45%]">
          {FAN.map((p, i) => {
            const s = SPREAD[i]
            const away = Math.abs(i - 2)
            return (
              <motion.div
                key={p.id}
                className="absolute left-1/2 w-[29cqmin] -translate-x-1/2 -translate-y-1/2"
                style={{ zIndex: 3 - away, originY: 1.4 }}
                initial={{ opacity: 0, x: '0%', y: '38%', rotate: 0, scale: 0.82 }}
                animate={{ opacity: 1, x: `${s.x}%`, y: `${s.y}%`, rotate: s.r, scale: 1 }}
                transition={{
                  opacity: { duration: 0.45, delay: 0.15 },
                  y: { duration: 1.1, ease: EASE_OUT, delay: 0.1 },
                  scale: { duration: 1.1, ease: EASE_OUT, delay: 0.1 },
                  x: { ...SPRING_SOFT, delay: 0.62 + away * 0.06 },
                  rotate: { ...SPRING_SOFT, delay: 0.62 + away * 0.06 },
                }}
              >
                <Bob delay={1.8 + i * 0.35} amp={1}>
                  <BottleCard p={p} />
                </Bob>
              </motion.div>
            )
          })}
        </div>
        {/* the numbers, counting up in white */}
        <motion.div
          className="absolute inset-x-[5cqmin] bottom-[5cqmin] flex items-end justify-between gap-4 text-white"
          initial={{ opacity: 0, y: '2cqmin' }}
          animate={{ opacity: 1, y: '0cqmin' }}
          transition={{ duration: 1, ease: EASE_OUT, delay: 1.1 }}
        >
          <div>
            <div className="font-mono text-[max(20px,7cqmin)] leading-none font-semibold tracking-[-0.04em]">
              <CountUp to={140681} delay={1.1} duration={2.2} />
            </div>
            <div className="mt-[1cqmin] text-[max(10px,2.6cqmin)] font-medium tracking-wide text-white/80 uppercase">fragrances</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-[max(20px,7cqmin)] leading-none font-semibold tracking-[-0.04em]">
              <CountUp to={2935} delay={1.25} duration={2} />
            </div>
            <div className="mt-[1cqmin] text-[max(10px,2.6cqmin)] font-medium tracking-wide text-white/80 uppercase">notes</div>
          </div>
        </motion.div>
        <motion.div
          className="absolute top-[5cqmin] left-[5cqmin] text-white/90"
          initial={{ opacity: 0, rotate: -20, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ ...SPRING_POP, delay: 0.9 }}
        >
          <Glyph size={22} />
        </motion.div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------------------------- 2. collection: the shelf
/** A bottle dropped onto a board: falls with gravity, squashes on impact, settles. Its contact shadow grows as it lands. */
function DropBottle({ p, at }: { p: Bottle; at: number }) {
  const land = at + 0.34
  return (
    <div className="relative flex h-full min-w-0 flex-[0_1_19cqmin] items-end justify-center">
      <motion.span
        className="absolute bottom-[-0.4cqmin] h-[2cqmin] w-[62%] rounded-[50%] bg-[rgb(50_30_12/0.32)] blur-[3px]"
        initial={{ opacity: 0, scaleX: 0.2 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: land - 0.12, duration: 0.5, ease: EASE_OUT }}
      />
      <motion.div
        className="relative flex h-full w-full items-end justify-center mix-blend-multiply"
        style={{ originY: 1 }}
        initial={{ y: '-55%', opacity: 0 }}
        animate={{ y: ['-55%', '0%', '0%', '0%'], scaleY: [1.07, 1.07, 0.9, 1], scaleX: [0.95, 0.95, 1.07, 1], opacity: [0, 1, 1, 1] }}
        transition={{ delay: at, duration: 0.85, times: [0, 0.4, 0.55, 1], ease: [EASE_FALL, 'easeOut', [0.34, 1.56, 0.64, 1]] }}
      >
        <BottlePhoto p={p} className="max-h-full max-w-full object-bottom" />
      </motion.div>
    </div>
  )
}

function Niche({ bottles, start, step = 0.32 }: { bottles: Bottle[]; start: number; step?: number }) {
  return (
    <div className="shelf-niche">
      <div className="shelf-board" aria-hidden="true">
        <div className="shelf-board-top" />
        <div className="shelf-board-edge" />
      </div>
      <div className="shelf-bottles" style={{ '--shelf-h': '25cqmin', '--shelf-gap': '2.6cqmin' } as React.CSSProperties}>
        {bottles.map((p, i) => (
          <DropBottle key={p.id} p={p} at={start + i * step} />
        ))}
      </div>
    </div>
  )
}

const SHELF_1 = [P.br540, P.tobacco, P.libre, P.sauvage]
const SHELF_2 = [P.erba, P.angels, P.lostcherry, P.delina]

export function CollectionScene() {
  // bottles land at ~0.72 + 0.32 i; level up once the first board is full
  const phase = usePhase([0.64, 0.96, 1.28, 1.6, 2.15, 3.05, 3.3, 3.55, 3.8])
  const count = Math.min(phase, 4) + Math.max(0, phase - 5)
  const levelled = phase >= 5
  return (
    <div className="absolute inset-0">
    <div className="shelf-wall flex size-full flex-col px-[5cqmin] pt-[4.5cqmin] pb-[6cqmin]" data-material="oak">
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="text-[max(12px,3.8cqmin)] leading-tight font-semibold tracking-[-0.02em] text-sand-900 dark:text-foreground">My Collection</div>
          <div className="mt-[0.6cqmin] font-mono text-[max(10px,2.6cqmin)] text-sand-600 tabular-nums dark:text-muted-foreground">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={count} className="inline-block" initial={{ y: '-100%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} exit={{ y: '100%', opacity: 0 }} transition={{ duration: 0.35, ease: EASE_OUT }}>
                {count}
              </motion.span>
            </AnimatePresence>{' '}
            bottles
          </div>
        </div>
        <AnimatePresence mode="popLayout" initial={false}>
          {levelled ? (
            <motion.span key="l2" initial={{ scale: 0.4, opacity: 0, rotate: -8 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={SPRING_POP}>
              <Pill className="bg-ember-500 text-white shadow-[0_8px_20px_-8px_rgb(224_101_31/0.8)]">
                <Sparkles className="size-[max(11px,2.8cqmin)]" /> Level 2 · Twin shelves
              </Pill>
            </motion.span>
          ) : (
            <motion.span key="l1" exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.2, ease: EASE_IN } }}>
              <Pill className="bg-white/70 text-sand-700 ring-1 ring-black/5">Level 1 · Floating ledge</Pill>
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <div className="my-auto flex flex-col gap-[4cqmin] pt-[3cqmin]">
        <Niche bottles={SHELF_1} start={0.3} />
        <AnimatePresence>
          {levelled && (
            <motion.div initial={{ opacity: 0, y: '40%', scale: 0.96 }} animate={{ opacity: 1, y: '0%', scale: 1 }} transition={{ duration: 0.9, ease: EASE_OUT }}>
              <Niche bottles={SHELF_2} start={0.55} step={0.25} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
    </div>
  )
}

// ------------------------------------------------------------------------------------- 3. rank: duel -> podium
function Ripple({ at }: { at: number }) {
  return (
    <motion.span
      className="pointer-events-none absolute top-[42%] left-1/2 size-[16cqmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/25"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: [0, 0.6, 2.2], opacity: [0, 0.5, 0] }}
      transition={{ delay: at, duration: 0.7, times: [0, 0.2, 1], ease: 'easeOut' }}
    />
  )
}

const PODIUM = [
  { place: 2, p: P.tobacco, h: 30 },
  { place: 1, p: P.br540, h: 42 },
  { place: 3, p: P.sauvage, h: 21 },
]

export function RankScene() {
  const phase = usePhase([1.35, 2.45])
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(170deg,color-mix(in_oklab,var(--gold)_16%,var(--card)),var(--card)_70%)]">
      <AnimatePresence>
        {phase < 2 && (
          <motion.div
            key="duel"
            className="absolute inset-0 flex flex-col items-center justify-center gap-[5cqmin] px-[5cqmin]"
            exit={{ opacity: 0, y: '-6%', scale: 0.94, filter: 'blur(6px)', transition: { duration: 0.5, ease: EASE_IN } }}
          >
            <motion.div className="text-center text-[max(13px,4.4cqmin)] font-semibold tracking-[-0.02em]" initial={{ opacity: 0, y: '1.5cqmin' }} animate={{ opacity: 1, y: '0cqmin' }} transition={{ duration: 0.8, ease: EASE_OUT }}>
              Which do you love more?
            </motion.div>
            <div className="relative flex items-center gap-[4cqmin]">
              <motion.div className="relative w-[33cqmin]" initial={{ opacity: 0, x: '-45%', rotate: -10 }} animate={{ opacity: 1, x: '0%', rotate: -3 }} transition={{ ...SPRING_SOFT, delay: 0.1 }}>
                <motion.div
                  className="relative rounded-[3.4cqmin]"
                  animate={phase >= 1 ? { scale: [1, 0.95, 1.05], boxShadow: '0 0 0 0.8cqmin var(--brand)' } : { scale: 1, boxShadow: '0 0 0 0cqmin var(--brand)' }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                >
                  <BottleCard p={P.br540} />
                  <AnimatePresence>
                    {phase >= 1 && (
                      <motion.span className="absolute -top-[2cqmin] -right-[2cqmin] grid size-[8cqmin] place-items-center rounded-full bg-brand text-brand-foreground shadow-lg" initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} transition={{ ...SPRING_POP, delay: 0.08 }}>
                        <Check className="size-[4.4cqmin]" strokeWidth={3} />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
                <Ripple at={1.2} />
              </motion.div>
              <motion.span
                className="absolute top-1/2 left-1/2 z-10 grid size-[10cqmin] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-foreground font-mono text-[max(10px,3cqmin)] font-semibold text-background"
                initial={{ scale: 0 }}
                animate={{ scale: phase >= 1 ? 0 : 1 }}
                transition={phase >= 1 ? { duration: 0.25, ease: EASE_IN } : { ...SPRING_POP, delay: 0.45 }}
              >
                VS
              </motion.span>
              <motion.div className="w-[33cqmin]" initial={{ opacity: 0, x: '45%', rotate: 10 }} animate={phase >= 1 ? { opacity: 0.35, x: '6%', y: '7%', rotate: 6, scale: 0.92, filter: 'grayscale(1)' } : { opacity: 1, x: '0%', rotate: 3 }} transition={phase >= 1 ? { duration: 0.6, ease: EASE_OUT, delay: 0.15 } : { ...SPRING_SOFT, delay: 0.18 }}>
                <BottleCard p={P.sauvage} />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {phase >= 2 && (
        <div className="absolute inset-0 flex flex-col px-[6cqmin] pt-[5cqmin] pb-[6cqmin]">
          <motion.div className="flex items-center justify-between" initial={{ opacity: 0, y: '1.5cqmin' }} animate={{ opacity: 1, y: '0cqmin' }} transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.1 }}>
            <span className="text-[max(13px,4.2cqmin)] font-semibold tracking-[-0.02em]">My podium</span>
            <span className="flex gap-[1cqmin]">
              {['Top 3', 'Top 10', 'All'].map((t, i) => (
                <Pill key={t} className={i === 0 ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'}>
                  {t}
                </Pill>
              ))}
            </span>
          </motion.div>
          <div className="mt-auto flex items-end justify-center gap-[2cqmin]">
            {PODIUM.map(({ place, p, h }) => {
              const order = 3 - place // third rises first, the winner last
              return (
                <div key={place} className="flex w-[28cqmin] flex-col items-center">
                  <motion.div className="relative w-[24cqmin]" initial={{ opacity: 0, y: '-40%', scale: 0.7 }} animate={{ opacity: 1, y: '0%', scale: 1 }} transition={{ ...SPRING, delay: 0.55 + order * 0.2 }}>
                    <Bob delay={1.5 + order * 0.4} amp={0.8}>
                      <BottleCard p={p} label={false} className="p-[1cqmin]" />
                    </Bob>
                    {place === 1 && (
                      <motion.span className="absolute -top-[3.5cqmin] left-1/2 -translate-x-1/2 text-gold" initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ ...SPRING_POP, delay: 1.35 }}>
                        <Sparkles className="size-[6cqmin]" />
                      </motion.span>
                    )}
                  </motion.div>
                  <motion.div
                    className="mt-[1.6cqmin] grid w-full place-items-start justify-center rounded-t-[2.4cqmin] border border-b-0 pt-[1.6cqmin]"
                    style={{ ...medal(place), height: `${h}cqmin`, originY: 1 }}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ ...SPRING, delay: 0.15 + order * 0.2 }}
                  >
                    <span className="font-mono text-[max(18px,9cqmin)] leading-none font-semibold tabular-nums">{place}</span>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

// -------------------------------------------------------------------------------- 4. friends: the circle
const FRIEND_POS = [
  { x: 0.2, y: 0.19 },
  { x: 0.8, y: 0.16 },
  { x: 0.18, y: 0.68 },
  { x: 0.82, y: 0.65 },
]
const HUES = [20, 250, 330, 150]
const CENTER = { x: 0.5, y: 0.42 }
const CIRCLE_TOP = [
  { p: P.br540, owners: [0, 2, 3], label: '3 friends own it' },
  { p: P.khamrah, owners: [3, 1], label: '2 friends own it' },
  { p: P.aventus, owners: [1, 0], label: '2 friends own it' },
]

export function FriendsScene() {
  const phase = usePhase([1.6, 3.0])
  const [ref, { w, h }] = useSize<HTMLDivElement>()
  const cx = CENTER.x * w
  const cy = CENTER.y * h
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden bg-[linear-gradient(165deg,color-mix(in_oklab,var(--chart-3)_13%,var(--card)),var(--card)_75%)]">
      {/* camera: the network pulls back and up to make room for the leaderboard */}
      <motion.div className="absolute inset-0" animate={phase >= 2 ? { scale: 0.66, y: '-14%' } : { scale: 1, y: '0%' }} transition={{ duration: 1.1, ease: EASE_IN_OUT }}>
        {w > 0 && (
          <svg className="absolute inset-0" width={w} height={h} aria-hidden="true">
            {FRIEND_POS.map((f, i) => {
              const d = `M${cx} ${cy} L${f.x * w} ${f.y * h}`
              return (
                <g key={i}>
                  <motion.path d={d} stroke="var(--foreground)" strokeOpacity={0.18} strokeWidth={1.5} strokeDasharray="1 0" fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: EASE_IN_OUT, delay: 0.55 + i * 0.12 }} />
                  {/* a bottle-coloured spark travelling from each friend to you */}
                  <motion.circle
                    r={3}
                    fill={`oklch(0.66 0.12 ${HUES[i]})`}
                    initial={{ cx: f.x * w, cy: f.y * h, opacity: 0 }}
                    animate={{ cx: [f.x * w, cx], cy: [f.y * h, cy], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 1.4, ease: EASE_IN_OUT, delay: 1.4 + i * 0.35, repeat: Infinity, repeatDelay: 1.6, times: [0, 0.15, 0.85, 1] }}
                  />
                </g>
              )
            })}
          </svg>
        )}
        <motion.div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${CENTER.x * 100}%`, top: `${CENTER.y * 100}%` }} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ ...SPRING_POP, delay: 0.1 }}>
          <div className="relative">
            <motion.span className="absolute inset-0 rounded-full border-2 border-brand" initial={{ scale: 1, opacity: 0.8 }} animate={{ scale: 1.8, opacity: 0 }} transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.6 }} />
            <FaceDisc name="You" hue={40} top={P.santal} size={24} ring />
          </div>
          <div className="mt-[3.4cqmin] text-center text-[max(11px,3.2cqmin)] font-semibold">You</div>
        </motion.div>
        {FRIENDS.map((f, i) => (
          <motion.div
            key={f.name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${FRIEND_POS[i].x * 100}%`, top: `${FRIEND_POS[i].y * 100}%` }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ ...SPRING_POP, delay: 0.35 + i * 0.12 }}
          >
            <Bob delay={i * 0.6} amp={1}>
              <FaceDisc name={f.name} hue={HUES[i]} top={f.top} size={18} ring />
              <div className="mt-[3cqmin] text-center text-[max(11px,3cqmin)] font-medium text-muted-foreground">{f.name}</div>
            </Bob>
          </motion.div>
        ))}
      </motion.div>

      {/* friend request accepted: drops in, then leaves when the camera moves */}
      <AnimatePresence>
        {phase === 1 && (
          <motion.div
            className="absolute inset-x-[5cqmin] top-[4cqmin] flex items-center gap-[2.4cqmin] rounded-[3cqmin] bg-card/95 p-[2.2cqmin] shadow-[0_18px_40px_-16px_rgb(40_24_12/0.45)] ring-1 ring-black/5 backdrop-blur dark:ring-white/10"
            initial={{ y: '-160%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-160%', opacity: 0, transition: { duration: 0.4, ease: EASE_IN } }}
            transition={SPRING}
          >
            <FaceDisc name="Maya" hue={HUES[0]} size={8} />
            <span className="min-w-0 flex-1 text-[max(11px,3cqmin)] leading-snug">
              <b className="font-semibold">Maya</b> accepted your friend request
            </span>
            <Check className="size-[4cqmin] text-success" strokeWidth={3} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* what your circle loves */}
      <AnimatePresence>
        {phase >= 2 && (
          <motion.div
            className="absolute inset-x-[5cqmin] bottom-[5cqmin] rounded-[3.6cqmin] bg-card p-[3.4cqmin] shadow-[0_24px_50px_-20px_rgb(40_24_12/0.5)] ring-1 ring-black/5 dark:ring-white/10"
            initial={{ y: '115%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.15 }}
          >
            <div className="mb-[2cqmin] text-[max(12px,3.6cqmin)] font-semibold tracking-[-0.02em]">What your circle loves</div>
            <div className="flex flex-col gap-[1.8cqmin]">
              {CIRCLE_TOP.map((r, i) => (
                <motion.div key={r.p.id} className="flex items-center gap-[2.4cqmin]" initial={{ opacity: 0, x: '6cqmin' }} animate={{ opacity: 1, x: '0cqmin' }} transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.55 + i * 0.12 }}>
                  <span className="grid size-[6cqmin] shrink-0 place-items-center rounded-full border font-mono text-[max(10px,2.8cqmin)] font-semibold" style={medal(i + 1)}>
                    {i + 1}
                  </span>
                  <span className="grid size-[9cqmin] shrink-0 place-items-center overflow-hidden rounded-[1.6cqmin] bg-mat">
                    <BottlePhoto p={r.p} className="size-[86%]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[max(11px,3cqmin)] leading-tight font-semibold">{r.p.name}</span>
                    <span className="block truncate text-[max(9px,2.4cqmin)] text-muted-foreground">{r.label}</span>
                  </span>
                  <span className="flex -space-x-[1.6cqmin]">
                    {r.owners.map((o) => (
                      <span key={o} className="rounded-full ring-[0.5cqmin] ring-card">
                        <FaceDisc name={FRIENDS[o].name} hue={HUES[o]} size={5.6} />
                      </span>
                    ))}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ---------------------------------------------------------------------------------- 5. smells like
/** where the notes burst to around the bottle (cqmin from the stage centre) */
const BURST = [
  { x: -34, y: -24 },
  { x: 0, y: -38 },
  { x: 34, y: -24 },
  { x: 36, y: 14 },
  { x: -36, y: 14 },
  { x: 0, y: 34 },
]

export function SmellsScene() {
  const phase = usePhase([2.0])
  const matched = phase >= 1
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(160deg,color-mix(in_oklab,var(--chart-5)_13%,var(--card)),var(--card)_75%)]">
      <div className="absolute top-[42%] left-1/2">
        {/* the notes: burst out of the bottle, then line up underneath as the shared notes */}
        {SHARED_NOTES.map((nt, i) => {
          const row = { x: (i - 2.5) * 13.5, y: 34 }
          const to = matched ? row : BURST[i]
          return (
            <motion.div
              key={nt.slug}
              className="absolute top-0 left-0 z-0 flex w-[14cqmin] -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              initial={{ x: '0cqmin', y: '0cqmin', scale: 0.2, opacity: 0 }}
              animate={{ x: `${to.x}cqmin`, y: `${to.y}cqmin`, scale: matched ? 0.78 : 1, opacity: 1 }}
              transition={matched ? { ...SPRING_SOFT, delay: i * 0.05 } : { ...SPRING, delay: 0.55 + i * 0.07 }}
            >
              <span className="block size-[11cqmin] overflow-hidden rounded-full bg-muted shadow-[0_6px_16px_-6px_rgb(40_24_12/0.45)] ring-[0.6cqmin] ring-card">
                <img src={nt.image} alt="" referrerPolicy="no-referrer" draggable={false} className="size-full object-cover" />
              </span>
              <span className="mt-[1cqmin] flex items-center gap-[0.8cqmin] text-[max(9px,2.4cqmin)] font-medium whitespace-nowrap">
                <span className="size-[1.4cqmin] rounded-full" style={{ background: nt.color }} />
                {nt.name}
              </span>
            </motion.div>
          )
        })}

        <motion.div
          className="absolute top-0 left-0 z-10 w-[34cqmin] -translate-x-1/2 -translate-y-1/2"
          initial={{ scale: 0.7, opacity: 0, x: '0cqmin', y: '0cqmin' }}
          animate={matched ? { scale: 0.84, opacity: 1, x: '-27cqmin', y: '-8cqmin', rotate: -3 } : { scale: 1, opacity: 1, x: '0cqmin', y: '0cqmin', rotate: 0 }}
          transition={matched ? { duration: 1, ease: EASE_IN_OUT } : { ...SPRING_SOFT, delay: 0.1 }}
        >
          <BottleCard p={P.br540} />
        </motion.div>

        <AnimatePresence>
          {matched && (
            <>
              <motion.div className="absolute top-0 left-0 z-10 w-[34cqmin] -translate-x-1/2 -translate-y-1/2" initial={{ x: '70cqmin', y: '-8cqmin', rotate: 12, scale: 0.84 }} animate={{ x: '27cqmin', rotate: 3 }} transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.15 }}>
                <BottleCard p={P.untold} />
              </motion.div>
              <motion.div className="absolute top-0 left-0 z-20 -translate-x-1/2 -translate-y-1/2" initial={{ scale: 0, y: '-8cqmin' }} animate={{ scale: 1 }} transition={{ ...SPRING_POP, delay: 0.7 }}>
                <MatchRing pct={MATCH_PCT} />
              </motion.div>
              <motion.div className="absolute top-0 left-0 w-[60cqmin] -translate-x-1/2 text-center text-[max(10px,2.8cqmin)] font-medium whitespace-nowrap text-muted-foreground" initial={{ opacity: 0, y: '48cqmin' }} animate={{ opacity: 1, y: '46cqmin' }} transition={{ duration: 0.8, ease: EASE_OUT, delay: 1.1 }}>
                <span className="font-mono text-foreground">6</span> notes in common
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        {matched ? (
          <motion.div key="m" className="absolute inset-x-0 top-[5cqmin] flex justify-center" initial={{ opacity: 0, y: '-2cqmin' }} animate={{ opacity: 1, y: '0cqmin' }} transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.9 }}>
            <Pill className="bg-foreground text-background">
              <ThumbsUp className="size-[max(11px,2.8cqmin)]" /> Dupe, voted by the community
            </Pill>
          </motion.div>
        ) : (
          <motion.div key="s" className="absolute inset-x-0 top-[5cqmin] flex justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.2 } }} transition={{ duration: 0.6, delay: 0.5 }}>
            <Pill className="bg-card text-muted-foreground ring-1 ring-black/5 dark:ring-white/10">Its notes</Pill>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** the app's match ring, drawn on and counted up */
function MatchRing({ pct }: { pct: number }) {
  const size = 100
  const stroke = 6
  const r = (size - stroke) / 2
  return (
    <span className="relative grid size-[19cqmin] place-items-center rounded-full bg-card shadow-[0_10px_30px_-10px_rgb(40_24_12/0.5)]">
      <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--border)" strokeWidth={stroke} />
        <motion.circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={scoreColor(pct)} strokeWidth={stroke} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: pct / 100 }} transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.85 }} />
      </svg>
      <span className="font-mono text-[max(14px,5.2cqmin)] leading-none font-semibold">
        <CountUp to={pct} delay={0.85} duration={1.4} />
        <span className="text-[0.62em] text-muted-foreground">%</span>
      </span>
    </span>
  )
}

// ------------------------------------------------------------------------------------- 6. layering
export function LayeringScene() {
  const phase = usePhase([1.5])
  const blended = phase >= 1
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(160deg,color-mix(in_oklab,var(--chart-2)_14%,var(--card)),var(--card)_75%)]">
      <div className="absolute inset-x-0 top-[6cqmin] flex h-[52cqmin] items-center justify-center">
        <motion.div className="absolute w-[30cqmin]" initial={{ x: '-90cqmin', rotate: -18 }} animate={{ x: blended ? '-14cqmin' : '-19cqmin', rotate: blended ? -6 : -8 }} transition={blended ? { duration: 0.9, ease: EASE_IN_OUT } : { ...SPRING_SOFT, delay: 0.1 }}>
          <BottleCard p={P.tobacco} />
        </motion.div>
        <motion.div className="absolute w-[30cqmin]" initial={{ x: '90cqmin', rotate: 18 }} animate={{ x: blended ? '14cqmin' : '19cqmin', rotate: blended ? 6 : 8 }} transition={blended ? { duration: 0.9, ease: EASE_IN_OUT } : { ...SPRING_SOFT, delay: 0.2 }}>
          <BottleCard p={P.oudwood} />
        </motion.div>
        <motion.span
          className="relative z-10 grid size-[11cqmin] place-items-center rounded-full bg-foreground text-background shadow-xl"
          initial={{ scale: 0, rotate: -180 }}
          animate={blended ? { scale: [1, 1.25, 1], rotate: 90 } : { scale: 1, rotate: 0 }}
          transition={blended ? { duration: 0.6, ease: EASE_OUT } : { ...SPRING_POP, delay: 0.7 }}
        >
          <Plus className="size-[6cqmin]" strokeWidth={2.5} />
        </motion.span>
      </div>
      <AnimatePresence>
        {blended && (
          <motion.div
            className="absolute inset-x-[5cqmin] bottom-[5cqmin] rounded-[3.6cqmin] bg-card p-[3.4cqmin] shadow-[0_24px_50px_-20px_rgb(40_24_12/0.5)] ring-1 ring-black/5 dark:ring-white/10"
            initial={{ y: '115%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1, ease: EASE_OUT, delay: 0.25 }}
          >
            <div className="mb-[2.4cqmin] flex items-center justify-between gap-2">
              <span className="text-[max(12px,3.6cqmin)] font-semibold tracking-[-0.02em]">The blend</span>
              <motion.span initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ ...SPRING_POP, delay: 1.5 }}>
                <Pill className="bg-success/12 text-success">
                  <ThumbsUp className="size-[max(11px,2.8cqmin)]" /> Works well together
                </Pill>
              </motion.span>
            </div>
            <div className="flex flex-col gap-[1.5cqmin]">
              {LAYER_ACCORDS.map((a, i) => {
                const v = Math.max(a.a, a.b) * 0.7 + Math.min(a.a, a.b) * 0.3
                return (
                  <div key={a.name} className="grid grid-cols-[20cqmin_1fr] items-center gap-[2cqmin]">
                    <span className="truncate text-[max(10px,2.6cqmin)] text-muted-foreground">{a.name}</span>
                    <span className="h-[1.8cqmin] overflow-hidden rounded-full bg-muted">
                      <motion.span className="block h-full rounded-full" style={{ background: a.color, originX: 0 }} initial={{ scaleX: 0 }} animate={{ scaleX: v }} transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.7 + i * 0.09 }} />
                    </span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ------------------------------------------------------------------------------------- 7. join: the moth
/** where each wing flies in from (in the logo's own -100..100 coordinates) */
const WING_FROM = [
  { x: 150, y: -170, r: 50 },
  { x: 120, y: 160, r: -40 },
  { x: -150, y: -170, r: -50 },
  { x: -120, y: 160, r: 40 },
]
const ORBIT: { p: Bottle; x: number; y: number; r: number }[] = [
  { p: P.delina, x: -36, y: -24, r: -10 },
  { p: P.aventus, x: 37, y: -27, r: 9 },
  { p: P.khamrah, x: -38, y: 24, r: 8 },
  { p: P.br540, x: 36, y: 25, r: -8 },
]

export function JoinScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="mesh grain size-full">
        <div className="absolute top-1/2 left-1/2">
          {ORBIT.map((o, i) => (
            <motion.div
              key={o.p.id}
              className="absolute top-0 left-0 w-[19cqmin] -translate-x-1/2 -translate-y-1/2"
              initial={{ x: '0cqmin', y: '0cqmin', scale: 0.3, opacity: 0, rotate: 0 }}
              animate={{ x: `${o.x}cqmin`, y: `${o.y}cqmin`, scale: 1, opacity: 1, rotate: o.r }}
              transition={{ ...SPRING_SOFT, delay: 1.25 + i * 0.08 }}
            >
              <Bob delay={2 + i * 0.5} amp={1.4}>
                <BottleCard p={o.p} label={false} className="p-[1cqmin]" />
              </Bob>
            </motion.div>
          ))}
          <motion.div
            className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 0.5, rotate: -12, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ ...SPRING, delay: 0.05 }}
          >
            <AssemblingLogo />
          </motion.div>
        </div>
      </div>
    </div>
  )
}

function AssemblingLogo() {
  return (
    <svg viewBox="-100 -100 200 200" className="block size-[34cqmin] drop-shadow-[0_24px_40px_rgb(120_40_10/0.45)]" aria-hidden="true">
      <defs>
        <linearGradient id="wl-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.98" />
          <stop offset="1" stopColor="#fbeee4" />
        </linearGradient>
      </defs>
      <rect x="-100" y="-100" width="200" height="200" rx="46" fill="url(#wl-tile)" />
      <g transform="translate(0 15.15) scale(0.7551)" fill="#e2652c">
        {WINGS.map((d, i) => {
          const f = WING_FROM[i]
          return (
            <motion.path
              key={d}
              d={d}
              initial={{ x: f.x, y: f.y, rotate: f.r, opacity: 0 }}
              animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              transition={{ x: { ...SPRING_SOFT, delay: 0.3 + i * 0.07 }, y: { ...SPRING_SOFT, delay: 0.3 + i * 0.07 }, rotate: { ...SPRING_SOFT, delay: 0.3 + i * 0.07 }, opacity: { duration: 0.3, delay: 0.3 + i * 0.07 } }}
            />
          )
        })}
      </g>
    </svg>
  )
}

