# Scent Atlas design system

The new front end lives in `web/` (React + Vite + Tailwind v4 + shadcn/ui) and builds into `app/static/next/`.
Tokens are in `web/src/index.css`; shadcn primitives in `web/src/components/ui/`; Scent Atlas components in
`web/src/components/`.

## Principles

1. **The bottle is the hero.** Wherever a perfume appears, its photo leads: large, frameless, filling its tile
   (photos have white backgrounds, so they are multiplied onto the warm `bg-mat` backdrop). Scores, notes and
   accords come after the image and stay quieter than it. Prefer image cards in a grid over text rows.
2. **Calm canvas, loud moments.** The site already carries a lot of colour (note photos, bottles, accord colours).
   The UI chrome stays neutral (sand) so that colour always means *data*.
3. **Game meets social.** Feeds, profiles and combos behave like a social app (avatars, handles, counts, relative
   time). Ranks, podiums, scores and votes are the game layer: they get tabular numerals (`font-mono`), medal colours and motion.
4. **No glare.** Gradients are directional colour shifts only: no radial highlights, white hotspots, inner shine or
   glow. Brand surfaces get 15% monochrome static (`grain` utility).

## Colour budget

| Colour | Where it may appear |
| --- | --- |
| **Sand** neutrals (`background`, `card`, `muted`, `border`, `foreground`) | Everything by default. |
| **Ink** (`primary`, near-black / near-white in dark) | Default buttons, selected segments, active nav pill on mobile. |
| **Ember** (`brand`, `brand-soft`, `brand-ink`, `ring`) | The logo, focus rings, at most **one** `brand` call to action per screen, small "new" badges. |
| **Medals** (`gold`, `silver`, `bronze`) | Ranks 1–3 only (podium, leaderboard). |
| **Data colours** (accords, note layers `note-*`, house tags `--t-*`) | Small marks: dots, thin bars, 1px borders. Never large fills. |
| **Status** (`success`, `warning`, `destructive`) | Verdicts, confirmations, errors. Tinted backgrounds at ≤ 12%. |
| `mesh-soft` | At most one hero per page, and only on personal/summary moments (e.g. the scent-profile header). |
| `mesh` / `bg-brand-gradient` + `grain` | Brand moments only: logo, link-preview card, the signed-out welcome. |

## Type

- **Geist** (UI): headings 600 with negative tracking (`tracking-[-0.03em]` for H1, `-0.02em` for H2).
- Perfume names: Geist semibold with slight negative tracking (clean, not condensed).
- **Numbers** (`font-mono`): anything that reads as a score: ranks, %, vote counts, prices, years, XP. Set in Geist with
  tabular figures (equal-width digits that line up, plain zero); the utility keeps its old name. No monospace font is
  loaded: Geist Mono was dropped for its slashed zero.

## Shape & elevation

- `--radius` 14px. Cards `rounded-xl`, chips/pills `rounded-full`, bottle tiles `rounded-lg` (avatars and the app icon keep the logo's 23% squircle).
- Cards are flat with a 1px border; hover lifts with `shadow-md`. Popovers/dialogs use shadcn defaults.
- Bottle photos sit on `bg-mat` (a soft warm backdrop, a touch lighter in the middle for depth) at about 90% of the
  tile, `mix-blend-multiply` so the photo's white background disappears into it. No rings or frames.
- Image tiles are square (or as tall as the content beside them), never much taller than the text they belong to.

## Page headers

One title and at most one line of explanation (it may wrap on phones). No small eyebrow line above the title.

## Scores

Match percentages use `ScoreRing`: a thin ring gauge (full circle = 100%) coloured from red (≤ 50%) through yellow
(~70%) to green (≥ 90%). Long chip rows (note families, suggested notes) show one line with "Show more" (`OneLine`).

## The shelf

My Collection (and a friend's profile) opens on the shelf: the whole collection in one frame, bottles standing in lit
niches on wooden boards (`components/shelf/shelf.tsx`, styles under "the fragrance shelf" in `index.css`). The furniture
levels up with the collection: Floating ledge (1-5), Twin shelves (6-10), Wall cabinet (11-20), Display wall (21-40),
Collector's vault (41+). Niches stay light in both themes (plaster by day, warm LED-backlit at night, with LED strips
under the boards) because the bottle photos are multiplied onto them. Never use `transform` or `z-index` on a bottle
or its row: either starts a new stacking context and the photo's white background reappears.

## Navigation

Top bar: **Home** (first), **Discover fragrances** (a menu of the exploring tools, each with a one-line explanation: Smells like,
Layering, Notes library, Combination search, Scent pyramid builder), **Discover people**, **Friends** and **My
Collection**; then search, the notifications bell, the theme switch and the account menu. From `md` to `lg` the same links
scroll sideways under the header; on phones they move to the bottom tab bar (see Phone navigation). The footer only names the site and links to About (who we are, what we do, our members) and Privacy (the privacy policy, `views/privacy.tsx`; keep it in step with what the code does).

## Pages for things

Every perfume has its own page (`#/perfume/:id`, `views/perfume.tsx`): the bottle as the hero with the key facts beside
it, accords and pyramid, private notes, member reviews, what smells like it, what layers with it and its dupes. Nothing
links out to other sites. Each member has a profile (`#/u/:username`): photo, name and @username, their podium (top 3 by
default, then top 5, top 10, the full ranking or the display wall), wishlist, tried and favourites; on your own
profile also your taste profile, saved searches and history (this replaced "My Atlas").

## People

People are shown by **name first, @username second**, with their photo (`UserAvatar` in `components/avatar.tsx`
falls back to their initial on a colour derived from the username). Wherever a photo of yourself or a friend
appears (24px and up), their #1 ranked bottle sits in a small translucent white disc at its bottom centre (`top`;
the API sends it only to the person and their friends, since collections are private). Accounts still called "User
Name" get one gentle, self-dismissing reminder per visit to add their name. The Friends page opens on "What your
circle loves": owned / liked / combined leaderboards of you and your friends, top 3, 5 or 10.

