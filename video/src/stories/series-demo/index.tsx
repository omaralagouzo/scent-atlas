// Sampler for the series opener (SeriesCard): render a still at ~frame 40 to see it. Not a post.
import { SeriesCard } from '../../engine/components/series'
import { Stage } from '../../engine/components/studio'
import type { Beat } from '../../engine/story'

function Demo() {
  return (
    <Stage from="warm">
      <SeriesCard name="Behind the Nose" episode={1} at={24} tagline="the people behind the bottles" />
    </Stage>
  )
}
export const beats: Beat[] = [{ id: 'demo', dur: 100, Comp: Demo }]
