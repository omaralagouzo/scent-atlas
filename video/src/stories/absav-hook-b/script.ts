// Absolu Aventus trial-reel intro "b": a new hook + super hook, then the episode from its third beat (../absav-hooks).
import { script as base, voice as baseVoice } from '../twins-absolu-aventus/script'
import { HOOKS } from '../absav-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.b, ...rest }
