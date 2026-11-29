import { Config } from '@remotion/cli/config'

// Rendering uses the Chromium that is already on the machine when CHROME_PATH is set
// (the cloud container has one under /opt/pw-browsers); otherwise Remotion downloads its own.
if (process.env.CHROME_PATH) Config.setBrowserExecutable(process.env.CHROME_PATH)
Config.setVideoImageFormat('jpeg')
Config.setJpegQuality(92)
Config.setConcurrency(1) // parallel tabs can capture half-painted frames (see scripts/render.mjs)
