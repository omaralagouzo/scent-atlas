// Acqua di Giò Profumo trial-reel intro "a": a new hook + super hook, then the episode from its third beat (../profumo-hooks).
import { script as base, voice as baseVoice } from '../twins-adg-profumo/script'
import { HOOKS } from '../profumo-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.a, ...rest }
