// XJ 1861 Naxos trial-reel intro "a": a new hook + super hook, then the episode from its third beat (../twins-naxos-hooks).
import { script as base, voice as baseVoice } from '../twins-naxos/script'
import { HOOKS } from '../twins-naxos-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.a, ...rest }
