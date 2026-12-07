// One Still composition per cover: `cover-<post id>` (Remotion Studio shows them all; scripts/covers.mjs renders them).
import { Still } from 'remotion'
import { COVER, Cover } from './Cover'
import { COVERS } from '.'

export function coverStills() {
  return Object.entries(COVERS).map(([id, props]) => (
    <Still key={id} id={`cover-${id}`} component={Cover} width={COVER.w} height={COVER.h} defaultProps={props} />
  ))
}
