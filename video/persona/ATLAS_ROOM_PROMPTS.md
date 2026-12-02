# The Atlas Hero in the Atlas: still-image prompts

The persona: a masked hero whose face is the Scent Atlas logo. He reviews fragrances for the page (the owner's own
reviews, his face). His filming set is **the Atlas**: a huge cylindrical room with a very high ceiling. One continuous
circular shelf wraps the whole wall and holds every fragrance on the site (140k+).

First shot: the **creator desk shot**. He sits at a desk near the middle of the room, and a big curved part of the wall
rises behind him. There are two looks: **Amber** (dark wood, warm LEDs) and **Lab** (white, clinical).

## References (`reference/`)

| File | Use |
| --- | --- |
| `atlas-hero-front.png` | **Main reference.** Front view, cropped from the sheet. |
| `atlas-hero-three-quarter.png` | Second reference for slightly angled shots. |
| `character-sheet.png` | The original five-view sheet. Don't use it as a reference for scene shots, because generators tend to copy all five figures. |

## How to run

- Attach `atlas-hero-front.png` (add the three-quarter crop too if the tool takes two references).
- Aspect: **9:16** for Reels, TikTok and Shorts. Try 16:9 too: it shows more of the curve and works as a YouTube
  thumbnail.
- Generate 4 variations of each look. Pick for: the mask is right (four white petals in an X, no mouth), the wall
  clearly curves, and the shelves keep going above the frame.
- Style: the prompts ask for a photoreal suit, as in a film. For a stylised look, swap the STYLE line for:
  *"high-end stylised 3D animation render, Pixar/Arcane-level detail, cinematic lighting"*.

---

## Prompt A: The Atlas, Amber

```
Use the masked character from the reference image exactly: one single character, same design, same proportions.
CHARACTER: an athletic, muscular superhero in a seamless matte white bodysuit with white gloves and white boots. His
whole head is covered by a smooth vivid ember-orange mask with no mouth, nose or eyes: the face is the Scent Atlas
logo, four rounded white petal shapes arranged in an X around the centre of the face. The orange of the mask runs down
the neck and fades softly into white across the shoulders and upper chest. No skin visible anywhere.

SCENE: he is a fragrance content creator filming a review. He sits facing the camera at a handsome dark walnut desk,
leaning slightly forward, holding up an unlabeled perfume bottle at chest height as if presenting it, with the other
hand resting on the desk. On the desk: three or four unlabeled perfume bottles of different shapes, a small holder of
paper smelling strips, a black podcast microphone on a boom arm off to one side (not covering the mask), a small warm
desk lamp.

SETTING: the desk stands near the centre of a colossal cylindrical room, a circular library of perfume. Behind him, about
fifteen metres away, the curved wall fills the background and visibly bends away on both sides, so the room reads as a
cylinder. The entire wall is one continuous circular shelf of dark ambery wood, rising in dozens and dozens of levels
past the top of the frame into warm haze; the ceiling is too high to see. Every level is packed with thousands of
generic perfume bottles of every shape and size: tall, squat, round, faceted, flacons, cubes, in amber, gold, smoked
brown, honey, deep red and clear glass. A warm LED strip runs under the lip of EVERY shelf level, so the wall is
striped with stacked horizontal lines of golden light that curve with the room and make the bottles glow from within.
Scale cues: a brass rolling library ladder on a rail and a narrow balcony walkway ring every ten or so levels. Floor:
polished dark wood with a large inlaid brass compass rose under the desk.

CAMERA AND LIGHT: medium-wide shot, 24mm lens, camera at seated eye level and slightly low, centred. The character fills
the lower-middle of the frame; the glowing curved wall fills everything above and behind him. Soft warm key light on the
character from the front-left, amber rim light from the shelves behind. Moody, rich, warm, with light volumetric haze
and gentle depth of field: the character is sharp, the wall slightly soft but still showing individual bottles.

STYLE: photoreal cinematic film still, as if from a big-budget superhero film; the suit is real fabric with a soft
sheen, physically based lighting, highly detailed.

AVOID: text, labels, brand names or logos on any bottle; more than one character; a character-sheet layout; extra
people; a mouth, eyes or face on the mask; a changed mask pattern; visible skin; a flat straight wall; a small room; a
visible ceiling; warped or melted bottles; extra fingers.
```