## Marketplace

Members sell bottles to each other (`#/market`). A listing is a catalogue perfume (live at once) or a custom one
(reviewed by the owner on the admin first), with size, ml left (always shown as a small fill gauge), price and price
per ml in tabular numerals, box / tester tags, photos and a pickup area. Strangers only see the area and a position rounded to
about a kilometre; the exact pickup point stays with the seller until they share it in a message. There are no
reservations: buyers message the seller (`#/messages`). "Wanted" requests notify the member when a matching bottle
is listed. Delivery addresses are private and never shown on profiles. Address fields always use `AddressPicker`.

## Components

Use shadcn primitives first (`Button`, `Badge`, `Dialog`, `Sheet`, `DropdownMenu`, `Tabs`, `Tooltip`, `Command`,
`Checkbox`, `Slider`, `Skeleton`, `sonner` toasts). Scent Atlas building blocks:

- `PerfumeCard`, `PerfumeGrid`, `ResultRow`, `Legend` (`components/perfume.tsx`)
- `BottleImg`, `BottleThumb`, `NoteImg` (`components/media.tsx`)
- `HeartButton`, `StatusButton` (`components/actions.tsx`)
- `MiniAccords`, `AccordBars`, `RatingBadge` (`components/accords.tsx`)
- `NoteTile`, `NoteChip`, `NoteSearch`, `PyramidDiagram`, `useDropZone` (`components/notes.tsx`)
- `PerfumePicker` (`components/picker.tsx`), `Segmented` (`components/segmented.tsx`)
- `TagBadges`, `BrandLink`, `BrandHeader`, `DupeSections`, `ComparePanel` (`components/brandtags.tsx`)
- `FiltersPanel`, `WithFilters`, `FiltersButton`, `PillsBar` (`components/filters.tsx`)
- `SavedBar`, `SavedRow` (`components/saved.tsx`)
- `Page`, `PageHeader`, `SectionTitle`, `EmptyState`, `ListStatus` (`components/page.tsx`)
- `Logo`, `Glyph`, `Wordmark` (`components/brand.tsx`)

## Home

Members land on `#/home` (`views/home.tsx`, `components/home/`, API `app/home_api.py` + `app/home.py`); the logo and
the first nav item lead there. **Mobile first: the core fits one iPhone screen** (checked on SE 3rd gen 375x667, 15 Pro,
16 Pro Max) above the tab bar; everything secondary is below the fold.

Above the fold, top to bottom:

1. **One row**: greeting and date, small and stacked beside the search box (perfumes, brands, notes as you type). Never
   a line of their own.
2. **The pick card** (the focus): a `sky` band (directional gradient following the daypart and the weather, `data-sky`
   = morning, day, evening, night, rain, snow); a compact conditions line (temperature, sky, "cool for here", H/L,
   location chip); the bottle (84-116 px on phones), name, house, a match chip and the spray count; a two-line reason
   (tap for all of it); "Wear it · N sprays", up to three alternates and shuffle. Signed out or an empty shelf: a pick
   from the catalogue with a way in.
