// Allure Homme Sport trial-reel intro "d": a new hook + super hook, then the episode from its third beat (../ahs-hooks).
import { script as base, voice as baseVoice } from '../twins-allure-sport/script'
import { HOOKS } from '../ahs-hooks/lines'

export const voice = baseVoice
const { hook: _hook, reveal: _reveal, ...rest } = base
export const script: Record<string, string> = { ...HOOKS.d, ...rest }
