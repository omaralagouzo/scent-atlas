// Bal d'Afrique trial-reel intro "d": a new hook + super hook, then the episode from its third beat (../twins-bal-dafrique-hooks).
import { script as base, voice as baseVoice } from '../twins-bal-dafrique/script'
import { HOOKS } from '../twins-bal-dafrique-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.d, ...rest }
