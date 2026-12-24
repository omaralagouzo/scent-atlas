// MYSLF L'Absolu trial-reel intro "b": a new hook + super hook, then the episode from its third beat (../twins-myslf-labsolu-hooks).
import { script as base, voice as baseVoice } from '../twins-myslf-labsolu/script'
import { HOOKS } from '../twins-myslf-labsolu-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.b, ...rest }
