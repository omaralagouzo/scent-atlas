// The Most Wanted trial-reel intro "d": a new hook + super hook, then the episode from its third beat (../twins-the-most-wanted-hooks).
import { script as base, voice as baseVoice } from '../twins-the-most-wanted/script'
import { HOOKS } from '../twins-the-most-wanted-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.d, ...rest }
