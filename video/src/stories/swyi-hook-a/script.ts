// Stronger With You Intensely trial-reel intro "a": a new hook + super hook, then the episode from its third beat (../swyi-hooks).
import { script as base, voice as baseVoice } from '../twins-swy-intensely/script'
import { HOOKS } from '../swyi-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.a, ...rest }
