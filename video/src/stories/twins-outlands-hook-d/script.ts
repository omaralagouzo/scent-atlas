// Outlands trial-reel intro "d": a new hook + super hook, then the episode from its third beat (../twins-outlands-hooks).
import { script as base, voice as baseVoice } from '../twins-outlands/script'
import { HOOKS } from '../twins-outlands-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.d, ...rest }
