// Angels' Share trial-reel intro "a": a new hook + super hook, then the episode from its third beat (../twins-angels-share-hooks).
import { script as base, voice as baseVoice } from '../twins-angels-share/script'
import { HOOKS } from '../twins-angels-share-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.a, ...rest }
