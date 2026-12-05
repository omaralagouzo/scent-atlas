// scratch bench for the doodle kit (not a post)
import { Doodle, ICONS, OccasionCard, SpeechBubble } from '../../engine/components/doodle'
import { Stage } from '../../engine/components/studio'
import type { Beat } from '../../engine/story'
function Bench() {
  const keys = Object.keys(ICONS)
  return (
    <Stage from="warm">
      {keys.map((k, i) => <Doodle key={k} prims={ICONS[k]} x={160 + (i % 4) * 250} y={380 + Math.floor(i / 4) * 250} size={190} at={0} seed={i + 1} />)}
      <OccasionCard icon="plane" label="never on a plane" at={2} y={1500} tone="warn" />
      <SpeechBubble x={300} y={1680} w={560} at={4} text="the last one will surprise you" size={38} />
    </Stage>
  )
}
export const beats: Beat[] = [{ id: 'bench', dur: 60, Comp: Bench }]
