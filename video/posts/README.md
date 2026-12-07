# Posts: what the Studio shows

One JSON file per post (`<post-id>.json`), plus `series.json`. They are the posting package of every finished video,
and the source of truth that `scripts/studio.py publish <post-id>` sends to the Studio (the owner's private posting
site, `studio/` at the repo root). Renders and covers are not committed. The publish step uploads them from `out/`.

## `series.json`

```json
[{"id": "nose", "name": "Behind the Nose", "promise": "the people behind the fragrance internet", "sort": 1}]
```

`id` is the series key from `video/ideas/SERIES.md`. Use `"id": "standalone", "name": "Standalone"` for one-offs.

## `<post-id>.json`

```json
{
  "id": "andresperfumeman",
  "title": "Andrés Croxatto",
  "series": "nose",
  "episode": 7,
  "made": "2026-12-06",
  "story": "andresperfumeman",
  "version": "v1",
  "video": "out/andresperfumeman-v1.mp4",
  "cover": "out/covers/andresperfumeman.jpg",
  "hook": "That word? Espectacular. And if a perfume earns it, you're watching Andrés Croxatto.",
  "caption": "…ready to paste, no hashtags…",
  "tags": [
    {"handle": "@andresperfumeman", "who": "Andrés Croxatto (his clips)", "required": true},
    {"handle": "@croxatto", "who": "his brand", "required": false, "note": "unverified"}
  ],
  "comment_prompt": "Which perfume would you call espectacular?",
  "notes": "Left out on purpose: his 'don't buy' videos, religion, family.",
  "trials": [
    {"id": "althair-hook-a", "label": "A", "story": "althair-hook-a", "version": "v1",
     "video": "out/althair-hook-a-v1.mp4", "hook": "One of these is the original…",
     "super_hook": "…", "idea": "shell game: three bottles shuffle, the original lifts out"}
  ]
}
```

- **`video` and `cover`** are paths relative to `video/`.
- **`caption`** is the main post's caption. Trial reels share it: the owner posts one caption for all of them.
- **`trials`** are the trial reels. Each is the same video with a different hook and super hook. Label them A-E in
  the order they were made.
- **`made`** is the date of the version being published.
- **Statuses** (ready, posted, changes requested), posting times, links, results and the owner's notes live in the
  Studio's database, not here: the owner sets them on the site.
