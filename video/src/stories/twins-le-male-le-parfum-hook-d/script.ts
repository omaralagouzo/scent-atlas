// Le Male Le Parfum trial-reel intro "d": a new hook + super hook, then the episode from its third beat (../twins-le-male-le-parfum-hooks).
import { script as base, voice as baseVoice } from '../twins-le-male-le-parfum/script'
import { HOOKS } from '../twins-le-male-le-parfum-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.d, ...rest }
