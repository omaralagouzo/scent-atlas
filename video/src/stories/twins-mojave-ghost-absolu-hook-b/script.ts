// Mojave Ghost Absolu trial-reel intro "b": a new hook + super hook, then the episode from its third beat (../twins-mojave-ghost-absolu-hooks).
import { script as base, voice as baseVoice } from '../twins-mojave-ghost-absolu/script'
import { HOOKS } from '../twins-mojave-ghost-absolu-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.b, ...rest }
