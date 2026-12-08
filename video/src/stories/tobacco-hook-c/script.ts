// Tobacco Vanille trial-reel intro "c": a new hook + super hook, then the episode from its third beat (../tobacco-hooks).
import { script as base, voice as baseVoice } from '../twins-tobacco-vanille/script'
import { HOOKS } from '../tobacco-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.c, ...rest }
