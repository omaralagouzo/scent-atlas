// Dior Homme Intense trial-reel intro "a": a new hook + super hook, then the episode from its third beat (../dhi-hooks).
import { script as base, voice as baseVoice } from '../twins-dior-homme-intense/script'
import { HOOKS } from '../dhi-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.a, ...rest }
