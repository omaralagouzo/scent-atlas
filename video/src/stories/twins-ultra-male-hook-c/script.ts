// Ultra Male trial-reel intro "c": a new hook + super hook, then the episode from its third beat (../twins-ultra-male-hooks).
import { script as base, voice as baseVoice } from '../twins-ultra-male/script'
import { HOOKS } from '../twins-ultra-male-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.c, ...rest }