3. **Two square tiles**: *Worn today* (opens the wear log) and *Layer tonight* (a pair from the shelf), else the note of
   the day, else (signed out) a join tile. On wide screens a 2x2 grid beside the card adds the shelf and the last 7 days.

Below: Round out your shelf, Because you love, the wishlist, what your circle loves, Explore.

* **Weather is relative to the place.** Open-Meteo is fetched by the server (no key, cached 15 min per ~10 km cell,
  `past_days=5`), so the page CSP stays `connect-src 'self'`. `home.warmth()` blends the absolute temperature with where
  it sits between the place's recent lows and highs (22 at 2 AM in a Dubai December reads *cool*, 22 on a London July
  afternoon *warm*); at frost or 40-degree heat the absolute reading wins. Warmth sets the ideal weight of the scent,
  the spray count (2 hot to 5 cold) and the reason text ("cool for here, where it has been 19-27"). Without a location,
  or when the weather service is down, the pick uses the hour and the season and says so.
* **Scoring**: accords become collection families; a single "weight" from airy (citrus, aquatic) to dense (amber,
  gourmand, smoke) is matched to the ideal, plus families that suit the daypart and the weather. Bottles worn in the
  last three days step back so the pick rotates.

### Wear log

`wears` table (v12): one row per bottle worn, the member's local `day`, `sprays` (1-20) and `layer_group` for two worn
together. `GET/POST /api/me/wears`, `DELETE /api/me/wears/{id}` (undo; undoing half of a pair leaves the other as a
single wear). The sheet (`components/home/wear.tsx`) opens on the search box with the shelf listed first (today's pick
on top); each row has a spray stepper, a **layer plus** (tap it on two rows, then "Log layered") and a **check** that
logs it and keeps the sheet open for more. Today's wears sit at the top with undo; every log toasts with Undo.

## Phone navigation

Below `md` the header keeps the logo, search, messages, notifications and account; the sections move to a floating
**Liquid Glass tab bar** at the bottom (`components/shell/bottom-nav.tsx`): Home, Discover (a sheet of the exploring
tools and Discover people), Friends, Shelf, Market. `glass` = translucent card colour with a 22 px saturated blur, a
hairline rim and a thin top-edge highlight (the one sanctioned highlight in the system); the current tab sits on a
`glass-lens` that slides between tabs. It respects the safe area (`viewport-fit=cover`); pages and toasts keep clear
of it. From `md` to `lg` the sideways row under the header returns; from `lg` the full top nav, Home first.

## Welcome page

Signed-out visitors who open the bare site address get `#/welcome` (`views/welcome.tsx`) as a **full-screen pop-up
over the home page** with an X top right (Escape and the logo close it too). Closing lands on `#/home` and is
remembered in the browser, so the bare address then opens home directly; members are sent on to home, and the header logo leads signed-out visitors back here. It is a story-style carousel of seven
chapters (what Scent Atlas is, the shelf, rankings, friends, smells like, layering, join) covering the site: it plays by itself, can be swiped or tapped through (left third goes back), pauses
while held or with the pause button, and ends on the sign-up card. Phones get a full-screen story with segment bars;
from `lg` a split layout with the chapter list. Scenes live in `components/welcome/` and size themselves in container
units (`cqmin`) so one choreography scales from a phone to a desktop stage; the perfumes, notes and match score they
show are real catalogue data (`components/welcome/data.ts`). It is the one place headlines mix in **Instrument Serif
italic** for an accent word, and, like the signed-out welcome it replaces, its intro and join scenes use `mesh` + `grain`.
Its sign-up block is **Sign up with Google** (the brand button, Google's G on a white disc), **Sign up with email**
(quiet) and the newsletter line, ticked by default (unticked for EU/EEA/UK time zones) with a "What you'll get" details dialog (`components/signup.tsx`;
the same pieces sit at the top of the sign-up dialog).

## Motion

150–200ms ease-out for state changes; a spring (`ease-spring`) only for game moments (rank changes, votes).
The welcome page is the exception: it is choreographed with `motion` (loaded with that page only) using expo-out
entrances, faster expo-in exits, quart in-out camera moves and springs for physical objects (`components/welcome/kit.tsx`).
Everything respects `prefers-reduced-motion` (the welcome page then stops auto-playing and skips the movement).
