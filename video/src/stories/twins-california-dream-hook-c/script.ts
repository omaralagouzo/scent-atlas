// California Dream trial-reel intro "c": a new hook + super hook, then the episode from its third beat (../twins-california-dream-hooks).
import { script as base, voice as baseVoice } from '../twins-california-dream/script'
import { HOOKS } from '../twins-california-dream-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.c, ...rest }
