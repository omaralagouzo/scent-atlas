// Angels' Share On The Rocks trial-reel intro "a": a new hook + super hook, then the episode from its third beat (../twins-angels-share-on-the-rocks-hooks).
import { script as base, voice as baseVoice } from '../twins-angels-share-on-the-rocks/script'
import { HOOKS } from '../twins-angels-share-on-the-rocks-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.a, ...rest }