## Prompt B: The Atlas, Lab

```
Use the masked character from the reference image exactly: one single character, same design, same proportions.
CHARACTER: an athletic, muscular superhero in a seamless matte white bodysuit with white gloves and white boots. His
whole head is covered by a smooth vivid ember-orange mask with no mouth, nose or eyes: the face is the Scent Atlas
logo, four rounded white petal shapes arranged in an X around the centre of the face. The orange of the mask runs down
the neck and fades softly into white across the shoulders and upper chest. No skin visible anywhere.

SCENE: he is a fragrance content creator filming a review. He sits facing the camera at a minimal white desk with a
thick clear-glass top, leaning slightly forward, holding up an unlabeled perfume bottle at chest height as if presenting
it, with the other hand resting on the desk. On the desk: three or four unlabeled perfume bottles of different shapes,
a neat rack of small glass sample vials, a glass beaker holding paper smelling strips, a white podcast microphone on a
boom arm off to one side (not covering the mask).

SETTING: the desk stands near the centre of a colossal cylindrical room, a pristine perfume laboratory and archive.
Behind him, about fifteen metres away, the curved wall fills the background and visibly bends away on both sides, so
the room reads as a cylinder. The entire wall is one continuous circular shelf of glossy white lacquer and frosted
glass, rising in dozens and dozens of levels past the top of the frame into a bright soft haze; the ceiling is too high
to see. Every level is packed with thousands of generic perfume bottles of every shape and size: tall, squat, round,
faceted, flacons, cubes, mostly clear and frosted glass with soft pale tints of blush, aqua, champagne, lilac and pale
amber. A crisp cool-white LED strip runs under the lip of EVERY shelf level, so the wall is striped with stacked
horizontal lines of clean light that curve with the room and make the glass sparkle. Scale cues: a slim brushed-steel
rolling ladder on a rail and a narrow white balcony walkway ring every ten or so levels. Floor: polished white terrazzo
with a large fine pale-grey inlaid compass rose under the desk.

CAMERA AND LIGHT: medium-wide shot, 24mm lens, camera at seated eye level and slightly low, centred. The character fills
the lower-middle of the frame; the luminous curved wall fills everything above and behind him. Bright high-key soft
lighting, clean and clinical but premium, like a luxury lab or an Apple store; the ember-orange mask is the only strong
colour in the frame. Light haze and gentle depth of field: the character is sharp, the wall slightly soft but still
showing individual bottles.

STYLE: photoreal cinematic film still, as if from a big-budget superhero film; the suit is real fabric with a soft
sheen, physically based lighting, highly detailed.

AVOID: text, labels, brand names or logos on any bottle; more than one character; a character-sheet layout; extra
people; a mouth, eyes or face on the mask; a changed mask pattern; visible skin; a flat straight wall; a small room; a
visible ceiling; warped or melted bottles; extra fingers; a hospital look; blue-tinted light.
```

---

## If a result is off

| Problem | Fix |
| --- | --- |
| The wall looks flat, like a bookcase | Move *"visibly bends away on both sides"* to the start of SETTING. Try 16:9 or a 16mm lens. |
| The room feels small | Add *"the bottles on the far wall are tiny, like grains; the room is the size of a cathedral"*. |
| He's sitting against the wall | Add *"a large open floor between the desk and the wall"*. |
| The mask is wrong or has a mouth | Generate the room first with no character, then place him with the reference (edit or inpaint). Or put the mask sentence first and repeat it in AVOID. |
| Bottles have text | Add *"blank glass, no labels"* next to every mention of bottles. |
| The tool's prompt limit is short | Keep the CHARACTER and SETTING blocks, plus the first sentence of CAMERA AND LIGHT. |
