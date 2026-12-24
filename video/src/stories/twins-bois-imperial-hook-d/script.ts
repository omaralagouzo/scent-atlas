// Bois Impérial trial-reel intro "d": a new hook + super hook, then the episode from its third beat (../twins-bois-imperial-hooks).
import { script as base, voice as baseVoice } from '../twins-bois-imperial/script'
import { HOOKS } from '../twins-bois-imperial-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.d, ...rest }
