// Althaïr trial-reel intro "c": a new hook + super hook, then the original video from "It launched" (../althair-hooks).
import { script as base, voice as baseVoice } from '../twins-althair/script'
import { HOOKS } from '../althair-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.c, ...rest }
