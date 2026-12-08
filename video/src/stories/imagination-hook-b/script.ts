// Imagination trial-reel intro "b": a new hook + super hook, then the episode from its third beat (../imagination-hooks).
import { script as base, voice as baseVoice } from '../twins-imagination/script'
import { HOOKS } from '../imagination-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.b, ...rest }
