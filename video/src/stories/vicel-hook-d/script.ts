// Invictus Victory Elixir trial-reel intro "d": a new hook + super hook, then the episode from its third beat (../vicel-hooks).
import { script as base, voice as baseVoice } from '../twins-victory-elixir/script'
import { HOOKS } from '../vicel-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.d, ...rest }
