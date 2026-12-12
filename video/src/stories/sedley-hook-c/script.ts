// Sedley trial-reel intro "c": a new hook + super hook, then the episode from its third beat (../sedley-hooks).
import { script as base, voice as baseVoice } from '../twins-sedley/script'
import { HOOKS } from '../sedley-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.c, ...rest }
