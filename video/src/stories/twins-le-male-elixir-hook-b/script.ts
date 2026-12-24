// Le Male Elixir trial-reel intro "b": a new hook + super hook, then the episode from its third beat (../twins-le-male-elixir-hooks).
import { script as base, voice as baseVoice } from '../twins-le-male-elixir/script'
import { HOOKS } from '../twins-le-male-elixir-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.b, ...rest }
